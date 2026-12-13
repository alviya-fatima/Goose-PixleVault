(() => {
  const $ = (id) => document.getElementById(id);

  const AVATARS = Array.from({ length: 25 }, (_, i) => 'goose_' + String(i + 1).padStart(2, '0'));
  const PALETTE = [
    '#1f2937', '#6b7280', '#ef4444', '#f97316', '#eab308', '#84cc16',
    '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6',
    '#d946ef', '#ec4899', '#f43f5e', '#92400e'
  ];
  const SIZES = [4, 10, 20];
  const ROUNDS = [2, 3, 4, 5];
  const TIMES = [60, 80, 100, 120];
  const RING_C = 2 * Math.PI * 18;

  let ws = null;
  let room = null;
  let inRoom = false;
  let prevPhase = null;
  let lastTurnKey = null;
  let prevLeft = null;
  let choicesKey = null;
  let resultsKey = null;
  let selectedAvatar = AVATARS[0];
  let roomIsPublic = false;
  let confettiRAF = null;
  let confettiPieces = [];
  let confettiEnd = 0;

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function avatarSrc(avatar) {
    const id = AVATARS.includes(avatar) ? avatar : AVATARS[0];
    return '/avatars/' + id + '.png';
  }

  function send(obj) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      try {
        ws.send(JSON.stringify(obj));
      } catch {}
    }
  }

  function toast(message) {
    const wrap = $('toast-wrap');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    wrap.appendChild(el);
    setTimeout(() => {
      el.classList.add('out');
      setTimeout(() => el.remove(), 280);
    }, 3200);
    while (wrap.children.length > 4) wrap.removeChild(wrap.firstChild);
  }

  function showScreen(name) {
    ['home', 'lobby', 'game'].forEach((n) => {
      $('screen-' + n).classList.toggle('hidden', n !== name);
    });
  }

  function showOverlay(id) {
    $(id).classList.remove('hidden');
  }

  function hideOverlay(id) {
    $(id).classList.add('hidden');
  }

  function setHomeBusy(busy) {
    $('btn-create').disabled = busy;
    $('btn-join').disabled = busy;
    $('btn-join-public').disabled = busy;
    ['privacy-private', 'privacy-public'].forEach((id) => {
      $(id).disabled = busy;
    });
    $('screen-home').classList.toggle('is-busy', busy);
  }

  function updatePrivacyUI() {
    $('privacy-private').classList.toggle('active', !roomIsPublic);
    $('privacy-public').classList.toggle('active', roomIsPublic);
    $('privacy-private').setAttribute('aria-pressed', String(!roomIsPublic));
    $('privacy-public').setAttribute('aria-pressed', String(roomIsPublic));
    $('btn-create').textContent = roomIsPublic ? 'Create public room' : 'Create private room';
    $('privacy-note').textContent = roomIsPublic
      ? 'Anyone can join it from the home page — no code needed. Friends can still use the code too.'
      : 'Only people you give the 4-letter code to can join.';
  }

  const board = new CanvasBoard($('draw-canvas'));
  board.setColor(PALETTE[0]);
  board.setSize(10);
  board.onSeg = (seg) => send({ t: 'seg', ...seg });
  board.onUndo = (sid) => send({ t: 'undo', sid });
  board.onClear = () => send({ t: 'clear' });

  function loadPrefs() {
    let savedName = '';
    let savedAvatar = null;
    try {
      savedName = localStorage.getItem('gd-name') || '';
      savedAvatar = localStorage.getItem('gd-avatar');
    } catch {}
    $('name-input').value = savedName;
    if (savedAvatar && AVATARS.includes(savedAvatar)) {
      selectedAvatar = savedAvatar;
    } else {
      selectedAvatar = AVATARS[Math.floor(Math.random() * AVATARS.length)];
    }
    try {
      const code = (new URLSearchParams(location.search).get('room') || '')
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, '')
        .slice(0, 4);
      if (code) $('code-input').value = code;
    } catch {}
  }

  function savePrefs(name) {
    try {
      localStorage.setItem('gd-name', name);
      localStorage.setItem('gd-avatar', selectedAvatar);
    } catch {}
  }

  function buildAvatarGrid() {
    const grid = $('avatar-grid');
    grid.innerHTML = '';
    AVATARS.forEach((avatar, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'avatar-option';
      btn.dataset.avatar = avatar;
      btn.title = 'Goose ' + (i + 1);
      btn.setAttribute('aria-label', 'Goose avatar ' + (i + 1));
      const img = document.createElement('img');
      img.className = 'avatar-img';
      img.src = avatarSrc(avatar);
      img.alt = '';
      img.draggable = false;
      btn.appendChild(img);
      btn.addEventListener('click', () => selectAvatar(avatar));
      grid.appendChild(btn);
    });
    selectAvatar(selectedAvatar);
  }

  function selectAvatar(avatar) {
    selectedAvatar = avatar;
    [...$('avatar-grid').children].forEach((b) => {
      const on = b.dataset.avatar === avatar;
      b.classList.toggle('selected', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function buildToolbar() {
    const palette = $('palette');
    palette.innerHTML = '';
    PALETTE.forEach((color, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch' + (i === 0 ? ' selected' : '');
      btn.style.background = color;
      btn.title = color;
      btn.setAttribute('aria-label', 'Color ' + color);
      btn.addEventListener('click', () => {
        board.setColor(color);
        palette.querySelectorAll('.swatch').forEach((s) => s.classList.remove('selected'));
        btn.classList.add('selected');
        $('btn-eraser').classList.remove('active');
      });
      palette.appendChild(btn);
    });

    const sizes = $('sizes');
    sizes.innerHTML = '';
    SIZES.forEach((size, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'size-btn' + (size === 10 ? ' selected' : '');
      btn.title = 'Brush ' + size;
      btn.setAttribute('aria-label', 'Brush size ' + size);
      const dot = document.createElement('span');
      dot.className = 'size-dot';
      const px = size === 4 ? 6 : size === 10 ? 11 : 17;
      dot.style.width = px + 'px';
      dot.style.height = px + 'px';
      btn.appendChild(dot);
      btn.addEventListener('click', () => {
        board.setSize(size);
        sizes.querySelectorAll('.size-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        $('btn-eraser').classList.remove('active');
        board.setEraser(false);
      });
      sizes.appendChild(btn);
    });
  }

  function initEvents() {
    $('btn-create').addEventListener('click', () => {
      Sound.unlock();
      startConnect('create');
    });
    $('btn-join').addEventListener('click', () => {
      Sound.unlock();
      startConnect('join');
    });
    $('btn-join-public').addEventListener('click', () => {
      Sound.unlock();
      startConnect('public');
    });
    ['privacy-private', 'privacy-public'].forEach((id) => {
      $(id).addEventListener('click', () => {
        if ($(id).disabled) return;
        roomIsPublic = $(id).dataset.privacy === 'public';
        updatePrivacyUI();
      });
    });
    const mascot = $('mascot');
    let mascotTimer = null;
    let bubbleTimer = null;
    mascot.addEventListener('click', () => {
      Sound.unlock();
      Sound.play('pop');
      mascot.classList.remove('honk');
      void mascot.offsetWidth;
      mascot.classList.add('honk');
      clearTimeout(mascotTimer);
      mascotTimer = setTimeout(() => mascot.classList.remove('honk'), 480);
      const lines = ['Honk!', 'Honk honk!', 'Hooonk! 🪿', 'Honk if you love doodling!', 'Beep honk!', 'Honk! Your turn to draw.'];
      const bubble = $('mascot-bubble');
      bubble.textContent = lines[Math.floor(Math.random() * lines.length)];
      bubble.classList.add('show');
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => bubble.classList.remove('show'), 1700);
    });
    $('name-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        startConnect('create');
      }
    });
    $('code-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        startConnect('join');
      }
    });
    $('code-input').addEventListener('input', () => {
      $('code-input').value = $('code-input').value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    });
    $('btn-leave-lobby').addEventListener('click', leaveRoom);
    $('btn-leave-game').addEventListener('click', leaveRoom);
    $('btn-reload').addEventListener('click', () => {
      location.href = location.pathname;
    });

    $('btn-copy').addEventListener('click', async () => {
      if (!room) return;
      const url = location.origin + location.pathname + '?room=' + room.code;
      try {
        await navigator.clipboard.writeText(url);
        toast('Invite link copied! 📋');
      } catch {
        toast('Invite link: ' + url);
      }
    });

    document.querySelectorAll('.stepper-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!room || room.phase !== 'lobby' || room.youId !== room.hostId) return;
        const kind = btn.dataset.setting;
        const delta = Number(btn.dataset.delta);
        const next = { rounds: room.settings.rounds, drawTime: room.settings.drawTime };
        if (kind === 'rounds') {
          const idx = ROUNDS.indexOf(room.settings.rounds);
          const ni = Math.max(0, Math.min(ROUNDS.length - 1, (idx < 0 ? 1 : idx) + delta));
          next.rounds = ROUNDS[ni];
        } else {
          const idx = TIMES.indexOf(room.settings.drawTime);
          const ni = Math.max(0, Math.min(TIMES.length - 1, (idx < 0 ? 1 : idx) + delta));
          next.drawTime = TIMES[ni];
        }
        send({ t: 'settings', ...next });
      });
    });

    $('btn-start').addEventListener('click', () => send({ t: 'start' }));

    $('btn-mute').addEventListener('click', () => {
      Sound.unlock();
      Sound.toggle();
      updateMuteIcon();
    });
    updateMuteIcon();

    $('btn-eraser').addEventListener('click', () => {
      const btn = $('btn-eraser');
      const turnOn = !btn.classList.contains('active');
      btn.classList.toggle('active', turnOn);
      board.setEraser(turnOn);
    });
    $('btn-undo').addEventListener('click', () => board.undo());
    $('btn-clear').addEventListener('click', () => board.clearAll());

    $('guess-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('guess-input');
      const text = input.value.trim();
      if (!text || !room || room.phase !== 'drawing') return;
      send({ t: 'guess', text });
      input.value = '';
    });
  }

  function updateMuteIcon() {
    const muted = Sound.isMuted();
    $('mute-icon').textContent = muted ? '🔇' : '🔊';
    $('btn-mute').classList.toggle('muted', muted);
  }

  function startConnect(kind) {
    const name = $('name-input').value.trim().slice(0, 16);
    if (!name) {
      toast('Please enter a nickname first.');
      $('name-input').focus();
      return;
    }
    let code = '';
    if (kind === 'join') {
      code = $('code-input').value.trim().toUpperCase();
      if (code.length !== 4) {
        toast('Enter the 4-letter room code.');
        $('code-input').focus();
        return;
      }
    }
    if (!location.host) {
      toast('Start the server first with: node server.js — then open http://localhost:3000');
      return;
    }
    savePrefs(name);
    setHomeBusy(true);
    let payload;
    if (kind === 'create') {
      payload = { t: 'create', name, avatar: selectedAvatar, isPublic: roomIsPublic };
    } else if (kind === 'public') {
      payload = { t: 'public', name, avatar: selectedAvatar };
    } else {
      payload = { t: 'join', code, name, avatar: selectedAvatar };
    }
    connect(payload);
  }

  function connect(payload) {
    let socket;
    try {
      socket = new WebSocket((location.protocol === 'https:' ? 'wss' : 'ws') + '://' + location.host + '/ws');
    } catch {
      setHomeBusy(false);
      toast('Could not open a connection to the game server.');
      return;
    }
    ws = socket;
    let opened = false;
    socket.onopen = () => {
      opened = true;
      try {
        socket.send(JSON.stringify(payload));
      } catch {}
    };
    socket.onmessage = (ev) => {
      if (ws !== socket) return;
      let msg;
      try {
        msg = JSON.parse(ev.data);
      } catch {
        return;
      }
      handleMessage(msg);
    };
    socket.onerror = () => {};
    socket.onclose = () => {
      if (ws !== socket) return;
      ws = null;
      setHomeBusy(false);
      if (inRoom) {
        inRoom = false;
        room = null;
        showOverlay('overlay-disconnect');
      } else if (!opened) {
        toast('Could not reach the server. Start it with: node server.js');
      }
    };
  }

  function handleMessage(msg) {
    switch (msg.t) {
      case 'state':
        onState(msg.state);
        break;
      case 'chat':
        addChat(msg.entry);
        break;
      case 'chatReset':
        $('chat-log').innerHTML = '';
        break;
      case 'seg':
        board.applyRemoteSeg({
          sid: msg.sid,
          x1: msg.x1,
          y1: msg.y1,
          x2: msg.x2,
          y2: msg.y2,
          color: msg.color,
          size: msg.size
        });
        break;
      case 'undo':
        board.applyRemoteUndo(msg.sid);
        break;
      case 'clear':
        board.applyRemoteClear();
        break;
      case 'error':
        toast(msg.message);
        setHomeBusy(false);
        break;
      default:
        break;
    }
  }

  function leaveRoom() {
    if (ws) {
      const s = ws;
      ws = null;
      s.onclose = null;
      s.onmessage = null;
      s.onopen = null;
      try {
        s.close();
      } catch {}
    }
    resetToHome();
  }

  function resetToHome() {
    inRoom = false;
    room = null;
    prevPhase = null;
    lastTurnKey = null;
    prevLeft = null;
    choicesKey = null;
    resultsKey = null;
    hideOverlay('overlay-word');
    hideOverlay('overlay-results');
    hideOverlay('overlay-disconnect');
    stopConfetti();
    $('turn-banner').classList.add('hidden');
    board.setEnabled(false);
    board.clearLocal();
    $('chat-log').innerHTML = '';
    $('guess-form').classList.add('hidden');
    $('guess-note').classList.add('hidden');
    $('guess-input').value = '';
    $('word-choices').innerHTML = '';
    showScreen('home');
    setHomeBusy(false);
    try {
      history.replaceState(null, '', location.pathname);
    } catch {}
  }

  function onState(st) {
    const firstJoin = !inRoom;
    inRoom = true;
    room = st;
    setHomeBusy(false);
    if (firstJoin) {
      try {
        history.replaceState(null, '', location.pathname + '?room=' + st.code);
      } catch {}
    }
    hideOverlay('overlay-disconnect');
    const prev = prevPhase;
    if (st.phase === 'lobby') {
      showScreen('lobby');
      hideOverlay('overlay-word');
      hideOverlay('overlay-results');
      stopConfetti();
      $('turn-banner').classList.add('hidden');
      board.setEnabled(false);
      choicesKey = null;
      resultsKey = null;
      lastTurnKey = null;
      prevLeft = null;
      renderLobby(st);
      prevPhase = 'lobby';
      return;
    }
    showScreen('game');
    renderGame(st, prev);
    prevPhase = st.phase;
  }

  function renderLobby(st) {
    $('lobby-code').textContent = st.code;
    const isHost = st.youId === st.hostId;
    const isPublic = Boolean(st.isPublic);
    const badge = $('lobby-privacy');
    badge.textContent = isPublic ? '🌍 public room' : '🔒 private room';
    badge.className = 'privacy-pill ' + (isPublic ? 'is-public' : 'is-private');
    $('lobby-share-hint').textContent = isPublic
      ? 'Anyone can join this public room from the home page — or with the code below.'
      : 'Share the code so friends can join.';
    $('lobby-count').textContent = st.players.length + '/10';
    const list = st.players
      .map(
        (p) => `<div class="lobby-player ${p.isHost ? 'is-host' : ''}">
          <span class="avatar avatar-md" style="--c:${p.color}"><img class="avatar-img" src="${avatarSrc(p.avatar)}" alt="" draggable="false"></span>
          <span class="lp-name">${esc(p.name)}${p.id === st.youId ? ' <em class="you-tag">you</em>' : ''}</span>
          ${p.isHost ? '<span class="host-badge">👑 host</span>' : ''}
        </div>`
      )
      .join('');
    $('lobby-players').innerHTML =
      list + (st.players.length < 10 ? '<div class="lobby-empty">Waiting for more players…</div>' : '');
    $('rounds-val').textContent = st.settings.rounds;
    $('time-val').textContent = st.settings.drawTime + 's';
    document.querySelectorAll('.stepper-btn').forEach((b) => {
      b.disabled = !isHost;
    });
    $('btn-start').classList.toggle('hidden', !isHost);
    $('lobby-wait').classList.toggle('hidden', isHost);
    $('lobby-need').classList.toggle('hidden', !isHost || st.players.length >= 2);
    $('btn-start').disabled = st.players.length < 2;
  }

  function renderGame(st, prev) {
    const you = st.youId;
    const iAmDrawer = st.drawerId === you;
    const players = st.players;
    const drawer = players.find((p) => p.id === st.drawerId);
    const activeTurn =
      st.phase === 'choosing' || st.phase === 'drawing' || st.phase === 'turnEnd';

    $('round-now').textContent = st.round;
    $('round-total').textContent = st.totalRounds;

    const wd = $('word-display');
    const wsub = $('word-sub');
    wd.classList.remove('is-mask', 'is-drawer');
    let display = '';
    let sub = '';
    if (st.phase === 'choosing') {
      if (iAmDrawer) {
        display = 'Your turn to draw!';
        sub = 'Pick a word from the popup';
        wd.classList.add('is-drawer');
      } else {
        display = (drawer ? drawer.name : 'Someone') + ' is choosing a word…';
        sub = 'Get ready to guess!';
      }
    } else if (st.phase === 'drawing') {
      if (iAmDrawer) {
        display = st.wordDisplay;
        sub = 'You are drawing — no guessing!';
        wd.classList.add('is-drawer');
      } else {
        display = st.wordDisplay;
        sub = 'Guess what ' + (drawer ? drawer.name : 'they') + ' is drawing!';
        wd.classList.add('is-mask');
      }
    } else if (st.phase === 'turnEnd') {
      display = 'Next turn…';
      sub = '';
    } else if (st.phase === 'gameEnd') {
      display = 'Game over!';
      sub = '';
    }
    wd.textContent = display;
    wsub.textContent = sub;

    const ring = $('timer-ring');
    const arc = $('timer-arc');
    const ttext = $('timer-text');
    const totalTime = st.turn.totalTime || 0;
    const left = st.turn.timeLeft || 0;
    const frac = totalTime > 0 ? Math.max(0, Math.min(1, left / totalTime)) : 0;
    arc.style.strokeDasharray = String(RING_C);
    arc.style.strokeDashoffset = String(RING_C * (1 - frac));
    ttext.textContent =
      st.phase === 'choosing' || st.phase === 'drawing' || st.phase === 'turnEnd'
        ? String(left)
        : '–';
    ring.classList.toggle('low', st.phase === 'drawing' && left <= 10);
    ring.classList.toggle('idle', st.phase === 'gameEnd');

    const sorted = [...players].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
    $('game-players').innerHTML = sorted
      .map((p, i) => {
        const cls = ['gp'];
        if (activeTurn && p.id === st.drawerId) cls.push('is-drawer');
        if (p.guessed && (st.phase === 'drawing' || st.phase === 'turnEnd')) cls.push('is-guessed');
        if (p.id === you) cls.push('is-you');
        const drawIcon = activeTurn && p.id === st.drawerId ? '<span class="gp-draw" title="Drawing">✏️</span>' : '';
        const okIcon =
          p.guessed && (st.phase === 'drawing' || st.phase === 'turnEnd')
            ? '<span class="gp-ok" title="Guessed it">✓</span>'
            : '';
        return `<li class="${cls.join(' ')}">
          <span class="gp-rank">${i + 1}</span>
          <span class="avatar avatar-sm" style="--c:${p.color}"><img class="avatar-img" src="${avatarSrc(p.avatar)}" alt="" draggable="false"></span>
          <span class="gp-name">${esc(p.name)}${p.id === you ? ' <em class="you-tag">you</em>' : ''}</span>
          <span class="gp-icons">${drawIcon}${okIcon}</span>
          <span class="gp-score">${p.score}</span>
        </li>`;
      })
      .join('');

    const canDraw = st.phase === 'drawing' && iAmDrawer;
    board.setEnabled(canDraw);
    $('toolbar').classList.toggle('hidden', !canDraw);

    const banner = $('turn-banner');
    if (st.phase === 'turnEnd') {
      banner.classList.remove('hidden');
      const bt = $('turn-banner-text');
      if (st.wordDisplay) {
        bt.innerHTML = `${iAmDrawer ? 'Your word was' : 'The word was'} <b>${esc(st.wordDisplay)}</b>`;
      } else {
        bt.textContent = 'Turn over!';
      }
      const reasons = {
        timeUp: "⏰ Time's up!",
        allGuessed: '🎉 Everyone guessed it!',
        drawerLeft: 'The drawer left the game.'
      };
      $('turn-banner-sub').textContent =
        (reasons[st.turn.reason] || '') + (st.phase === 'turnEnd' ? ' Next turn loading…' : '');
    } else {
      banner.classList.add('hidden');
    }

    const form = $('guess-form');
    const note = $('guess-note');
    const me = players.find((p) => p.id === you);
    let canGuess = false;
    let noteText = '';
    if (st.phase === 'drawing') {
      if (iAmDrawer) {
        noteText = "✏️ You're drawing — you can't guess your own word!";
      } else if (me && me.guessed) {
        noteText = '🎉 You guessed it — hang tight for the next turn.';
      } else {
        canGuess = true;
      }
    } else if (st.phase === 'choosing') {
      noteText = '🤔 Waiting for a word to be picked…';
    } else if (st.phase === 'turnEnd') {
      noteText = '⏳ Next turn loading…';
    }
    form.classList.toggle('hidden', !canGuess);
    note.classList.toggle('hidden', canGuess);
    if (!canGuess) note.textContent = noteText || '';
    if (canGuess) {
      $('guess-input').placeholder = `Guess ${drawer ? drawer.name + "'s" : 'the'} word…`;
    }

    handleWordChoices(st, iAmDrawer);
    handleResults(st, prev);
    handleTransitions(st, prev);
  }

  function handleWordChoices(st, iAmDrawer) {
    if (st.phase === 'choosing' && iAmDrawer) {
      showOverlay('overlay-word');
      const key = st.gameId + ':' + st.turnIndex;
      if (choicesKey !== key) {
        choicesKey = key;
        const wrap = $('word-choices');
        wrap.innerHTML = '';
        (st.wordChoices || []).forEach((c) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'word-choice diff-' + c.diff;
          const label = c.diff === 1 ? 'easy' : c.diff === 2 ? 'medium' : 'hard';
          btn.innerHTML = `<span class="wc-word">${esc(c.word)}</span><span class="wc-diff">${label}</span>`;
          btn.addEventListener('click', () => {
            if (!room || room.phase !== 'choosing' || room.youId !== room.drawerId) return;
            send({ t: 'pick', word: c.word });
            wrap.querySelectorAll('button').forEach((b) => {
              b.disabled = true;
            });
            btn.classList.add('picked');
          });
          wrap.appendChild(btn);
        });
      }
      $('choose-count').textContent = `Auto-picking in ${st.turn.timeLeft}s…`;
    } else {
      hideOverlay('overlay-word');
      choicesKey = null;
      if ($('word-choices').children.length) $('word-choices').innerHTML = '';
    }
  }

  function handleResults(st, prev) {
    if (st.phase === 'gameEnd' && st.results) {
      showOverlay('overlay-results');
      const key = st.gameId + '-' + st.results.map((r) => r.id + r.score).join(',');
      if (resultsKey !== key) {
        resultsKey = key;
        renderResults(st);
      }
    } else {
      hideOverlay('overlay-results');
      resultsKey = null;
      if (prev === 'gameEnd' || st.phase === 'lobby') stopConfetti();
    }
  }

  function renderResults(st) {
    const results = st.results;
    const podium = $('results-podium');
    const slots = [2, 1, 3]
      .filter((rank) => results[rank - 1])
      .map((rank) => results[rank - 1]);
    podium.innerHTML = slots
      .map((r) => {
        const medal = r.rank === 1 ? '🥇' : r.rank === 2 ? '🥈' : '🥉';
        return `<div class="podium-spot place-${r.rank}">
          <div class="podium-medal">${medal}</div>
          <div class="avatar avatar-lg" style="--c:${r.color}"><img class="avatar-img" src="${avatarSrc(r.avatar)}" alt="" draggable="false">${
            r.rank === 1 ? '<span class="podium-crown">👑</span>' : ''
          }</div>
          <div class="podium-name">${esc(r.name)}${r.id === st.youId ? ' <em class="you-tag">you</em>' : ''}</div>
          <div class="podium-score">${r.score} pts</div>
          <div class="podium-block">${r.rank}</div>
        </div>`;
      })
      .join('');
    const rest = results.slice(3);
    $('results-list').innerHTML = rest.length
      ? rest
          .map(
            (r) => `<div class="result-row">
              <span class="rr-rank">#${r.rank}</span>
              <span class="avatar avatar-sm" style="--c:${r.color}"><img class="avatar-img" src="${avatarSrc(r.avatar)}" alt="" draggable="false"></span>
              <span class="rr-name">${esc(r.name)}${r.id === st.youId ? ' <em class="you-tag">you</em>' : ''}</span>
              <span class="rr-score">${r.score} pts</span>
            </div>`
          )
          .join('')
      : '';
    const isHost = st.youId === st.hostId;
    $('results-wait').classList.toggle('hidden', isHost);
    const actions = $('results-actions');
    actions.innerHTML = '';
    if (isHost) {
      const again = document.createElement('button');
      again.type = 'button';
      again.className = 'btn btn-primary btn-lg';
      again.textContent = 'Play again';
      again.addEventListener('click', () => send({ t: 'again' }));
      const lobbyBtn = document.createElement('button');
      lobbyBtn.type = 'button';
      lobbyBtn.className = 'btn btn-light btn-lg';
      lobbyBtn.textContent = 'Back to lobby';
      lobbyBtn.addEventListener('click', () => send({ t: 'lobby' }));
      actions.append(again, lobbyBtn);
    }
  }

  function handleTransitions(st, prev) {
    const tk = st.gameId + ':' + st.turnIndex;
    if (st.phase === 'choosing' && lastTurnKey !== tk) {
      lastTurnKey = tk;
      board.clearLocal();
      $('guess-input').value = '';
      Sound.play('pop');
    }
    if (st.phase === 'drawing' && prev === 'choosing') {
      Sound.play('turn');
    }
    if (st.phase === 'drawing') {
      const left = st.turn.timeLeft;
      if (left <= 5 && left > 0 && left !== prevLeft) Sound.play('tick');
      prevLeft = left;
    } else {
      prevLeft = null;
    }
    if (st.phase === 'gameEnd' && prev !== 'gameEnd') {
      Sound.play('end');
      startConfetti();
    }
  }

  function addChat(entry) {
    const log = $('chat-log');
    const el = document.createElement('div');
    if (entry.type === 'system') {
      el.className = 'chat-entry chat-sys';
      el.textContent = entry.text;
    } else if (entry.type === 'correct') {
      el.className = 'chat-entry chat-correct';
      el.innerHTML = `<span class="chat-avatar" style="--c:${entry.color}"><img class="avatar-img" src="${avatarSrc(entry.avatar)}" alt="" draggable="false"></span>
        <span class="chat-text"><b>${esc(entry.name)}</b> guessed the word! <span class="chat-pts">+${entry.points}</span></span>`;
      Sound.play('correct');
    } else {
      el.className = 'chat-entry chat-guess';
      el.innerHTML = `<span class="chat-dot" style="--c:${entry.color}"></span>
        <span class="chat-text"><b style="color:${entry.color}">${esc(entry.name)}</b> ${esc(entry.text)}</span>`;
    }
    log.appendChild(el);
    while (log.children.length > 120) log.removeChild(log.firstChild);
    log.scrollTop = log.scrollHeight;
  }

  function startConfetti() {
    const canvas = $('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#ff9f1c', '#ffbf69', '#2ec4b6', '#83c5be', '#e63946', '#cdb4db', '#ffd6a5'];
    confettiPieces = [];
    for (let i = 0; i < 170; i++) {
      confettiPieces.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.6,
        w: 6 + Math.random() * 8,
        h: 8 + Math.random() * 10,
        color: colors[i % colors.length],
        vy: 2 + Math.random() * 4,
        vx: -1.5 + Math.random() * 3,
        rot: Math.random() * Math.PI,
        vr: -0.15 + Math.random() * 0.3,
        shape: i % 3
      });
    }
    confettiEnd = performance.now() + 5200;
    cancelAnimationFrame(confettiRAF);
    const frame = (now) => {
      const alive = now < confettiEnd;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!alive) {
        confettiRAF = null;
        return;
      }
      for (const p of confettiPieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === 0) {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else if (p.shape === 1) {
          ctx.beginPath();
          ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(0, -p.h / 2);
          ctx.lineTo(p.w / 2, p.h / 2);
          ctx.lineTo(-p.w / 2, p.h / 2);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
      confettiRAF = requestAnimationFrame(frame);
    };
    confettiRAF = requestAnimationFrame(frame);
  }

  function stopConfetti() {
    if (confettiRAF) {
      cancelAnimationFrame(confettiRAF);
      confettiRAF = null;
    }
    const canvas = $('confetti-canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  loadPrefs();
  buildAvatarGrid();
  buildToolbar();
  initEvents();
  updatePrivacyUI();
})();
