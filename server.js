const http = require('http');
const fs = require('fs');
const path = require('path');
const { WsServer } = require('./lib/ws');
const { GameHub } = require('./lib/game');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3000;
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

const hub = new GameHub();
const wsServer = new WsServer();

function resolveStatic(urlPath) {
  let pathname;
  try {
    pathname = decodeURIComponent(urlPath.split('?')[0]);
  } catch {
    return null;
  }
  if (pathname === '/') pathname = '/index.html';
  if (pathname === '/index.html' || pathname === '/favicon.svg') {
    return path.join(ROOT, pathname);
  }
  const m = pathname.match(/^\/(css|js|avatars)\/([A-Za-z0-9._-]+)$/);
  if (!m) return null;
  const dir = path.join(ROOT, m[1]);
  const file = path.join(dir, m[2]);
  if (!file.startsWith(dir + path.sep)) return null;
  const ext = path.extname(file).toLowerCase();
  if (!MIME[ext]) return null;
  if (m[1] === 'avatars' && ext !== '.png') return null;
  return file;
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }
  const file = resolveStatic(req.url || '/');
  if (!file) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff'
    });
    if (req.method === 'HEAD') res.end();
    else res.end(data);
  });
});

wsServer.on('connection', (ws) => {
  const session = { room: null, player: null };

  const fail = (message) => {
    try {
      ws.send(JSON.stringify({ t: 'error', message }));
    } catch {}
    ws.close(1000, 'error');
  };

  const onMessage = (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch {
      return;
    }
    if (!msg || typeof msg !== 'object') return;
    const type = msg.t;

    if (type === 'create' || type === 'join' || type === 'public') {
      if (session.room) return;
      let result;
      if (type === 'create') {
        result = hub.createRoom(ws, msg.name, msg.avatar, msg.isPublic);
      } else if (type === 'public') {
        result = hub.joinPublic(ws, msg.name, msg.avatar);
      } else {
        result = hub.joinRoom(ws, msg.code, msg.name, msg.avatar);
      }
      if (result.error) {
        fail(result.error);
        return;
      }
      session.room = result.room;
      session.player = result.player;
      return;
    }

    const room = session.room;
    const player = session.player;
    if (!room || !player) return;

    switch (type) {
      case 'settings':
        room.updateSettings(player.id, msg);
        break;
      case 'start':
        room.startGame(player.id);
        break;
      case 'pick':
        room.pickWord(player.id, msg.word);
        break;
      case 'seg':
        room.seg(player.id, msg);
        break;
      case 'undo':
        room.undo(player.id, msg.sid);
        break;
      case 'clear':
        room.clear(player.id);
        break;
      case 'guess':
        room.guess(player.id, msg.text);
        break;
      case 'again':
        room.playAgain(player.id);
        break;
      case 'lobby':
        room.backToLobby(player.id);
        break;
      default:
        break;
    }
  };
  ws.on('message', (raw) => {
    try {
      onMessage(raw);
    } catch {}
  });

  ws.on('close', () => hub.handleClose(session));
});

wsServer.attach(server);

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Try: PORT=3001 node server.js`);
  } else {
    console.error(err);
  }
  process.exit(1);
});

server.listen(PORT, () => {
  console.log(`GooseDoodle is running at http://localhost:${PORT}`);
});
