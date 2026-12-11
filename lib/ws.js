const crypto = require('crypto');
const { EventEmitter } = require('events');

const GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const MAX_FRAME_SIZE = 1024 * 1024;

class WsSocket extends EventEmitter {
  constructor(socket) {
    super();
    this.socket = socket;
    this.buffer = Buffer.alloc(0);
    this.fragments = [];
    this.fragmentOpcode = null;
    this.fragmentSize = 0;
    this.closed = false;
    this.closeEmitted = false;
  }

  send(data) {
    if (this.closed) return;
    this._sendFrame(0x1, Buffer.from(String(data), 'utf8'));
  }

  close(code = 1000, reason = '') {
    if (this.closed) return;
    const reasonBuf = Buffer.from(reason, 'utf8').subarray(0, 123);
    const payload = Buffer.alloc(2 + reasonBuf.length);
    payload.writeUInt16BE(code, 0);
    reasonBuf.copy(payload, 2);
    this._sendFrame(0x8, payload);
    this.closed = true;
    this.socket.end();
  }

  ping() {
    if (!this.closed) this._sendFrame(0x9, Buffer.alloc(0));
  }

  _sendFrame(opcode, payload) {
    if (this.socket.destroyed) return;
    const len = payload.length;
    let header;
    if (len < 126) {
      header = Buffer.alloc(2);
      header[0] = 0x80 | opcode;
      header[1] = len;
    } else if (len < 65536) {
      header = Buffer.alloc(4);
      header[0] = 0x80 | opcode;
      header[1] = 126;
      header.writeUInt16BE(len, 2);
    } else {
      header = Buffer.alloc(10);
      header[0] = 0x80 | opcode;
      header[1] = 127;
      header.writeBigUInt64BE(BigInt(len), 2);
    }
    try {
      this.socket.write(Buffer.concat([header, payload]));
    } catch {
      this._finish();
    }
  }

  _onData(chunk) {
    if (this.closed) return;
    this.buffer = this.buffer.length ? Buffer.concat([this.buffer, chunk]) : chunk;
    while (!this.closed) {
      const buf = this.buffer;
      if (buf.length < 2) break;
      const b0 = buf[0];
      const b1 = buf[1];
      const fin = (b0 & 0x80) !== 0;
      const opcode = b0 & 0x0f;
      const masked = (b1 & 0x80) !== 0;
      let len = b1 & 0x7f;
      let offset = 2;
      if (len === 126) {
        if (buf.length < 4) break;
        len = buf.readUInt16BE(2);
        offset = 4;
      } else if (len === 127) {
        if (buf.length < 10) break;
        const big = buf.readBigUInt64BE(2);
        if (big > BigInt(MAX_FRAME_SIZE)) {
          this.close(1009, 'Message too big');
          return;
        }
        len = Number(big);
        offset = 10;
      }
      if (len > MAX_FRAME_SIZE) {
        this.close(1009, 'Message too big');
        return;
      }
      if (!masked) {
        this.close(1002, 'Client frames must be masked');
        return;
      }
      offset += 4;
      if (buf.length < offset + len) break;
      const mask = buf.subarray(offset - 4, offset);
      const payload = Buffer.from(buf.subarray(offset, offset + len));
      for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i & 3];
      this.buffer = buf.subarray(offset + len);
      this._handleFrame(fin, opcode, payload);
    }
  }

  _handleFrame(fin, opcode, payload) {
    if (opcode === 0x8) {
      let code = 1000;
      if (payload.length >= 2) code = payload.readUInt16BE(0);
      if (!this.closed) {
        this._sendFrame(0x8, payload.subarray(0, 2));
        this.closed = true;
      }
      try {
        this.socket.end();
      } catch {}
      this._finish();
      return;
    }
    if (opcode === 0x9) {
      this._sendFrame(0xa, payload);
      return;
    }
    if (opcode === 0xa) return;
    if (opcode === 0x1 || opcode === 0x2 || opcode === 0x0) {
      if (opcode !== 0x0) {
        if (this.fragmentOpcode !== null) {
          this.close(1002, 'Unexpected frame');
          return;
        }
        this.fragmentOpcode = opcode;
        this.fragments = [];
        this.fragmentSize = 0;
      } else if (this.fragmentOpcode === null) {
        this.close(1002, 'Unexpected continuation');
        return;
      }
      this.fragmentSize += payload.length;
      if (this.fragmentSize > MAX_FRAME_SIZE) {
        this.close(1009, 'Message too big');
        return;
      }
      this.fragments.push(payload);
      if (!fin) return;
      const full = Buffer.concat(this.fragments);
      const op = this.fragmentOpcode;
      this.fragments = [];
      this.fragmentOpcode = null;
      this.fragmentSize = 0;
      if (op === 0x1) this.emit('message', full.toString('utf8'));
      return;
    }
    this.close(1002, 'Unknown opcode');
  }

  _finish() {
    this.closed = true;
    if (!this.closeEmitted) {
      this.closeEmitted = true;
      this.emit('close');
    }
  }
}

class WsServer extends EventEmitter {
  constructor(httpServer) {
    super();
    if (httpServer) this.attach(httpServer);
  }

  attach(httpServer) {
    httpServer.on('upgrade', (req, socket) => {
      let pathname = '';
      try {
        pathname = new URL(req.url, 'http://localhost').pathname;
      } catch {}
      const key = req.headers['sec-websocket-key'];
      const upgrade = String(req.headers.upgrade || '').toLowerCase();
      if (pathname !== '/ws' || upgrade !== 'websocket' || !key || req.method !== 'GET') {
        socket.destroy();
        return;
      }
      const accept = crypto.createHash('sha1').update(key + GUID).digest('base64');
      socket.write(
        'HTTP/1.1 101 Switching Protocols\r\n' +
          'Upgrade: websocket\r\n' +
          'Connection: Upgrade\r\n' +
          `Sec-WebSocket-Accept: ${accept}\r\n\r\n`
      );
      const ws = new WsSocket(socket);
      socket.setNoDelay(true);
      socket.on('data', (chunk) => {
        try {
          ws._onData(chunk);
        } catch {
          try {
            ws.close(1011, 'Server error');
          } catch {}
          try {
            socket.destroy();
          } catch {}
        }
      });
      socket.on('close', () => ws._finish());
      socket.on('error', () => {
        try {
          socket.destroy();
        } catch {}
        ws._finish();
      });
      this.emit('connection', ws, req);
    });
  }
}

module.exports = { WsServer, WsSocket };
