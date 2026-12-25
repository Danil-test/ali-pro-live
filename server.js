const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { WebSocketServer } = require('ws');
const { Pool } = require('pg');

const ROOT = path.join(__dirname, 'public');
const DATA_FILE = process.env.DATA_FILE || path.join(__dirname, 'data.json');
const PORT = process.env.PORT || 8000;

const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      max: 5,
      idleTimeoutMillis: 30000
    })
  : null;
let dbReady = false;
if (pool) pool.on('error', (e) => console.error('postgres idle client error', e.message));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4'
};

const state = {
  messages: { general: [] },
  users: {}
};

try {
  if (fs.existsSync(DATA_FILE)) {
    const saved = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    if (saved && saved.messages) state.messages = saved.messages;
    if (saved && saved.users) state.users = saved.users;
  }
} catch (e) {
  console.log('data load failed', e.message);
}

let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    const payload = JSON.stringify({ messages: state.messages, users: state.users });
    try {
      fs.writeFileSync(DATA_FILE, payload);
    } catch (e) {
      console.log('save file failed', e.message);
    }
    // Until the saved state has been read, writing would replace it with an empty one.
    if (pool && dbReady) {
      try {
        await pool.query(
          'insert into ali_state (id, data, updated_at) values (1, $1::jsonb, now()) ' +
          'on conflict (id) do update set data = excluded.data, updated_at = now()',
          [payload]
        );
      } catch (e) {
        console.log('save db failed', e.message);
      }
    }
  }, 400);
}

async function initStorage(attempts = 3) {
  if (!pool) return;
  try {
    await pool.query('create table if not exists ali_state (id integer primary key, data jsonb not null, updated_at timestamptz not null default now())');
    const r = await pool.query('select data from ali_state where id = 1');
    if (r.rows.length && r.rows[0].data) {
      const saved = r.rows[0].data;
      if (saved.messages) state.messages = saved.messages;
      if (saved.users) state.users = saved.users;
      console.log('state loaded from postgres', Object.keys(state.users).length, 'users');
    }
    dbReady = true;
  } catch (e) {
    console.error('postgres init failed', e.message);
    if (attempts > 1) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return initStorage(attempts - 1);
    }
    console.error('postgres unavailable: messages are kept in the local file only until restart');
  }
}

const server = http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname); }
  catch { urlPath = '/'; }

  if (urlPath === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ ok: true, users: Object.keys(state.users).length, messages: countMessages(), storage: storageStatus() }));
  }

  if (urlPath === '/ali-pro.apk' || urlPath === '/downloads/ali-pro.apk') {
    const apk = path.join(__dirname, 'downloads', 'ali-pro.apk');
    return fs.readFile(apk, (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        return res.end('not found');
      }
      res.writeHead(200, {
        'Content-Type': 'application/vnd.android.package-archive',
        'Content-Length': data.length,
        'Content-Disposition': 'attachment; filename="ALI-PRO.apk"',
        'Cache-Control': 'no-cache'
      });
      res.end(data);
    });
  }

  if (urlPath === '/') urlPath = '/index.html';
  const filePath = path.resolve(ROOT, '.' + urlPath);
  if (filePath !== ROOT && !filePath.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end('forbidden'); }
  if (/\.(bak|map|log|tmp)$/i.test(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('not found');
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('not found');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' data: blob:; connect-src 'self' ws: wss:; font-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'"
    });
    res.end(data);
  });
});

const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 3 * 1024 * 1024 });

const sockets = new Map(); // ws -> user
const COLORS = ['#3d7dd6', '#2f6b63', '#8a5a68', '#7a6248', '#5d5478', '#4a5a78', '#3f6b57'];

function storageStatus() {
  if (!pool) return 'file';
  return dbReady ? 'postgres' : 'postgres-unavailable';
}
function countMessages() {
  return Object.values(state.messages).reduce((n, arr) => n + arr.length, 0);
}
function dialogKey(a, b) {
  return 'dm:' + [a, b].sort().join(':');
}
function cleanId(value) {
  const id = String(value || '').trim();
  return /^[A-Za-z0-9_-]{2,64}$/.test(id) ? id : '';
}
function cleanName(value, fallback) {
  const name = String(value || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 40);
  return name || fallback;
}
function safeFile(input) {
  if (!input || typeof input !== 'object' || typeof input.data !== 'string') return null;
  if (input.data.length > 2600000) return null;
  const match = /^data:((?:image|audio)\/[a-z0-9.+-]+)(?:;[a-z0-9=.+-]+)*;base64,[a-z0-9+/=\s]+$/i.exec(input.data);
  if (!match) return null;
  return {
    name: String(input.name || 'file').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 120) || 'file',
    mime: match[1].toLowerCase().slice(0, 80),
    data: input.data
  };
}
function send(ws, obj) {
  if (ws.readyState === 1) {
    try { ws.send(JSON.stringify(obj)); } catch {}
  }
}
function broadcast(obj, except) {
  for (const ws of sockets.keys()) {
    if (ws !== except) send(ws, obj);
  }
}
function dialogMembers(key) {
  if (key === 'general') return null;
  if (typeof key !== 'string' || !key.startsWith('dm:')) return [];
  const ids = key.slice(3).split(':');
  return ids.length === 2 && ids[0] && ids[1] ? ids : [];
}
function inDialog(key, userId) {
  const members = dialogMembers(key);
  return members === null || members.includes(userId);
}
function sendToDialog(key, obj, except) {
  const members = dialogMembers(key);
  for (const [peerWs, peer] of sockets.entries()) {
    if (peerWs === except) continue;
    if (members === null || members.includes(peer.id)) send(peerWs, obj);
  }
}
function presence() {
  const list = [];
  const seen = new Set();
  for (const u of sockets.values()) {
    if (!seen.has(u.id)) {
      seen.add(u.id);
      list.push({ id: u.id, name: u.name, initials: u.initials, color: u.color, online: true });
    }
  }
  // offline users that have profiles saved
  for (const id of Object.keys(state.users)) {
    if (!seen.has(id)) {
      const u = state.users[id];
      list.push({ id, name: u.name, initials: u.initials, color: u.color, online: false });
    }
  }
  return list;
}
function pushPresence() {
  broadcast({ type: 'presence', users: presence() });
}
function dmMessagesFor(userId) {
  const out = {};
  for (const key of Object.keys(state.messages)) {
    if (!key.startsWith('dm:')) continue;
    const ids = key.slice(3).split(':');
    if (ids.length === 2 && ids.includes(userId)) out[key] = state.messages[key];
  }
  return out;
}

wss.on('connection', (ws) => {
  ws.isAlive = true;
  ws.on('pong', () => { ws.isAlive = true; });
  // ws closes the connection itself; without a listener the error would stop the process.
  ws.on('error', (e) => console.error('websocket error', e.code || e.message));

  ws.on('message', (raw) => {
    let msg;
    try { msg = JSON.parse(raw.toString()); } catch { return; }
    if (!msg || typeof msg.type !== 'string') return;

    if (msg.type === 'hello') {
      const id = cleanId(msg.id) || crypto.randomUUID();
      const name = cleanName(msg.name, 'Гость');
      const initials = String(msg.initials || name.slice(0, 2)).replace(/[^\p{L}\p{N}]/gu, '').slice(0, 3).toUpperCase() || name.slice(0, 2).toUpperCase();
      const color = /^#[0-9a-f]{6}$/i.test(msg.color || '') ? msg.color : COLORS[Math.floor(Math.random() * COLORS.length)];
      const user = { id, name, initials, color };
      sockets.set(ws, user);
      state.users[id] = { name, initials, color, lastSeen: Date.now() };
      save();

      send(ws, {
        type: 'init',
        you: user,
        users: presence(),
        messages: dmMessagesFor(id)
      });
      pushPresence();
      broadcast({ type: 'system', text: name + ' подключился', userId: id }, ws);
      return;
    }

    const user = sockets.get(ws);
    if (!user) return;

    if (msg.type === 'profile') {
      user.name = cleanName(msg.name, user.name);
      user.initials = String(msg.initials || user.initials).replace(/[^\p{L}\p{N}]/gu, '').slice(0, 3).toUpperCase() || user.initials;
      if (/^#[0-9a-f]{6}$/i.test(msg.color || '')) user.color = msg.color;
      state.users[user.id] = { name: user.name, initials: user.initials, color: user.color, lastSeen: Date.now() };
      save();
      pushPresence();
      send(ws, { type: 'you', you: { ...user } });
      return;
    }

    if (msg.type === 'msg') {
      const text = String(msg.text || '').slice(0, 4000);
      const to = msg.to === 'general' ? 'general' : cleanId(msg.to);
      const file = safeFile(msg.file);
      if (!to || (!text && !file)) return;
      const key = to === 'general' ? 'general' : dialogKey(user.id, to);
      const message = {
        id: crypto.randomUUID(),
        from: user.id,
        fromName: user.name,
        fromInitials: user.initials,
        fromColor: user.color,
        to,
        text,
        kind: msg.kind === 'audio' ? 'audio' : msg.kind === 'file' ? 'file' : 'text',
        file,
        replyTo: msg.replyTo && typeof msg.replyTo === 'object' ? {
          name: cleanName(msg.replyTo.name, ''),
          text: String(msg.replyTo.text || '').slice(0, 200)
        } : null,
        reactions: {},
        ts: Date.now()
      };
      if (!state.messages[key]) state.messages[key] = [];
      state.messages[key].push(message);
      if (state.messages[key].length > 500) state.messages[key] = state.messages[key].slice(-500);
      save();

      send(ws, { type: 'ack', tempId: msg.tempId, message, key });

      if (to === 'general') {
        broadcast({ type: 'msg', key, message }, ws);
      } else {
        // deliver to peer and to the sender's other tabs
        for (const [peerWs, peer] of sockets.entries()) {
          if (peer.id === to) send(peerWs, { type: 'msg', key, message });
        }
        for (const [peerWs, peer] of sockets.entries()) {
          if (peer.id === user.id && peerWs !== ws) send(peerWs, { type: 'msg', key, message });
        }
      }
      return;
    }

    if (msg.type === 'typing') {
      const to = msg.to === 'general' ? 'general' : cleanId(msg.to);
      if (!to) return;
      const payload = { type: 'typing', from: user.id, name: user.name, to, isTyping: !!msg.isTyping };
      if (to === 'general') broadcast(payload, ws);
      else for (const [peerWs, peer] of sockets.entries()) if (peer.id === to) send(peerWs, payload);
      return;
    }

    if (msg.type === 'read') {
      const to = msg.to === 'general' ? 'general' : cleanId(msg.to);
      if (!to) return;
      const key = to === 'general' ? 'general' : dialogKey(user.id, to);
      sendToDialog(key, { type: 'read', key, by: user.id, upTo: Number(msg.upTo) || Date.now() }, ws);
      return;
    }

    if (msg.type === 'react') {
      const key = String(msg.key || '').slice(0, 200);
      if (!inDialog(key, user.id)) return;
      const arr = state.messages[key];
      if (!arr) return;
      const m = arr.find(x => x.id === msg.id);
      if (!m) return;
      const emoji = String(msg.emoji || '👍').replace(/[<>&"'\u0000-\u001f]/g, '').slice(0, 8) || '👍';
      if (!m.reactions[emoji]) m.reactions[emoji] = [];
      const i = m.reactions[emoji].indexOf(user.id);
      if (i >= 0) m.reactions[emoji].splice(i, 1);
      else {
        // one reaction per user
        for (const k of Object.keys(m.reactions)) {
          const idx = m.reactions[k].indexOf(user.id);
          if (idx >= 0) m.reactions[k].splice(idx, 1);
        }
        m.reactions[emoji].push(user.id);
      }
      save();
      sendToDialog(key, { type: 'update', key, message: m });
      return;
    }

    if (msg.type === 'delete') {
      const key = String(msg.key || '').slice(0, 200);
      if (!inDialog(key, user.id)) return;
      const arr = state.messages[key];
      if (!arr) return;
      const idx = arr.findIndex(x => x.id === msg.id);
      if (idx < 0) return;
      if (arr[idx].from !== user.id) return;
      arr.splice(idx, 1);
      save();
      sendToDialog(key, { type: 'deleted', key, id: msg.id });
      return;
    }

    if (msg.type === 'ping') send(ws, { type: 'pong', ts: Date.now() });

    if (msg.type.indexOf('call-') === 0) {
      const to = cleanId(msg.to);
      if (!to) return;
      const payload = Object.assign({}, msg, { from: user.id, fromName: user.name, fromInitials: user.initials, fromColor: user.color });
      let delivered = false;
      for (const [peerWs, peer] of sockets.entries()) {
        if (peer.id === to) { send(peerWs, payload); delivered = true; }
      }
      if (!delivered && (msg.type === 'call-offer' || msg.type === 'call-answer')) {
        send(ws, { type: 'call-unavailable', to });
      }
      return;
    }
  });

  ws.on('close', () => {
    const user = sockets.get(ws);
    sockets.delete(ws);
    if (user) {
      state.users[user.id] = { ...state.users[user.id], lastSeen: Date.now() };
      save();
      pushPresence();
      broadcast({ type: 'system', text: user.name + ' отключился', userId: user.id });
    }
  });
});

setInterval(() => {
  for (const ws of wss.clients) {
    if (ws.isAlive === false) { ws.terminate(); continue; }
    ws.isAlive = false;
    try { ws.ping(); } catch {}
  }
}, 30000);

initStorage().then(() => {
  server.listen(PORT, process.env.HOST || '0.0.0.0', () => {
    console.log('ALI PRO server on http://0.0.0.0:' + PORT);
    console.log('static:', ROOT);
    console.log('storage:', storageStatus());
  });
});
