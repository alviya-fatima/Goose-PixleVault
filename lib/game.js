const crypto = require('crypto');
const { WORDS, normalize } = require('./words');

const AVATARS = Array.from(
  { length: 25 },
  (_, i) => `goose_${String(i + 1).padStart(2, '0')}`
).filter((id) => !['goose_01', 'goose_04', 'goose_13', 'goose_14', 'goose_17', 'goose_19', 'goose_21'].includes(id));
const COLORS = [
  '#f43f5e', '#f97316', '#eab308', '#22c55e', '#14b8a6',
  '#3b82f6', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'
];
const MAX_PLAYERS = 10;
const MAX_ROOMS = 300;
const MIN_PLAYERS = 2;
const DIFF_POINTS = { 1: 100, 2: 150, 3: 200 };
const PHASE = {
  LOBBY: 'lobby',
  CHOOSING: 'choosing',
  DRAWING: 'drawing',
  TURN_END: 'turnEnd',
  GAME_END: 'gameEnd'
};
const CHOOSE_SECONDS = 15;
const TURN_END_MS = Number(process.env.GD_TURN_END_MS) || 4000;
const TICK_MS = 250;
const ROUND_OPTIONS = [2, 3, 4, 5];
const TIME_OPTIONS = [60, 80, 100, 120];
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const HINT_FRACTIONS = [0.4, 0.65, 0.85];

function cleanName(value) {
  return String(value || '')
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 16);
}

function cleanAvatar(value) {
  return AVATARS.includes(value) ? value : AVATARS[0];
}

function makeCode() {
  let out = '';
  for (let i = 0; i < 4; i++) out += CODE_CHARS[crypto.randomInt(CODE_CHARS.length)];
  return out;
}

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function send(ws, obj) {
  try {
    ws.send(JSON.stringify(obj));
  } catch {}
}

class Room {
  constructor(code, hub, isPublic = false) {
    this.code = code;
    this.hub = hub;
    this.isPublic = Boolean(isPublic);
    this.players = new Map();
    this.hostId = null;
    this.settings = { rounds: 3, drawTime: 80 };
    this.phase = PHASE.LOBBY;
    this.gameId = 0;
    this.round = 1;
    this.turnIndex = 0;
    this.turnOrder = [];
    this.totalTurns = 0;
    this.drawerId = null;
    this.word = null;
    this.wordChoices = [];
    this.revealed = new Set();
    this.usedWords = new Set();
    this.guessedCount = 0;
    this.turnEndReason = null;
    this.results = null;
    this.deadline = null;
    this._lastLeft = null;
    this.hintCount = 0;
    this._timer = setInterval(() => this.tick(), TICK_MS);
  }

  destroy() {
    clearInterval(this._timer);
  }

  broadcastState() {
    for (const player of this.players.values()) {
      send(player.ws, { t: 'state', state: this.getStateFor(player) });
    }
  }

  broadcastChat(entry) {
    for (const player of this.players.values()) {
      send(player.ws, { t: 'chat', entry });
    }
  }

  sendError(player, message) {
    send(player.ws, { t: 'error', message });
  }

  pickColor() {
    const taken = new Set([...this.players.values()].map((p) => p.color));
    const free = COLORS.find((c) => !taken.has(c));
    if (free) return free;
    return COLORS[this.players.size % COLORS.length];
  }

  addPlayer(ws, name, avatar) {
    const id = crypto.randomUUID();
    const player = {
      id,
      name,
      avatar,
      color: this.pickColor(),
      score: 0,
      guessed: false,
      ws
    };
    this.players.set(id, player);
    if (!this.hostId) this.hostId = id;
    this.broadcastState();
    return player;
  }

  removePlayer(id) {
    const player = this.players.get(id);
    if (!player) return;
    const wasDrawer = this.drawerId === id;
    const name = player.name;
    this.players.delete(id);
    if (this.players.size === 0) return;
    if (this.hostId === id) {
      this.hostId = this.players.keys().next().value;
    }
    const active =
      this.phase === PHASE.CHOOSING ||
      this.phase === PHASE.DRAWING ||
      this.phase === PHASE.TURN_END;
    if (!active) {
      this.broadcastState();
      return;
    }
    if (this.players.size < MIN_PLAYERS) {
      this.abortToLobby();
      return;
    }
    if (this.phase === PHASE.CHOOSING || this.phase === PHASE.DRAWING) {
      if (wasDrawer) {
        this.endTurn('drawerLeft', `${name} left the game.`);
        return;
      }
      if (this.phase === PHASE.DRAWING && this.allGuessersGuessed()) {
        this.endTurn('allGuessed');
        return;
      }
    }
    this.broadcastState();
  }

  abortToLobby() {
    this.phase = PHASE.LOBBY;
    this.deadline = null;
    this.drawerId = null;
    this.word = null;
    this.wordChoices = [];
    this.revealed = new Set();
    this.results = null;
    this.turnIndex = 0;
    this.turnOrder = [];
    this.totalTurns = 0;
    this.round = 1;
    this.turnEndReason = null;
    for (const p of this.players.values()) {
      p.score = 0;
      p.guessed = false;
    }
    this.broadcastState();
  }

  updateSettings(playerId, data) {
    if (this.phase !== PHASE.LOBBY || playerId !== this.hostId) return;
    const rounds = Number(data.rounds);
    const drawTime = Number(data.drawTime);
    if (ROUND_OPTIONS.includes(rounds)) this.settings.rounds = rounds;
    if (TIME_OPTIONS.includes(drawTime)) this.settings.drawTime = drawTime;
    this.broadcastState();
  }

  startGame(playerId) {
    if (this.phase !== PHASE.LOBBY || playerId !== this.hostId) return;
    if (this.players.size < MIN_PLAYERS) {
      const p = this.players.get(playerId);
      if (p) this.sendError(p, 'You need at least 2 players to start.');
      return;
    }
    this.beginGame();
  }

  playAgain(playerId) {
    if (this.phase !== PHASE.GAME_END || playerId !== this.hostId) return;
    if (this.players.size < MIN_PLAYERS) return;
    this.beginGame();
  }

  backToLobby(playerId) {
    if (this.phase !== PHASE.GAME_END || playerId !== this.hostId) return;
    this.abortToLobby();
  }

  beginGame() {
    this.gameId++;
    this.results = null;
    this.usedWords = new Set();
    for (const p of this.players.values()) {
      p.score = 0;
      p.guessed = false;
    }
    this.turnOrder = shuffle([...this.players.keys()]);
    this.totalTurns = this.settings.rounds * this.turnOrder.length;
    this.turnIndex = 0;
    this.round = 1;
    this.drawerId = null;
    this.word = null;
    this.turnEndReason = null;
    for (const p of this.players.values()) {
      send(p.ws, { t: 'chatReset' });
    }
    this.beginTurn();
  }

  beginTurn() {
    if (this.players.size < MIN_PLAYERS) {
      this.abortToLobby();
      return;
    }
    let idx = this.turnIndex;
    while (idx < this.totalTurns && !this.players.has(this.turnOrder[idx % this.turnOrder.length])) {
      idx++;
    }
    if (idx >= this.totalTurns) {
      this.endGame();
      return;
    }
    this.turnIndex = idx;
    this.round = Math.floor(idx / this.turnOrder.length) + 1;
    this.drawerId = this.turnOrder[idx % this.turnOrder.length];
    for (const p of this.players.values()) p.guessed = false;
    this.word = null;
    this.revealed = new Set();
    this.wordChoices = this.pickChoices();
    this.guessedCount = 0;
    this.turnEndReason = null;
    this.hintCount = 0;
    this.phase = PHASE.CHOOSING;
    this.deadline = Date.now() + CHOOSE_SECONDS * 1000;
    this._lastLeft = null;
    this.broadcastState();
  }

  pickChoices() {
    const picks = [];
    for (const diff of [1, 2, 3]) {
      let pool = WORDS.filter((w) => w.diff === diff && !this.usedWords.has(normalize(w.word)));
      if (!pool.length) {
        for (const w of WORDS) {
          if (w.diff === diff) this.usedWords.delete(normalize(w.word));
        }
        pool = WORDS.filter((w) => w.diff === diff);
      }
      const choice = pool[crypto.randomInt(pool.length)];
      this.usedWords.add(normalize(choice.word));
      picks.push({ word: choice.word, diff: choice.diff });
    }
    return picks;
  }

  pickWord(playerId, rawWord) {
    if (this.phase !== PHASE.CHOOSING || playerId !== this.drawerId) return;
    const wanted = String(rawWord || '').toLowerCase();
    const choice = this.wordChoices.find((c) => c.word.toLowerCase() === wanted);
    if (!choice) return;
    this.word = { word: choice.word, diff: choice.diff };
    this.revealed = new Set();
    this.guessedCount = 0;
    this.hintCount = 0;
    this.phase = PHASE.DRAWING;
    this.deadline = Date.now() + this.settings.drawTime * 1000;
    this._lastLeft = null;
    this.broadcastState();
  }

  seg(playerId, data) {
    if (this.phase !== PHASE.DRAWING || playerId !== this.drawerId) return;
    const x1 = Number(data.x1);
    const y1 = Number(data.y1);
    const x2 = Number(data.x2);
    const y2 = Number(data.y2);
    const size = Number(data.size);
    const color = data.color;
    const sid = String(data.sid || '').slice(0, 40);
    const okNum = (v, max) => Number.isFinite(v) && v >= 0 && v <= max;
    if (!okNum(x1, 900) || !okNum(y1, 600) || !okNum(x2, 900) || !okNum(y2, 600)) return;
    if (!Number.isFinite(size) || size < 1 || size > 64) return;
    if (color !== 'erase' && !/^#[0-9a-fA-F]{6}$/.test(String(color || ''))) return;
    if (!sid) return;
    const payload = { t: 'seg', sid, x1, y1, x2, y2, color, size };
    for (const p of this.players.values()) {
      if (p.id !== playerId) send(p.ws, payload);
    }
  }

  undo(playerId, sid) {
    if (this.phase !== PHASE.DRAWING || playerId !== this.drawerId) return;
    const clean = String(sid || '').slice(0, 40);
    if (!clean) return;
    for (const p of this.players.values()) {
      if (p.id !== playerId) send(p.ws, { t: 'undo', sid: clean });
    }
  }

  clear(playerId) {
    if (this.phase !== PHASE.DRAWING || playerId !== this.drawerId) return;
    for (const p of this.players.values()) {
      if (p.id !== playerId) send(p.ws, { t: 'clear' });
    }
  }

  allGuessersGuessed() {
    for (const p of this.players.values()) {
      if (p.id === this.drawerId) continue;
      if (!p.guessed) return false;
    }
    return true;
  }

  guess(playerId, rawText) {
    if (this.phase !== PHASE.DRAWING) return;
    const player = this.players.get(playerId);
    if (!player || playerId === this.drawerId || player.guessed) return;
    const text = String(rawText || '')
      .replace(/[\u0000-\u001f\u007f]/g, '')
      .trim()
      .slice(0, 80);
    const norm = normalize(text);
    if (!norm) return;
    if (norm === normalize(this.word.word)) {
      player.guessed = true;
      const totalMs = this.settings.drawTime * 1000;
      const leftMs = Math.max(0, this.deadline - Date.now());
      const ratio = Math.min(1, Math.max(0, leftMs / totalMs));
      const order = this.guessedCount;
      const base = DIFF_POINTS[this.word.diff] || 100;
      const points = Math.round((base + 100) * (0.4 + 0.6 * ratio) * Math.max(0.5, 1 - 0.12 * order));
      const drawerPoints = Math.round(points * 0.3);
      player.score += points;
      const drawer = this.players.get(this.drawerId);
      if (drawer) drawer.score += drawerPoints;
      this.guessedCount++;
      this.broadcastChat({
        type: 'correct',
        playerId: player.id,
        name: player.name,
        avatar: player.avatar,
        color: player.color,
        points,
        drawerPoints
      });
      if (this.allGuessersGuessed()) {
        this.endTurn('allGuessed');
      } else {
        this.broadcastState();
      }
    } else {
      this.broadcastChat({
        type: 'guess',
        playerId: player.id,
        name: player.name,
        color: player.color,
        text
      });
    }
  }

  endTurn(reason, customText) {
    if (this.phase !== PHASE.CHOOSING && this.phase !== PHASE.DRAWING) return;
    this.phase = PHASE.TURN_END;
    this.turnEndReason = reason;
    this.deadline = Date.now() + TURN_END_MS;
    this._lastLeft = null;
    const messages = {
      timeUp: "Time's up!",
      allGuessed: 'Everyone guessed it!',
      drawerLeft: customText || 'The drawer left the game.'
    };
    const text = messages[reason];
    if (text) this.broadcastChat({ type: 'system', text });
    this.broadcastState();
  }

  endGame() {
    this.phase = PHASE.GAME_END;
    this.deadline = null;
    this.drawerId = null;
    const sorted = [...this.players.values()].sort(
      (a, b) => b.score - a.score || a.name.localeCompare(b.name)
    );
    this.results = sorted.map((p, i) => ({
      rank: i + 1,
      id: p.id,
      name: p.name,
      avatar: p.avatar,
      color: p.color,
      score: p.score
    }));
    this.broadcastState();
  }

  buildMask() {
    if (!this.word) return '';
    const w = this.word.word;
    let out = '';
    for (let i = 0; i < w.length; i++) {
      const ch = w[i];
      let piece;
      if (ch === ' ') piece = ' ';
      else if (/[a-z0-9]/i.test(ch)) piece = this.revealed.has(i) ? ch.toUpperCase() : '_';
      else piece = ch;
      out += piece;
      if (i < w.length - 1) out += ' ';
    }
    return out;
  }

  phaseTotalTime() {
    if (this.phase === PHASE.CHOOSING) return CHOOSE_SECONDS;
    if (this.phase === PHASE.DRAWING) return this.settings.drawTime;
    if (this.phase === PHASE.TURN_END) return Math.ceil(TURN_END_MS / 1000);
    return 0;
  }

  currentTimeLeft() {
    if (!this.deadline) return 0;
    return Math.max(0, Math.ceil((this.deadline - Date.now()) / 1000));
  }

  getStateFor(player) {
    const youId = player.id;
    const isDrawer = youId === this.drawerId;
    const reveal = this.phase === PHASE.TURN_END || this.phase === PHASE.GAME_END;
    let wordDisplay = '';
    if (this.word) {
      if (isDrawer || reveal) wordDisplay = this.word.word.toUpperCase();
      else wordDisplay = this.buildMask();
    }
    const wordChoices =
      this.phase === PHASE.CHOOSING && isDrawer ? this.wordChoices : null;
    const players = [...this.players.values()].map((p) => ({
      id: p.id,
      name: p.name,
      avatar: p.avatar,
      color: p.color,
      score: p.score,
      isHost: p.id === this.hostId,
      guessed: p.guessed,
      drawing:
        p.id === this.drawerId &&
        (this.phase === PHASE.CHOOSING ||
          this.phase === PHASE.DRAWING ||
          this.phase === PHASE.TURN_END)
    }));
    return {
      code: this.code,
      isPublic: this.isPublic,
      phase: this.phase,
      youId,
      gameId: this.gameId,
      hostId: this.hostId,
      settings: { ...this.settings },
      players,
      round: this.round,
      totalRounds: this.settings.rounds,
      turnIndex: this.turnIndex,
      totalTurns: this.totalTurns,
      drawerId: this.drawerId,
      wordDisplay,
      wordChoices,
      turn: {
        timeLeft: this.currentTimeLeft(),
        totalTime: this.phaseTotalTime(),
        reason: this.turnEndReason
      },
      results: this.phase === PHASE.GAME_END ? this.results : null
    };
  }

  maybeRevealHint(now) {
    const totalMs = this.settings.drawTime * 1000;
    const elapsed = totalMs - (this.deadline - now);
    let revealedAny = false;
    while (this.hintCount < HINT_FRACTIONS.length && elapsed >= totalMs * HINT_FRACTIONS[this.hintCount]) {
      this.hintCount++;
      if (this.revealOneLetter()) revealedAny = true;
    }
    return revealedAny;
  }

  revealOneLetter() {
    if (!this.word) return false;
    const w = this.word.word;
    const hidden = [];
    for (let i = 0; i < w.length; i++) {
      if (/[a-z0-9]/i.test(w[i]) && !this.revealed.has(i)) hidden.push(i);
    }
    if (hidden.length <= 1) return false;
    const pick = hidden[crypto.randomInt(hidden.length)];
    this.revealed.add(pick);
    return true;
  }

  tick() {
    if (!this.deadline) return;
    const now = Date.now();
    if (now >= this.deadline) {
      this.deadline = null;
      if (this.phase === PHASE.CHOOSING) {
        if (this.wordChoices.length) {
          const choice = this.wordChoices[crypto.randomInt(this.wordChoices.length)];
          if (choice && this.drawerId) this.pickWord(this.drawerId, choice.word);
        }
      } else if (this.phase === PHASE.DRAWING) {
        this.endTurn('timeUp');
      } else if (this.phase === PHASE.TURN_END) {
        this.turnIndex++;
        this.beginTurn();
      }
      return;
    }
    const left = Math.max(0, Math.ceil((this.deadline - now) / 1000));
    let changed = false;
    if (left !== this._lastLeft) {
      this._lastLeft = left;
      changed = true;
    }
    if (this.phase === PHASE.DRAWING && this.maybeRevealHint(now)) changed = true;
    if (changed) this.broadcastState();
  }
}

class GameHub {
  constructor() {
    this.rooms = new Map();
  }

  createRoom(ws, rawName, rawAvatar, rawIsPublic) {
    const name = cleanName(rawName);
    if (!name) return { error: 'Please enter a nickname first.' };
    if (this.rooms.size >= MAX_ROOMS) {
      return { error: 'The pond is full right now. Please try again in a minute.' };
    }
    let code = makeCode();
    while (this.rooms.has(code)) code = makeCode();
    const room = new Room(code, this, rawIsPublic === true);
    this.rooms.set(code, room);
    const player = room.addPlayer(ws, name, cleanAvatar(rawAvatar));
    return { room, player };
  }

  joinRoom(ws, rawCode, rawName, rawAvatar) {
    const name = cleanName(rawName);
    if (!name) return { error: 'Please enter a nickname first.' };
    const code = String(rawCode || '').trim().toUpperCase();
    const room = this.rooms.get(code);
    if (!room) return { error: `Room "${code}" was not found. Check the code and try again.` };
    if (room.phase !== PHASE.LOBBY) {
      return { error: 'That game is already in progress. Wait for it to finish or make a new room.' };
    }
    if (room.players.size >= MAX_PLAYERS) return { error: 'That room is full.' };
    const player = room.addPlayer(ws, name, cleanAvatar(rawAvatar));
    return { room, player };
  }

  joinPublic(ws, rawName, rawAvatar) {
    const name = cleanName(rawName);
    if (!name) return { error: 'Please enter a nickname first.' };
    let target = null;
    for (const room of this.rooms.values()) {
      if (!room.isPublic || room.phase !== PHASE.LOBBY || room.players.size >= MAX_PLAYERS) continue;
      if (!target || room.players.size > target.players.size) target = room;
    }
    if (!target) return this.createRoom(ws, name, rawAvatar, true);
    return this.joinRoom(ws, target.code, name, rawAvatar);
  }

  handleClose(session) {
    const { room, player } = session;
    if (!room || !player) return;
    session.room = null;
    session.player = null;
    room.removePlayer(player.id);
    if (room.players.size === 0) {
      room.destroy();
      this.rooms.delete(room.code);
    }
  }
}

module.exports = {
  GameHub,
  Room,
  AVATARS,
  COLORS,
  PHASE,
  MAX_PLAYERS,
  MAX_ROOMS,
  ROUND_OPTIONS,
  TIME_OPTIONS,
  cleanName,
  cleanAvatar
};
