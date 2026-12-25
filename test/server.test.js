const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');
const WebSocket = require('ws');

const ROOT = path.join(__dirname, '..');

function freePort() {
  return new Promise((resolve, reject) => {
    const probe = net.createServer();
    probe.on('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
}

async function startServer(t, extraEnv = {}) {
  const port = await freePort();
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ali-pro-test-'));
  const env = { ...process.env, PORT: String(port), HOST: '127.0.0.1', DATA_FILE: path.join(dir, 'data.json') };
  delete env.DATABASE_URL;
  const child = spawn(process.execPath, ['server.js'], { cwd: ROOT, env: { ...env, ...extraEnv }, stdio: 'ignore' });
  const exited = new Promise((resolve) => child.once('exit', resolve));
  t.after(async () => {
    child.kill();
    await exited;
    fs.rmSync(dir, { recursive: true, force: true });
  });

  const base = 'http://127.0.0.1:' + port;
  const deadline = Date.now() + 15000;
  while (Date.now() < deadline) {
    assert.equal(child.exitCode, null, 'server stopped during startup');
    try {
      if ((await fetch(base + '/health')).ok) return { base, port };
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error('server did not start');
}

async function health(server) {
  return (await fetch(server.base + '/health')).json();
}

function connect(server, id) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket('ws://127.0.0.1:' + server.port + '/ws');
    ws.once('error', reject);
    ws.once('open', () => ws.send(JSON.stringify({ type: 'hello', id, name: id })));
    ws.once('message', () => {
      ws.off('error', reject);
      ws.on('error', () => {});
      resolve(ws);
    });
  });
}

function nextOfType(ws, type) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('no "' + type + '" received')), 5000);
    ws.on('message', function onMessage(raw) {
      const msg = JSON.parse(raw);
      if (msg.type !== type) return;
      clearTimeout(timer);
      ws.off('message', onMessage);
      resolve(msg);
    });
  });
}

test('serves the app and reports file storage', async (t) => {
  const server = await startServer(t);
  assert.equal((await fetch(server.base + '/')).status, 200);
  assert.equal((await health(server)).storage, 'file');
});

test('delivers a direct message to its recipient', async (t) => {
  const server = await startServer(t);
  const alice = await connect(server, 'alice');
  const bob = await connect(server, 'bob');
  const received = nextOfType(bob, 'msg');
  alice.send(JSON.stringify({ type: 'msg', to: 'bob', text: 'hi' }));
  const { message } = await received;
  assert.equal(message.text, 'hi');
  assert.equal(message.from, 'alice');
  alice.close();
  bob.close();
});

test('stays up when a client sends an oversized frame', async (t) => {
  const server = await startServer(t);
  const ws = await connect(server, 'alice');
  const closed = new Promise((resolve) => ws.once('close', resolve));
  ws.send('x'.repeat(3 * 1024 * 1024 + 1));
  await closed;
  assert.equal((await health(server)).ok, true);
});

test('starts and reports it when postgres is unreachable', async (t) => {
  const port = await freePort();
  const server = await startServer(t, { DATABASE_URL: 'postgres://user@127.0.0.1:' + port + '/none' });
  assert.equal((await health(server)).storage, 'postgres-unavailable');
});
