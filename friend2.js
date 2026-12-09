const WebSocket = require('ws');
const URL = 'ws://127.0.0.1:8000/ws';
const ws = new WebSocket(URL);
ws.on('open', () => ws.send(JSON.stringify({ type: 'hello', id: 'friend-2', name: 'Друг', initials: 'ДР', color: '#2f6b63' })));
ws.on('message', raw => {
  const m = JSON.parse(raw.toString());
  if (m.type === 'init') {
    ws.send(JSON.stringify({ type: 'msg', to: m.you ? '' : '', text: 'x' }));
    console.log('ready');
  }
  if (m.type === 'ack') { setTimeout(() => process.exit(0), 300); }
});
setTimeout(() => process.exit(0), 12000);
