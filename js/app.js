(() => {
  const THEME_CSS = `
:root {
  --bg: #fff8f4;
  --surface: #fffdfb;
  --surface-2: #fff6f3;
  --ink: #513849;
  --muted: #866b7b;
  --faint: #b69eac;
  --line: #f2dbe5;
  --line-soft: #fae9f0;
  --line-strong: #e6c5d4;
  --accent: #ff7fa8;
  --accent-strong: #e25784;
  --accent-soft: #fff0f5;
  --pink: #ff8fb3;
  --pink-deep: #e35d89;
  --lavender: #b9a3f2;
  --lavender-soft: #f4efff;
  --mint: #79d6bd;
  --mint-soft: #eaf9f3;
  --sky: #8ecdf3;
  --sky-soft: #eef8ff;
  --butter: #ffdd8a;
  --butter-soft: #fff6dd;
  --green: #2f8a72;
  --green-soft: #e9f8f1;
  --green-line: #bfe8d8;
  --blue: #4e91bd;
  --blue-soft: #edf7ff;
  --red: #e05a76;
  --font-ui: "Nunito", "Trebuchet MS", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  --font-display: "Fredoka", "Nunito", "Trebuchet MS", "Segoe UI", system-ui, sans-serif;
  --font-mono: "Cascadia Mono", Consolas, "SFMono-Regular", Menlo, monospace;
}
* { box-sizing: border-box; }
html, body { min-height: 100%; }
html { -webkit-text-size-adjust: 100%; }
body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  font-family: var(--font-ui);
  font-size: 14px;
  line-height: 1.45;
  color: var(--ink);
  background: var(--bg);
  -webkit-font-smoothing: antialiased;
}
h1, h2, h3, p { margin: 0; }
button { font-family: inherit; color: inherit; cursor: pointer; }
button, input { font-size: inherit; }
input { color: inherit; }
button:disabled { cursor: not-allowed; }
code {
  font-family: var(--font-mono);
  font-size: .9em;
  background: var(--surface-2);
  border: 1px solid var(--line);
  border-radius: 5px;
  padding: 1px 5px;
}
.hidden { display: none !important; }
.muted { font-size: 12px; color: var(--muted); line-height: 1.5; }
.paper-grain { display: none; }
#app { position: relative; z-index: 1; flex: 1; display: flex; flex-direction: column; min-height: 0; }
.screen { position: relative; flex: 1; width: 100%; }
#screen-home, #screen-lobby, #screen-game { display: flex; flex-direction: column; }
#screen-lobby { align-items: center; }
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  border-bottom: 1px solid var(--line);
}
.home-topbar, .lobby-top { padding: 0 0 16px; }
.brand { display: flex; align-items: center; gap: 12px; min-width: 0; }
.brand-goose {
  width: 42px;
  height: 42px;
  padding: 6px;
  background: #fff3df;
  border: 1px solid #e6d2b4;
  border-radius: 12px;
  transform: none;
  box-shadow: none;
  flex: none;
}
.brand-text { min-width: 0; }
.brand-text h1 {
  font-size: 22px;
  line-height: 1.1;
  font-weight: 700;
  letter-spacing: -.02em;
  text-shadow: none;
  color: var(--ink);
}
.brand-dot { color: var(--accent); }
.brand-text p { font-size: 12px; color: var(--muted); margin-top: 2px; letter-spacing: 0; }
.dot { color: var(--faint); font-weight: 400; }
.topbar-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.topbar-note {
  font-size: 12px;
  color: var(--muted);
  background: transparent;
  border: none;
  border-radius: 0;
  padding: 0;
  transform: none;
  white-space: nowrap;
}
.btn {
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink);
  background: var(--surface);
  border: 1px solid var(--line-strong);
  border-radius: 9px;
  padding: 9px 14px;
  box-shadow: none;
  transition: background-color .15s ease, border-color .15s ease, color .15s ease, transform .05s ease;
  line-height: 1.2;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.btn:hover { background: #f5f1e8; border-color: #a9a08e; transform: none; box-shadow: none; filter: none; }
.btn:active { transform: translateY(1px); box-shadow: none; }
.btn:disabled { opacity: .55; cursor: not-allowed; transform: none; box-shadow: none; filter: none; }
.btn-primary { background: var(--accent); border-color: var(--accent-strong); color: #1c211b; font-weight: 700; }
.btn-primary:hover { background: #dc7810; border-color: #a45508; }
.btn-secondary { background: #f4f1e8; border-color: var(--line-strong); color: var(--ink); }
.btn-light { background: var(--surface); }
.btn-ghost { background: transparent; border-color: var(--line-strong); box-shadow: none; color: var(--muted); }
.btn-ghost:hover { background: #f5f1e8; color: var(--ink); }
.sticker-goose { background: #fbf3e5; border-color: #e0c79d; }
.sticker-pond { background: #edf4f0; border-color: #c5d9ce; }
.sticker-sky { background: #f2f5f6; border-color: var(--line-strong); }
.sticker-berry { background: var(--red); border-color: #9f3e2d; color: #fff; }
.btn.mini { font-size: 12px; padding: 6px 10px; border-width: 1px; border-radius: 8px; box-shadow: none; }
.btn.mini:active { box-shadow: none; }
.btn-sm { padding: 7px 12px; font-size: 12.5px; }
.btn-lg { padding: 10px 18px; font-size: 13.5px; }
.btn-xl { width: 100%; padding: 12px 16px; font-size: 14px; border-radius: 10px; }
.card {
  position: relative;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: 0 1px 2px rgba(30, 36, 30, .04), 0 10px 28px -24px rgba(30, 36, 30, .35);
  padding: 22px;
}
.tilt-a, .tilt-b { transform: none; }
.card-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.card-title { font-size: 17px; font-weight: 700; letter-spacing: -.01em; color: var(--ink); text-shadow: none; }
.card-sub { font-size: 12.5px; color: var(--muted); line-height: 1.5; margin-bottom: 12px; }
.goose-note { display: none; }
.field-label {
  display: block;
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .07em;
  color: var(--muted);
  margin: 14px 0 6px;
}
.home-card .card-head + .field-label { margin-top: 0; }
.text-input {
  display: block;
  width: 100%;
  height: 42px;
  font-family: var(--font-ui);
  font-size: 14px;
  font-weight: 500;
  color: var(--ink);
  background: #fffefb;
  border: 1px solid var(--line-strong);
  border-radius: 9px;
  padding: 8px 12px;
  box-shadow: none;
  outline: none;
  transition: border-color .15s ease, box-shadow .15s ease, background-color .15s ease;
}
.text-input::placeholder { color: #9b9587; font-weight: 400; }
.text-input:focus { background: #fff; border-color: var(--accent); box-shadow: 0 0 0 3px rgba(234, 131, 24, .16); transform: none; }
.field-hint { font-size: 12px; color: var(--muted); line-height: 1.5; margin: 8px 0 12px; font-style: normal; }
.field-hint.center { text-align: center; margin: 0; }
.home-inner {
  width: min(1080px, 100%);
  margin: 0 auto;
  padding: 24px 24px 18px;
  display: flex;
  flex-direction: column;
  gap: 22px;
  flex: 1;
}
.home-grid { display: grid; grid-template-columns: 1.03fr .97fr; gap: 20px; align-items: start; }
.home-foot { margin-top: auto; }
.avatar-grid { display: grid; grid-template-columns: repeat(9, minmax(0, 1fr)); gap: 6px; }
.avatar-option {
  width: auto;
  height: auto;
  aspect-ratio: 1;
  padding: 3px;
  display: grid;
  place-items: center;
  background: var(--surface-2);
  border: 1px solid var(--line);
  border-radius: 9px;
  overflow: hidden;
  cursor: pointer;
  transition: background-color .12s ease, border-color .12s ease, box-shadow .12s ease;
}
.avatar-option .avatar-img { width: 100%; height: 100%; object-fit: cover; object-position: center; display: block; border-radius: 6px; pointer-events: none; }
.avatar-option:hover { background: #f2ede2; border-color: var(--line-strong); transform: none; }
.avatar-option.selected { background: #fff7ea; border-color: var(--accent); box-shadow: 0 0 0 2px rgba(234, 131, 24, .18); transform: none; }
.privacy-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.privacy-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  text-align: left;
  padding: 10px 11px;
  background: var(--surface-2);
  border: 1px solid var(--line);
  border-radius: 10px;
  cursor: pointer;
  box-shadow: none;
  color: var(--ink);
  transition: background-color .12s ease, border-color .12s ease;
}
.privacy-btn:hover { background: #f5f1e8; border-color: var(--line-strong); }
.privacy-btn:active { transform: none; box-shadow: none; }
.privacy-btn .privacy-icon { display: none; }
.privacy-text { display: flex; flex-direction: column; gap: 2px; line-height: 1.2; min-width: 0; }
.privacy-text b { font-size: 13px; font-weight: 600; }
.privacy-text small { font-size: 11px; color: var(--muted); }
.privacy-btn::after {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  margin-left: auto;
  flex: none;
  background: transparent;
}
.privacy-btn.active { background: var(--accent-soft); border-color: #e0ac70; transform: none; }
.privacy-btn.active .privacy-text small { color: #7c5525; }
.privacy-btn.active::after { background: var(--accent); border-color: var(--accent-strong); box-shadow: 0 0 0 2px rgba(234, 131, 24, .18); }
#privacy-public.active { background: var(--blue-soft); border-color: #9ebfd0; transform: none; }
#privacy-public.active .privacy-text small { color: #3d6378; }
#privacy-public.active::after { background: var(--blue); border-color: var(--blue); box-shadow: 0 0 0 2px rgba(46, 99, 127, .15); }
.privacy-btn:disabled { opacity: .55; cursor: not-allowed; }
.join-row { display: flex; gap: 8px; align-items: stretch; }
.code-input {
  flex: 1;
  min-width: 0;
  text-transform: uppercase;
  font-family: var(--font-mono);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 6px;
  text-align: center;
  padding: 8px 8px 8px 14px;
  height: 42px;
}
.join-row .btn { flex: none; min-width: 88px; }
.or-row { display: flex; align-items: center; gap: 10px; margin: 14px 0; color: var(--muted); font-size: 11.5px; font-style: normal; }
.or-row::before, .or-row::after { content: ""; flex: 1; border-top: 1px solid var(--line-soft); }
#btn-join-public { width: 100%; font-weight: 600; background: #f2f6f7; border-color: #bdced6; color: var(--ink); }
#btn-join-public:hover { background: #e7f0f3; border-color: #a4bec9; }
.steps {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--line-soft);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.step { display: flex; align-items: flex-start; gap: 10px; font-size: 12.5px; }
.step-num {
  flex: none;
  width: 22px;
  height: 22px;
  margin-top: 1px;
  display: grid;
  place-items: center;
  font-family: var(--font-ui);
  font-size: 11px;
  font-weight: 700;
  background: #f3efe5;
  border: 1px solid var(--line);
  border-radius: 50%;
  box-shadow: none;
  transform: none;
  color: var(--muted);
}
.step:nth-child(2) .step-num, .step:nth-child(3) .step-num { background: #f3efe5; transform: none; }
.step > div { flex: 1; min-width: 0; }
.step b { display: block; font-size: 12.5px; font-weight: 600; margin-bottom: 1px; color: var(--ink); }
.step div span { display: block; color: var(--muted); font-size: 12px; line-height: 1.4; }
.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 14px 0 0;
  font-size: 11.5px;
  color: var(--muted);
  border-top: 1px solid var(--line);
}
.footer-links { display: flex; align-items: center; gap: 8px; }
.footer b { font-family: var(--font-ui); color: var(--muted); font-weight: 500; }
.mascot, .mascot-bubble { display: none !important; }
.avatar {
  display: inline-grid;
  place-items: center;
  flex: none;
  position: relative;
  line-height: 1;
  background: var(--surface-2);
  border: 1px solid var(--line);
  border-radius: 50%;
  box-shadow: none;
  overflow: hidden;
}
.avatar-img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
  pointer-events: none;
}
.avatar-sm { width: 28px; height: 28px; }
.avatar-md { width: 34px; height: 34px; }
.avatar-lg { width: 60px; height: 60px; border-width: 1px; box-shadow: none; }
.you-tag {
  font-style: normal;
  font-family: var(--font-ui);
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .05em;
  background: #eae5d9;
  color: var(--muted);
  border: 1px solid var(--line);
  border-radius: 4px;
  padding: 1px 4px;
  vertical-align: middle;
}
.lobby-inner {
  width: min(1000px, 100%);
  margin: 0 auto;
  padding: 24px 24px 40px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.brand-small .brand-goose { width: 38px; height: 38px; padding: 5px; }
.brand-small .brand-text h1 { font-size: 20px; }
.privacy-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: .08em;
  text-transform: uppercase;
  padding: 6px 10px;
  border: 1px solid var(--line);
  border-radius: 999px;
  box-shadow: none;
  background: var(--accent-soft);
  color: #7c5525;
  transform: none;
  white-space: nowrap;
}
.privacy-pill::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: var(--accent); }
.privacy-pill.is-public { background: var(--green-soft); border-color: var(--green-line); color: #1c5a43; transform: none; }
.privacy-pill.is-public::before { background: var(--green); }
.privacy-pill.is-private { transform: none; }
.room-pill {
  align-self: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(30, 36, 30, .04), 0 10px 24px -22px rgba(30, 36, 30, .28);
  padding: 11px 16px;
  transform: none;
  margin-top: 4px;
}
.room-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); }
.room-code {
  font-family: var(--font-mono);
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 6px;
  color: var(--ink);
  text-shadow: none;
  line-height: 1;
}
.lobby-grid { display: grid; grid-template-columns: 1.02fr .98fr; gap: 18px; align-items: start; margin-top: 2px; }
.count-pill {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  background: #f3efe5;
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 2px 8px;
  color: var(--muted);
  box-shadow: none;
  transform: none;
}
.lobby-players { display: flex; flex-direction: column; gap: 6px; min-height: 160px; }
.lobby-player {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--surface-2);
  border: 1px solid var(--line-soft);
  border-radius: 10px;
  padding: 7px 10px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink);
}
.lobby-player.is-host { border-color: #e2cda9; background: #fbf5ea; box-shadow: none; transform: none; }
.lobby-empty { text-align: center; font-size: 12px; color: var(--muted); font-style: normal; padding: 12px 0 2px; }
.lp-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.host-badge {
  font-size: 9.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .06em;
  background: transparent;
  border: 1px solid #d6bd94;
  color: #7c5a27;
  border-radius: 5px;
  padding: 2px 6px;
  white-space: nowrap;
}
.setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--line-soft);
}
.setting-row:last-of-type { border-bottom: none; }
.setting-name { font-size: 13.5px; font-weight: 600; }
.setting-desc { font-size: 11.5px; color: var(--muted); margin-top: 2px; }
.stepper { display: flex; align-items: center; gap: 6px; }
.stepper-btn {
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  padding: 0;
  font-family: var(--font-ui);
  font-size: 16px;
  font-weight: 500;
  background: var(--surface);
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  box-shadow: none;
  cursor: pointer;
  line-height: 1;
  color: var(--ink);
}
.stepper-btn:hover:not(:disabled) { background: #f5f1e8; border-color: #a9a08e; transform: none; }
.stepper-btn:active:not(:disabled) { transform: translateY(1px); box-shadow: none; }
.stepper-btn:disabled { opacity: .4; cursor: not-allowed; box-shadow: none; }
.stepper-val {
  min-width: 52px;
  text-align: center;
  font-family: var(--font-ui);
  font-size: 13px;
  font-weight: 600;
  background: var(--surface-2);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 6px 8px;
  color: var(--ink);
}
.lobby-cta {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--line-soft);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.lobby-cta .muted { text-align: center; font-style: normal; }
.game-top {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: 12px 20px;
  border-bottom: 1px solid var(--line);
  background: var(--surface);
}
.brand-mini .brand-goose { width: 34px; height: 34px; padding: 4px; border-radius: 10px; box-shadow: none; }
.round-pill {
  font-size: 12px;
  font-weight: 600;
  background: #f4f1e8;
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 6px 10px;
  box-shadow: none;
  transform: none;
  color: var(--muted);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.round-pill b { font-family: var(--font-ui); font-weight: 700; color: var(--ink); }
.word-bar {
  flex: 1;
  min-width: 180px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}
.word-display {
  font-family: var(--font-ui);
  font-size: clamp(22px, 2.5vw, 30px);
  font-weight: 700;
  letter-spacing: .08em;
  line-height: 1.15;
  color: var(--ink);
  text-shadow: none;
  overflow-wrap: anywhere;
}
.word-display.is-mask { color: var(--ink); }
.word-display.is-drawer { color: var(--accent-strong); text-shadow: none; }
.word-sub { font-size: 11.5px; color: var(--muted); font-style: normal; }
.game-actions { display: flex; align-items: center; gap: 8px; margin-left: auto; }
.timer-ring { position: relative; width: 44px; height: 44px; flex: none; display: grid; place-items: center; }
.timer-ring svg { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg); }
.ring-bg { fill: transparent; stroke: #e9e3d7; stroke-width: 5; }
.ring-fg { fill: none; stroke: var(--accent); stroke-width: 5; stroke-linecap: round; transition: stroke-dashoffset .3s linear, stroke .2s; }
.timer-ring.low .ring-fg { stroke: var(--red); }
.timer-ring.idle .ring-fg { stroke: #c6bfb1; }
.timer-text { position: relative; font-family: var(--font-ui); font-size: 13px; font-weight: 700; color: var(--ink); font-variant-numeric: tabular-nums; }
.timer-ring.low .timer-text { color: var(--red); }
.icon-btn {
  width: 38px;
  height: 38px;
  padding: 0;
  display: grid;
  place-items: center;
  font-size: 16px;
  line-height: 1;
  color: var(--ink);
  background: var(--surface);
  border: 1px solid var(--line-strong);
  border-radius: 9px;
  box-shadow: none;
  cursor: pointer;
  transition: background-color .15s ease, border-color .15s ease;
  flex: none;
}
.icon-btn:hover { background: #f5f1e8; border-color: #a9a08e; transform: none; box-shadow: none; }
.icon-btn:active { transform: translateY(1px); }
.icon-btn svg { width: 18px; height: 18px; display: block; }
.icon-btn.muted { background: #f1ede3; color: var(--muted); opacity: 1; }
.game-layout {
  display: grid;
  grid-template-columns: 218px minmax(0, 1fr) 286px;
  gap: 16px;
  padding: 16px 20px 24px;
  align-items: stretch;
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  flex: 1;
}
.players-panel, .chat-panel { padding: 14px; min-width: 0; }
.players-panel .card-head, .chat-panel .card-head { margin-bottom: 10px; align-items: center; }
.players-panel .card-title, .chat-panel .card-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); }
.game-players { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.gp {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 6px 7px;
  border: 1px solid transparent;
  border-radius: 9px;
  background: transparent;
  font-size: 12.5px;
  transition: background-color .15s, border-color .15s;
  min-width: 0;
}
.gp.is-you { border-color: var(--line); background: var(--surface-2); }
.gp.is-drawer { background: var(--accent-soft); border-color: #edd0a7; box-shadow: none; transform: none; }
.gp.is-guessed { background: var(--green-soft); border-color: var(--green-line); }
.gp-rank { font-family: var(--font-ui); font-size: 11px; color: var(--faint); width: 12px; text-align: center; flex: none; font-variant-numeric: tabular-nums; }
.gp-name { flex: 1; min-width: 0; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gp-icons { display: flex; align-items: center; gap: 4px; font-size: 11px; flex: none; }
.gp-draw { width: 7px; height: 7px; border-radius: 50%; background: var(--accent-strong); display: inline-block; }
.gp-ok { color: var(--green); font-weight: 700; }
.gp-score { font-family: var(--font-ui); font-size: 12px; font-weight: 700; min-width: 26px; text-align: right; flex: none; font-variant-numeric: tabular-nums; }
.board-col { min-width: 0; display: flex; flex-direction: column; gap: 10px; }
.canvas-wrap {
  position: relative;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: 0 1px 2px rgba(30, 36, 30, .04), 0 12px 30px -24px rgba(30, 36, 30, .3);
  padding: 10px;
}
.canvas-wrap::before, .canvas-wrap::after { display: none !important; content: none; }
#draw-canvas {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 2;
  background: #fffefb;
  border: 1px solid #ded7c9;
  border-radius: 8px;
  touch-action: none;
  cursor: crosshair;
}
#draw-canvas.is-disabled { cursor: default; }
.turn-banner {
  position: absolute;
  inset: 10px;
  display: grid;
  place-items: center;
  background: rgba(255, 253, 248, .82);
  border-radius: 8px;
  z-index: 4;
  pointer-events: none;
}
.turn-banner-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 12px;
  box-shadow: 0 12px 30px -16px rgba(20, 25, 20, .35);
  padding: 16px 22px;
  text-align: center;
  transform: none;
  max-width: 90%;
  animation: none;
}
#turn-banner-text { font-size: 19px; font-weight: 700; color: var(--ink); text-shadow: none; line-height: 1.3; }
#turn-banner-text b { letter-spacing: .04em; color: var(--accent-strong); }
.turn-banner-sub { font-size: 12px; color: var(--muted); margin-top: 4px; font-style: normal; }
.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 16px;
  padding: 10px 12px;
  transform: none;
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(30, 36, 30, .04);
}
.tool-group { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.tool-label { font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); }
.palette { display: flex; flex-wrap: wrap; gap: 5px; }
.swatch {
  width: 20px;
  height: 20px;
  border: 1px solid rgba(20, 25, 20, .18);
  border-radius: 50%;
  cursor: pointer;
  padding: 0;
  box-shadow: none;
  transition: transform .1s ease;
}
.swatch:hover { transform: scale(1.15); }
.swatch.selected { outline: 2px solid var(--ink); outline-offset: 2px; transform: scale(1.06); }
.sizes { display: flex; align-items: center; gap: 4px; }
.size-btn {
  width: 32px;
  height: 32px;
  padding: 0;
  display: grid;
  place-items: center;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  cursor: pointer;
  box-shadow: none;
  transition: background-color .1s, border-color .1s;
}
.size-btn:hover { background: #f5f1e8; border-color: var(--line-strong); transform: none; }
.size-btn.selected { background: var(--accent-soft); border-color: #dda968; box-shadow: none; transform: none; }
.size-dot { background: var(--ink); border-radius: 50%; display: block; }
.tool-actions { display: flex; gap: 6px; flex-wrap: wrap; margin-left: auto; }
.tool-btn {
  font-family: var(--font-ui);
  font-size: 12px;
  font-weight: 600;
  padding: 7px 10px;
  color: var(--ink);
  background: var(--surface);
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  box-shadow: none;
  cursor: pointer;
  transition: background-color .12s, border-color .12s, color .12s;
  line-height: 1.1;
}
.tool-btn:hover { background: #f5f1e8; border-color: #a9a08e; transform: none; box-shadow: none; }
.tool-btn:active { transform: translateY(1px); box-shadow: none; }
.tool-btn.active { background: var(--ink); border-color: var(--ink); color: #fffdf8; box-shadow: none; transform: none; }
.chat-panel { display: flex; flex-direction: column; gap: 8px; min-height: 0; }
.chat-log {
  flex: 1 1 auto;
  min-height: 260px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  overflow-y: auto;
  padding: 8px;
  background: var(--surface-2);
  border: 1px solid var(--line-soft);
  border-radius: 9px;
}
.chat-entry { font-size: 12.5px; line-height: 1.4; word-break: break-word; }
.chat-sys { text-align: center; font-style: normal; color: var(--muted); font-size: 11px; padding: 2px 4px; }
.chat-correct { display: flex; align-items: flex-start; gap: 7px; background: var(--green-soft); border: 1px solid var(--green-line); border-radius: 8px; padding: 6px 8px; color: #1a4d3a; font-size: 12px; }
.chat-correct b { color: #123b2c; font-weight: 600; }
.chat-avatar { width: 22px; height: 22px; flex: none; display: grid; place-items: center; font-size: 12px; background: var(--surface); border: 1px solid var(--line); border-radius: 50%; box-shadow: none; overflow: hidden; }
.chat-avatar .avatar-img { border-radius: 50%; }
.chat-pts { font-family: var(--font-ui); font-size: 11px; font-weight: 700; color: var(--green); margin-left: 2px; }
.chat-guess { display: flex; align-items: baseline; gap: 6px; padding: 1px 2px; }
.chat-dot { width: 6px; height: 6px; border-radius: 50%; flex: none; background: var(--c, var(--ink)); border: none; }
.chat-text { min-width: 0; }
.guess-note {
  font-size: 12px;
  color: var(--muted);
  font-style: normal;
  line-height: 1.45;
  padding: 8px 10px;
  background: var(--surface-2);
  border: 1px solid var(--line-soft);
  border-radius: 8px;
  text-align: center;
}
.guess-form { display: flex; gap: 6px; align-items: stretch; }
.guess-input {
  flex: 1;
  min-width: 0;
  font-family: var(--font-ui);
  font-size: 13px;
  font-weight: 400;
  color: var(--ink);
  background: #fffefb;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  padding: 8px 10px;
  box-shadow: none;
  outline: none;
}
.guess-input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(234, 131, 24, .16); }
.guess-input::placeholder { color: #9b9587; font-weight: 400; }
.overlay {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(24, 29, 24, .46);
  overflow-y: auto;
}
.modal {
  position: relative;
  width: min(560px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 16px;
  box-shadow: 0 24px 60px -22px rgba(15, 20, 15, .45);
  padding: 24px;
  animation: fade-up .16s ease;
  transform: none;
}
@keyframes fade-up { from { opacity: 0; transform: translateY(6px); } }
.modal-title { font-size: 20px; font-weight: 700; text-align: center; margin-bottom: 6px; letter-spacing: -.01em; color: var(--ink); text-shadow: none; }
.tape { display: none !important; }
.word-modal { text-align: center; }
.word-modal .muted { margin-bottom: 4px; font-size: 12.5px; color: var(--muted); }
.word-choices { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 18px 0 12px; }
.word-choice {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 16px 8px;
  cursor: pointer;
  color: var(--ink);
  background: var(--surface-2);
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  box-shadow: none;
  font-family: var(--font-ui);
  transition: background-color .12s, border-color .12s;
}
.word-choice.diff-1 { background: #eff6f2; border-color: #c3dbce; transform: none; }
.word-choice.diff-2 { background: #fbf4e8; border-color: #e0c89f; transform: none; }
.word-choice.diff-3 { background: #f9eee8; border-color: #deb8a8; transform: none; }
.word-choice:hover:not(:disabled) { background: #fff; border-color: var(--accent); transform: none; box-shadow: none; }
.word-choice:active:not(:disabled) { transform: translateY(1px); }
.word-choice:disabled { opacity: .55; cursor: default; }
.word-choice.picked { opacity: 1; outline: 2px solid var(--accent); outline-offset: 2px; transform: none; }
.wc-word { font-size: 16px; font-weight: 600; line-height: 1.25; word-break: break-word; }
.wc-diff { font-family: var(--font-ui); font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); background: transparent; border: none; border-radius: 0; padding: 0; }
.choose-count { font-size: 12px; font-style: normal; color: var(--muted); }
#confetti-canvas { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }
.results-modal { width: min(620px, 100%); text-align: center; z-index: 2; }
.results-title { font-size: 23px; font-weight: 700; margin-bottom: 16px; text-shadow: none; color: var(--ink); }
.results-podium { display: flex; align-items: flex-end; justify-content: center; gap: 12px; margin: 8px 0 16px; }
.podium-spot { flex: 1; max-width: 160px; display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 0; position: relative; }
.podium-medal { font-family: var(--font-ui); font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); line-height: 1; margin-bottom: 2px; }
.podium-spot .avatar-lg { margin: 2px 0; width: 58px; height: 58px; }
.podium-name { font-size: 13px; font-weight: 600; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.podium-score { font-family: var(--font-ui); font-size: 11px; font-weight: 600; color: var(--muted); background: var(--surface-2); border: 1px solid var(--line); border-radius: 6px; padding: 1px 7px; box-shadow: none; }
.podium-block { width: 100%; display: flex; align-items: center; justify-content: center; font-family: var(--font-ui); font-size: 17px; font-weight: 700; border: 1px solid var(--line); border-radius: 8px; box-shadow: none; margin-top: 6px; color: var(--ink); }
.place-1 .podium-block { height: 76px; background: #f5e1b7; border-color: #dfc07c; }
.place-2 .podium-block { height: 58px; background: #e9ecef; border-color: #cdd4da; }
.place-3 .podium-block { height: 44px; background: #f0dfd3; border-color: #d8bea9; }
.podium-crown { display: none; }
.results-list { display: flex; flex-direction: column; gap: 5px; text-align: left; }
.result-row { display: flex; align-items: center; gap: 8px; background: var(--surface-2); border: 1px solid var(--line-soft); border-radius: 8px; padding: 6px 10px; font-size: 13px; }
.rr-rank { font-family: var(--font-ui); font-size: 11px; color: var(--muted); width: 24px; flex: none; font-variant-numeric: tabular-nums; }
.rr-name { flex: 1; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rr-score { font-family: var(--font-ui); font-weight: 600; font-size: 12px; flex: none; font-variant-numeric: tabular-nums; }
.results-actions { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-top: 16px; }
.results-actions:empty { display: none; }
.results-modal > .muted { margin-top: 12px; font-style: normal; }
.disconnect-modal { width: min(430px, 100%); text-align: center; }
.disconnect-modal .btn { margin-top: 16px; }
.toast-wrap {
  position: fixed;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  z-index: 120;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  pointer-events: none;
  width: min(92vw, 520px);
}
.toast {
  background: var(--ink);
  color: #fffdf8;
  border: 1px solid #3b433a;
  border-radius: 9px;
  padding: 9px 15px;
  font-size: 12.5px;
  font-weight: 500;
  box-shadow: 0 10px 24px -12px rgba(0, 0, 0, .45);
  max-width: 100%;
  text-align: center;
  line-height: 1.35;
  animation: toast-in .18s ease;
  transition: opacity .22s, transform .22s;
}
.toast.out { opacity: 0; transform: translateY(5px); }
@keyframes toast-in { from { opacity: 0; transform: translateY(6px); } }

body {
  background-color: #fff8f4;
  background-image:
    radial-gradient(circle at 8% 6%, rgba(255, 188, 214, .42), transparent 25%),
    radial-gradient(circle at 93% 8%, rgba(168, 216, 255, .40), transparent 27%),
    radial-gradient(circle at 84% 94%, rgba(204, 183, 255, .30), transparent 26%),
    radial-gradient(circle at 5% 88%, rgba(167, 236, 213, .34), transparent 24%);
  background-attachment: fixed;
}
.muted { font-weight: 600; color: var(--muted); }
.topbar { border-bottom: 1.5px dashed #f0d4e1; }
.brand { gap: 11px; }
.brand-goose {
  padding: 7px;
  background: #ffe7f0;
  border: 1.5px solid #ffc7da;
  border-radius: 16px;
  box-shadow: 0 3px 0 #ffd7e5;
  transform: rotate(-3deg);
  transition: transform .2s ease;
}
.brand:hover .brand-goose { transform: rotate(2deg) scale(1.04); }
.brand-goose path:first-child { fill: #fffafc; stroke: #6d4b5e; }
.brand-goose path:nth-of-type(2) { fill: #ff9bbe; stroke: #6d4b5e; }
.brand-goose path:nth-of-type(3) { stroke: #ff9bbe; }
.brand-goose circle { fill: #6d4b5e; }
.brand-text h1 {
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -.01em;
  color: #5a3c50;
}
.brand-dot { color: var(--pink); }
.brand-text p { font-weight: 700; color: var(--muted); }
.topbar-note {
  font-size: 11.5px;
  font-weight: 700;
  color: #a45c7a;
  background: #fff0f6;
  border: 1px solid #ffd6e5;
  border-radius: 999px;
  padding: 6px 12px;
}

.card {
  background: rgba(255, 253, 251, .96);
  border: 1.5px solid #f4dbe6;
  border-radius: 26px;
  box-shadow: 0 4px 0 #fbe6ee, 0 22px 42px -30px rgba(147, 96, 121, .42);
  padding: 24px;
}
.home-card::after {
  content: "";
  position: absolute;
  top: 24px;
  right: 24px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #ffc6da;
  box-shadow: -14px 0 0 #ffe3a9, -28px 0 0 #c5ebdf;
  pointer-events: none;
}
.join-card::after { box-shadow: -14px 0 0 #cfe8ff, -28px 0 0 #e0d4ff; }
.card-title {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0;
  color: #5a3a4e;
}
.card-sub { font-size: 13px; font-weight: 600; color: var(--muted); }
.field-label {
  font-weight: 800;
  letter-spacing: .1em;
  color: #b0708a;
}
.text-input {
  height: 46px;
  font-family: var(--font-ui);
  font-size: 14.5px;
  font-weight: 700;
  color: #5a3a4e;
  background: #fffefe;
  border: 1.5px solid #f0d0dd;
  border-radius: 16px;
  padding: 9px 14px;
}
.text-input::placeholder { color: #c2a6b4; font-weight: 600; }
.text-input:focus {
  background: #fff;
  border-color: var(--pink);
  box-shadow: 0 0 0 4px rgba(255, 143, 179, .20);
}
.field-hint { font-size: 12px; font-weight: 600; color: var(--muted); }
.or-row {
  font-family: var(--font-display);
  font-size: 12px;
  font-weight: 500;
  color: #b391a3;
}
.or-row::before, .or-row::after { border-top: 1.5px dashed #f1d7e3; }

.btn {
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 500;
  color: #5a3a4e;
  background: #fff9fb;
  border: 1.5px solid #e9c7d6;
  border-radius: 999px;
  padding: 10px 16px;
  box-shadow: 0 3px 0 #f3dbe5;
  transition: transform .12s ease, box-shadow .12s ease, background-color .12s ease, border-color .12s ease, color .12s ease;
}
.btn:hover {
  background: #fff3f8;
  border-color: #f3aeca;
  transform: translateY(-1px);
  box-shadow: 0 4px 0 #f1d3df;
}
.btn:active { transform: translateY(2px); box-shadow: 0 1px 0 #efd6e1; }
.btn:disabled { opacity: .55; transform: none; }
.btn-primary {
  font-weight: 600;
  color: #5a233b;
  background: linear-gradient(180deg, #ffb3ca 0%, #ff93b5 100%);
  border-color: #f07fa5;
  box-shadow: 0 4px 0 #ec93b1, 0 12px 20px -12px rgba(255, 137, 174, .55);
}
.btn-primary:hover {
  background: linear-gradient(180deg, #ffc0d4 0%, #ff9fbe 100%);
  border-color: #f07fa5;
  box-shadow: 0 5px 0 #ec93b1, 0 14px 22px -12px rgba(255, 137, 174, .55);
}
.btn-primary:active { box-shadow: 0 2px 0 #ec93b1; }
.btn-secondary { background: #f5f0ff; border-color: #ddceff; color: #5d4a83; box-shadow: 0 3px 0 #e4d9ff; }
.btn-secondary:hover { background: #ede5ff; border-color: #cdb9ff; box-shadow: 0 4px 0 #dbceff; }
.btn-ghost { background: transparent; border-color: #e9cedb; box-shadow: none; color: #947284; }
.btn-ghost:hover { background: #fff0f6; border-color: #f0bfd2; box-shadow: none; }
.btn-ghost:active { box-shadow: none; }
.sticker-goose { background: #f4efff; border-color: #d8c9ff; color: #6a5596; box-shadow: 0 3px 0 #e4dbff; }
.sticker-pond { background: #eaf9f3; border-color: #bfe8d8; color: #3d806e; }
.sticker-sky { background: #eef8ff; border-color: #c4e3fa; color: #3f7196; }
.sticker-berry { background: #ffe6ee; border-color: #ffc0d5; color: #a34767; }
.btn.mini { font-size: 12.5px; padding: 7px 12px; border-radius: 999px; box-shadow: 0 2px 0 #f3dbe5; }
.btn.mini:active { box-shadow: 0 1px 0 #efd6e1; }
.btn-sm { font-size: 13px; padding: 8px 13px; }
.btn-lg { font-size: 14px; padding: 10px 18px; }
.btn-xl { font-size: 15px; font-weight: 600; padding: 12px 18px; border-radius: 999px; }
#btn-copy { box-shadow: 0 3px 0 #e4dbff; }
.sticker-goose:hover { background: #ece4ff; border-color: #c6b1ff; box-shadow: 0 4px 0 #dbceff; }
#btn-join-public {
  background: #eef8ff;
  border-color: #b9ddf8;
  color: #3f7196;
  box-shadow: 0 3px 0 #d6ebfb;
}
#btn-join-public:hover { background: #e3f3ff; border-color: #9ccdee; box-shadow: 0 4px 0 #cde6fa; }

.avatar-grid { grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 8px; }
.avatar-option {
  padding: 4px;
  background: #fff3f8;
  border: 1.5px solid #ffd9e7;
  border-radius: 16px;
  transition: transform .14s ease, background-color .14s ease, border-color .14s ease, box-shadow .14s ease;
}
.avatar-option:nth-child(4n+2) { background: #f0fbff; border-color: #d3edf9; }
.avatar-option:nth-child(4n+3) { background: #fff8e6; border-color: #ffe8b8; }
.avatar-option:nth-child(4n) { background: #f1fbf6; border-color: #cdeee2; }
.avatar-option .avatar-img { border-radius: 12px; }
.avatar-option:hover {
  background: #fff9fc;
  border-color: #f3b9d0;
  transform: translateY(-2px);
  box-shadow: 0 3px 0 #fbe0eb;
}
.avatar-option.selected {
  background: #fff0f5;
  border-color: #ff8fb3;
  box-shadow: 0 0 0 3px rgba(255, 143, 179, .24), 0 3px 0 #ffc6d9;
  transform: scale(1.04);
}

.privacy-btn {
  padding: 11px 12px;
  background: #fff9fb;
  border: 1.5px solid #f2dbe5;
  border-radius: 16px;
  box-shadow: 0 2px 0 #f9e8ef;
}
.privacy-btn:hover { background: #fff4f8; border-color: #f0bfd2; }
.privacy-text b { font-family: var(--font-display); font-size: 14px; font-weight: 500; color: #5a3a4e; }
.privacy-text small { font-size: 11.5px; font-weight: 600; color: var(--muted); }
.privacy-btn::after {
  content: "♡";
  width: auto;
  height: auto;
  border: none;
  border-radius: 0;
  background: none;
  box-shadow: none;
  font-family: "Segoe UI Symbol", "Apple Symbols", sans-serif;
  font-size: 19px;
  font-weight: 400;
  line-height: 1;
  color: #d8b7c7;
  margin-left: auto;
  flex: none;
}
.privacy-btn.active { background: #ffeaf2; border-color: #ffb3cc; box-shadow: 0 2px 0 #ffd2e2; }
.privacy-btn.active .privacy-text small { color: #a05674; }
.privacy-btn.active::after { content: "♥"; background: none; border: none; box-shadow: none; color: #f06f98; }
#privacy-public.active { background: #e9f9f4; border-color: #a9e2d2; box-shadow: 0 2px 0 #c9efe5; }
#privacy-public.active .privacy-text small { color: #478872; }
#privacy-public.active::after { content: "♥"; background: none; border: none; box-shadow: none; color: #4fb99e; }

.steps { margin-top: 18px; padding-top: 15px; border-top: 1.5px dashed #f3d7e3; gap: 11px; }
.step { gap: 11px; }
.step-num {
  width: 24px;
  height: 24px;
  font-family: var(--font-display);
  font-size: 12px;
  font-weight: 600;
  color: #a14e6d;
  background: #ffe7f0;
  border: 1.5px solid #ffc6da;
  box-shadow: 0 2px 0 #ffd7e5;
}
.step:nth-child(2) .step-num { background: #fff3cf; border-color: #ffe09b; color: #9a7426; box-shadow: 0 2px 0 #ffe8bb; }
.step:nth-child(3) .step-num { background: #e7f9f3; border-color: #b6e7d8; color: #3b8a75; box-shadow: 0 2px 0 #cff0e6; }
.step b { font-family: var(--font-display); font-size: 13.5px; font-weight: 500; color: #5a3a4e; }
.step div span { font-size: 12px; font-weight: 600; color: var(--muted); line-height: 1.45; }
.footer { border-top: 1.5px dashed #f0d5e1; color: #9d7c8e; font-weight: 600; }
.footer b { font-family: var(--font-display); font-weight: 500; color: #9d7c8e; }

.avatar { background: #fff; border: 1.5px solid #f3d5e2; }
.you-tag {
  font-family: var(--font-display);
  font-size: 9px;
  font-weight: 500;
  letter-spacing: .06em;
  color: #8a5c7e;
  background: #f1eaff;
  border: 1.5px solid #ddceff;
  border-radius: 999px;
  padding: 2px 6px;
}
.privacy-pill {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 10.5px;
  letter-spacing: .06em;
  padding: 7px 11px;
  background: #ffe8f1;
  border: 1.5px solid #ffc4d9;
  color: #a34d6d;
}
.privacy-pill::before { background: var(--pink); }
.privacy-pill.is-public { background: #e7f9f3; border-color: #b3e6d6; color: #317c67; }
.privacy-pill.is-public::before { background: #56bea4; }
.room-pill {
  background: #fffdfb;
  border: 1.5px solid #ffd1e1;
  border-radius: 26px;
  box-shadow: 0 4px 0 #ffe3ed, 0 20px 30px -26px rgba(163, 99, 126, .4);
  padding: 12px 18px;
  gap: 13px;
}
.room-label { font-weight: 800; letter-spacing: .1em; color: #b1708a; }
.room-code {
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 600;
  letter-spacing: 6px;
  color: #dd5f8a;
}
.count-pill {
  font-family: var(--font-display);
  font-size: 11.5px;
  font-weight: 500;
  background: #fff1f7;
  border: 1.5px solid #ffd3e3;
  color: #a45a77;
  padding: 3px 10px;
}
.lobby-players { gap: 8px; }
.lobby-player {
  background: #fff8fb;
  border: 1.5px solid #f8e2ea;
  border-radius: 16px;
  padding: 8px 11px;
  font-weight: 700;
  color: #5a3a4e;
}
.lobby-player.is-host { background: #fff1f7; border-color: #ffcfe0; }
.lp-name { font-weight: 700; }
.lobby-empty { font-weight: 600; color: var(--muted); }
.host-badge {
  font-family: var(--font-display);
  font-size: 9.5px;
  font-weight: 500;
  letter-spacing: .06em;
  background: #ffe2ed;
  border: 1.5px solid #ffc3d9;
  color: #a24c6c;
  border-radius: 999px;
  padding: 3px 8px;
}
.setting-row { border-bottom: 1.5px dashed #f6dfe8; padding: 13px 0; }
.setting-name { font-family: var(--font-display); font-size: 14px; font-weight: 500; color: #563a4d; }
.setting-desc { font-weight: 600; color: var(--muted); }
.stepper { gap: 7px; }
.stepper-btn {
  width: 32px;
  height: 32px;
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 500;
  background: #fff7fa;
  border: 1.5px solid #f1cadb;
  border-radius: 50%;
  color: #be5f83;
  box-shadow: 0 2px 0 #f8dce7;
}
.stepper-btn:hover:not(:disabled) { background: #ffeef5; border-color: #f3aeca; transform: translateY(-1px); }
.stepper-btn:active:not(:disabled) { transform: translateY(1px); box-shadow: 0 1px 0 #f8dce7; }
.stepper-val {
  min-width: 54px;
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 500;
  background: #f7f2ff;
  border: 1.5px solid #e2d6ff;
  border-radius: 12px;
  color: #654f90;
  padding: 7px 8px;
}
.lobby-cta { border-top: 1.5px dashed #f5dde7; }

.game-top {
  background: rgba(255, 252, 250, .92);
  border-bottom: 1.5px dashed #f0d4e1;
  backdrop-filter: blur(8px);
}
.brand-mini .brand-goose { width: 36px; height: 36px; border-radius: 13px; padding: 5px; }
.round-pill {
  font-family: var(--font-display);
  font-size: 12.5px;
  font-weight: 500;
  background: #f4efff;
  border: 1.5px solid #e0d3ff;
  border-radius: 999px;
  padding: 7px 12px;
  color: #75609d;
}
.round-pill b { font-family: var(--font-display); font-weight: 600; color: #594575; }
.word-display { font-family: var(--font-display); font-weight: 600; letter-spacing: .08em; color: #5a3a4e; }
.word-display.is-drawer { color: #e05884; }
.word-sub { font-weight: 600; color: var(--muted); }
.timer-ring .ring-bg { stroke: #f9e4ed; }
.ring-fg { stroke: var(--pink); }
.timer-ring.low .ring-fg { stroke: var(--red); }
.timer-text { font-family: var(--font-display); font-weight: 600; font-size: 13px; color: #5a3a4e; }
.icon-btn {
  width: 40px;
  height: 40px;
  background: #fff7fa;
  border: 1.5px solid #f0cfdd;
  border-radius: 50%;
  color: #9a5e7b;
  box-shadow: 0 2px 0 #f9e1eb;
}
.icon-btn:hover { background: #feeff5; border-color: #f2aac6; }
.icon-btn.muted { background: #f4eefc; color: #8c76b3; border-color: #e1d3fa; }
.players-panel, .chat-panel { padding: 16px; border-radius: 24px; }
.players-panel .card-title, .chat-panel .card-title {
  font-family: var(--font-display);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: .08em;
  color: #a76e88;
}
.game-players { gap: 6px; }
.gp { border-radius: 14px; padding: 7px 6px; gap: 6px; }
.gp.is-you { border-color: #f2d2e0; background: #fff5f9; }
.gp.is-drawer { background: #fff2f7; border-color: #ffbfd5; }
.gp.is-guessed { background: #e9f9f3; border-color: #bce8d9; }
.gp-rank { font-family: var(--font-display); font-weight: 500; color: #b89cab; width: 10px; }
.gp-name { font-weight: 700; color: #5a3a4e; }
.gp-name .you-tag { margin-left: 2px; padding: 1px 5px; font-size: 8.5px; }
.gp-score { font-family: var(--font-display); font-weight: 600; color: #5a3a4e; }
.gp-draw { width: 8px; height: 8px; background: var(--pink); }
.gp-ok { color: #2f8a72; }
.board-col { gap: 12px; }
.canvas-wrap {
  background: #fffafc;
  border: 1.5px solid #ffd7e5;
  border-radius: 26px;
  box-shadow: 0 4px 0 #ffe6ef, 0 18px 34px -28px rgba(155, 97, 124, .38);
}
#draw-canvas { background: #fffefd; border: 1.5px dashed #f5d8e4; border-radius: 18px; }
.turn-banner { background: rgba(255, 247, 251, .88); border-radius: 18px; }
.turn-banner-card {
  border: 1.5px solid #ffd4e4;
  border-radius: 20px;
  box-shadow: 0 4px 0 #ffe4ee, 0 16px 32px -18px rgba(144, 83, 112, .35);
  padding: 16px 24px;
}
#turn-banner-text { font-family: var(--font-display); font-weight: 500; font-size: 20px; color: #5a3a4e; }
#turn-banner-text b { font-family: var(--font-display); font-weight: 600; color: #e05884; }
.turn-banner-sub { font-weight: 600; }
.toolbar {
  background: #fffdfb;
  border-color: #f4dce7;
  border-radius: 22px;
  padding: 11px 13px;
  box-shadow: 0 3px 0 #fbe7ef, 0 14px 26px -26px rgba(150, 96, 124, .35);
}
.tool-label { font-family: var(--font-display); font-size: 10px; font-weight: 500; letter-spacing: .06em; color: #ad7790; }
.swatch { width: 21px; height: 21px; border: 2px solid #fff; box-shadow: 0 0 0 1px #ecd5e1; }
.swatch:hover { transform: scale(1.14); }
.swatch.selected { outline: 2.5px solid var(--pink); outline-offset: 1px; transform: scale(1.08); box-shadow: 0 0 0 1px #fff; }
.size-btn {
  width: 34px;
  height: 34px;
  background: #fff7fa;
  border: 1.5px solid #f0cfdd;
  border-radius: 12px;
}
.size-btn:hover { background: #fff0f6; border-color: #f2b6ce; }
.size-btn.selected { background: #ffeaf2; border-color: #ff9ebd; box-shadow: 0 2px 0 #ffd0df; }
.size-dot { background: #6a4559; }
.tool-btn {
  font-family: var(--font-display);
  font-size: 12.5px;
  font-weight: 500;
  padding: 8px 12px;
  background: #fff8fb;
  border: 1.5px solid #eecbda;
  border-radius: 999px;
  color: #7a5166;
  box-shadow: 0 2px 0 #f9e2ec;
}
.tool-btn:hover { background: #fff0f6; border-color: #f0aac5; }
.tool-btn:active { transform: translateY(1px); box-shadow: 0 1px 0 #f9e2ec; }
.tool-btn.active { background: var(--pink); border-color: var(--pink-deep); color: #fff; }
.chat-panel { gap: 9px; }
.chat-log {
  padding: 9px;
  gap: 6px;
  background: #fff8fb;
  border: 1.5px solid #f8e1ea;
  border-radius: 18px;
  scrollbar-color: #f3bfd3 transparent;
  scrollbar-width: thin;
}
.chat-sys { font-size: 11px; font-weight: 600; color: #b08fa0; }
.chat-guess { gap: 7px; padding: 2px; font-weight: 600; color: #6a475b; }
.chat-correct {
  background: #eaf9f3;
  border: 1.5px solid #bfe8d8;
  border-radius: 12px;
  padding: 7px 9px;
  color: #2f6b59;
}
.chat-avatar { border-color: #f2d2e0; background: #fff; }
.chat-pts { font-family: var(--font-display); font-weight: 600; color: #2f8a72; }
.guess-note {
  background: #f4efff;
  border: 1.5px dashed #dfd3fb;
  border-radius: 14px;
  color: #7b669e;
  font-weight: 600;
  padding: 9px 11px;
}
.guess-input {
  height: 40px;
  border: 1.5px solid #f0d0dd;
  border-radius: 14px;
  background: #fffefe;
  font-weight: 600;
  padding: 8px 12px;
}
.guess-input:focus { border-color: var(--pink); box-shadow: 0 0 0 3px rgba(255, 143, 179, .2); }
.guess-input::placeholder { color: #c2a6b4; font-weight: 600; }
.guess-form .btn { border-radius: 14px; padding: 8px 13px; font-size: 12.5px; }

.overlay { background: rgba(82, 51, 69, .38); backdrop-filter: blur(4px); }
.modal {
  background: #fffdfc;
  border: 1.5px solid #ffd8e6;
  border-radius: 30px;
  box-shadow: 0 6px 0 #f9e2ec, 0 30px 70px -28px rgba(92, 48, 74, .5);
  padding: 26px;
  scrollbar-color: #f3bfd3 transparent;
  scrollbar-width: thin;
}
.modal-title {
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 600;
  letter-spacing: 0;
  color: #55364a;
}
.word-modal .muted { font-weight: 600; font-size: 13px; color: var(--muted); }
.word-choices { gap: 12px; margin: 20px 0 14px; }
.word-choice {
  gap: 7px;
  padding: 18px 10px;
  border-width: 2px;
  border-radius: 22px;
  box-shadow: 0 4px 0 rgba(0, 0, 0, .04);
  transition: transform .13s ease, box-shadow .13s ease, background-color .13s ease, border-color .13s ease;
}
.word-choice.diff-1 { background: #ecfaf4; border-color: #b9e8d8; box-shadow: 0 4px 0 #d8f2ea; }
.word-choice.diff-2 { background: #fff7df; border-color: #ffe2a3; box-shadow: 0 4px 0 #fff0c9; }
.word-choice.diff-3 { background: #fff0f5; border-color: #ffc5da; box-shadow: 0 4px 0 #ffe0eb; }
.word-choice:hover:not(:disabled) { background: #fffdfd; border-color: #ff92b6; transform: translateY(-3px) rotate(-.6deg); box-shadow: 0 7px 0 #ffe0eb; }
.word-choice.diff-1:hover:not(:disabled) { background: #f3fdf9; border-color: #6fcfb6; box-shadow: 0 7px 0 #d1f0e7; }
.word-choice.diff-2:hover:not(:disabled) { background: #fffdf4; border-color: #f0c567; box-shadow: 0 7px 0 #ffebbb; }
.word-choice.diff-3:hover:not(:disabled) { background: #fffafc; border-color: #ff86ad; box-shadow: 0 7px 0 #ffdbe7; }
.word-choice:active:not(:disabled) { transform: translateY(1px); box-shadow: 0 2px 0 #ffe0eb; }
.word-choice.picked { outline: 3px solid var(--pink); outline-offset: 2px; transform: none; }
.wc-word { font-family: var(--font-display); font-size: 18px; font-weight: 600; color: #553a4c; line-height: 1.2; }
.wc-diff { font-family: var(--font-display); font-size: 10px; font-weight: 500; letter-spacing: .09em; color: #9d7e8f; }
.choose-count { font-weight: 700; color: #a37f91; }
.results-title { font-family: var(--font-display); font-size: 27px; font-weight: 600; color: #55364a; }
.results-podium { gap: 14px; margin: 8px 0 18px; }
.podium-medal { font-family: var(--font-display); font-size: 10.5px; font-weight: 500; color: #a98597; }
.podium-name { font-weight: 700; color: #5a3a4e; }
.podium-score {
  font-family: var(--font-display);
  font-size: 12px;
  font-weight: 500;
  background: #fff4f9;
  border: 1.5px solid #f6d4e3;
  border-radius: 999px;
  padding: 2px 9px;
  color: #a2617c;
}
.podium-block {
  font-family: var(--font-display);
  font-weight: 600;
  border-width: 1.5px;
  border-radius: 18px;
  margin-top: 7px;
}
.place-1 .podium-block { background: #ffe8a4; border-color: #f3cd70; color: #94691f; box-shadow: 0 4px 0 #f3d98c; }
.place-2 .podium-block { background: #e9e4ff; border-color: #d2c6ff; color: #6e5b9d; box-shadow: 0 4px 0 #ded6ff; }
.place-3 .podium-block { background: #ffe3d2; border-color: #ffc5a5; color: #9e6040; box-shadow: 0 4px 0 #ffd4bd; }
.result-row {
  background: #fff8fb;
  border: 1.5px solid #f7e1ea;
  border-radius: 14px;
  padding: 7px 11px;
  font-weight: 600;
}
.rr-rank { font-family: var(--font-display); font-weight: 500; color: #a98b9b; }
.rr-name { font-weight: 700; color: #5a3a4e; }
.rr-score { font-family: var(--font-display); font-weight: 600; color: #5a3a4e; }
.disconnect-modal { text-align: center; }
.disconnect-modal code { background: #fff1f7; border-color: #ffd0e0; border-radius: 7px; color: #a24c6c; }
.toast {
  font-family: var(--font-display);
  font-weight: 500;
  color: #5a233b;
  background: #ffb3ca;
  border: 1.5px solid #ffd3e1;
  border-radius: 999px;
  padding: 10px 18px;
  box-shadow: 0 4px 0 #ef8fac, 0 14px 28px -14px rgba(95, 41, 66, .4);
}

@media (max-width: 1200px) {
  .game-layout { grid-template-columns: 200px minmax(0, 1fr) 258px; gap: 12px; padding: 14px 16px 20px; }
  .game-top { padding: 10px 16px; }
  .chat-log { min-height: 220px; }
}
@media (max-width: 900px) {
  .home-grid, .lobby-grid { grid-template-columns: 1fr; }
  .game-layout { grid-template-columns: 1fr; gap: 12px; }
  .board-col { order: 1; }
  .players-panel { order: 2; }
  .chat-panel { order: 3; }
  .game-players { flex-direction: row; flex-wrap: wrap; }
  .gp { flex: 1 1 150px; }
  .chat-log { flex: none; height: 240px; min-height: 0; }
  .word-bar { order: 5; flex-basis: 100%; min-width: 0; }
  .tool-actions { margin-left: 0; }
  .footer { justify-content: center; text-align: center; }
  .home-inner, .lobby-inner { padding-left: 16px; padding-right: 16px; }
  .lobby-inner { padding-bottom: 32px; }
}
@media (max-width: 560px) {
  .home-inner { padding: 16px 14px 14px; gap: 16px; }
  .lobby-inner { padding: 16px 14px 28px; }
  .home-topbar, .lobby-top { padding-bottom: 12px; }
  .card, .home-card { padding: 18px; border-radius: 24px; }
  .home-card::after { top: 22px; right: 22px; }
  .brand-goose { width: 38px; height: 38px; border-radius: 14px; padding: 6px; }
  .brand-text h1 { font-size: 21px; }
  .brand-text p { font-size: 11px; }
  .topbar-note { display: none; }
  .avatar-grid { grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; }
  .avatar-option { border-radius: 13px; padding: 3px; }
  .avatar-option .avatar-img { border-radius: 10px; }
  .join-row { gap: 6px; }
  .code-input { font-size: 18px; letter-spacing: 4px; padding-left: 10px; }
  .join-row .btn { min-width: 78px; padding: 9px 12px; }
  .privacy-btn { padding: 10px; border-radius: 15px; }
  .privacy-btn::after { font-size: 18px; }
  .room-pill { width: 100%; padding: 11px 12px; gap: 8px; justify-content: center; border-radius: 22px; }
  .room-code { font-size: 24px; letter-spacing: 4px; }
  .game-top { padding: 10px 12px; gap: 8px; }
  .game-layout { padding: 12px 12px 20px; gap: 10px; }
  .players-panel, .chat-panel { padding: 14px; border-radius: 22px; }
  .gp { flex-basis: 100%; padding: 9px 10px; gap: 8px; }
  .gp-name .you-tag { padding: 2px 6px; font-size: 9px; }
  .word-display { font-size: clamp(20px, 6vw, 28px); }
  .toolbar { padding: 10px; border-radius: 20px; }
  .modal { padding: 22px 16px; border-radius: 24px; }
  .modal-title { font-size: 21px; }
  .results-title { font-size: 24px; }
  .word-choices { gap: 8px; }
  .word-choice { padding: 14px 6px; border-radius: 18px; }
  .wc-word { font-size: 14px; }
  .results-podium { gap: 8px; }
  .podium-spot { max-width: 120px; }
}
`;

  function applyTheme(css) {
    const link = document.querySelector('link[rel="stylesheet"]');
    try {
      const parser = document.createElement('style');
      parser.textContent = css;
      document.head.appendChild(parser);
      const sheet = link && link.sheet;
      if (sheet) {
        const rules = Array.from(parser.sheet.cssRules, (rule) => rule.cssText);
        parser.remove();
        while (sheet.cssRules.length) sheet.deleteRule(0);
        for (const rule of rules) sheet.insertRule(rule, sheet.cssRules.length);
        link.disabled = false;
        return;
      }
      parser.remove();
    } catch {}
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    if (link) link.disabled = true;
  }

  const fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@500;600;700;800&display=swap';
  document.head.appendChild(fontLink);

  applyTheme(THEME_CSS);

  const $ = (id) => document.getElementById(id);

  const AVATARS = Array.from({ length: 25 }, (_, i) => 'goose_' + String(i + 1).padStart(2, '0'))
    .filter((id) => id !== 'goose_14' && id !== 'goose_17');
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
      ? 'Anyone can join this room from the home page. Friends can also use the code.'
      : 'Only people with the 4-letter code can join.';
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
    AVATARS.forEach((avatar) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'avatar-option';
      btn.dataset.avatar = avatar;
      const number = Number(avatar.slice('goose_'.length));
      btn.title = 'Goose ' + number;
      btn.setAttribute('aria-label', 'Goose avatar ' + number);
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
      const lines = ['Honk!', 'Honk honk!', 'Hooonk!', 'Honk if you love doodling!', 'Beep honk!', 'Honk! Your turn to draw.'];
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
        toast('Invite link copied');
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
    $('mute-icon').innerHTML = muted
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor"/><path d="m17 9 5 6m0-6-5 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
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
      toast('Start the server first with: node server.js, then open http://localhost:3000');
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
    badge.textContent = isPublic ? 'public room' : 'private room';
    badge.className = 'privacy-pill ' + (isPublic ? 'is-public' : 'is-private');
    $('lobby-share-hint').textContent = isPublic
      ? 'Anyone can join this room from the home page or with the code above.'
      : 'Share the code with friends so they can join.';
    $('lobby-count').textContent = st.players.length + '/10';
    const list = st.players
      .map(
        (p) => `<div class="lobby-player ${p.isHost ? 'is-host' : ''}">
          <span class="avatar avatar-md" style="--c:${p.color}"><img class="avatar-img" src="${avatarSrc(p.avatar)}" alt="" draggable="false"></span>
          <span class="lp-name">${esc(p.name)}${p.id === st.youId ? ' <em class="you-tag">you</em>' : ''}</span>
          ${p.isHost ? '<span class="host-badge">Host</span>' : ''}
        </div>`
      )
      .join('');
    $('lobby-players').innerHTML =
      list + (st.players.length < 10 ? '<div class="lobby-empty">Waiting for more players...</div>' : '');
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
        display = 'Your turn';
        sub = 'Pick a word to draw';
        wd.classList.add('is-drawer');
      } else {
        display = (drawer ? drawer.name : 'Someone') + ' is picking a word';
        sub = 'Get ready to guess';
      }
    } else if (st.phase === 'drawing') {
      if (iAmDrawer) {
        display = st.wordDisplay;
        sub = 'You are drawing';
        wd.classList.add('is-drawer');
      } else {
        display = st.wordDisplay;
        sub = 'Guess what ' + (drawer ? drawer.name : 'they') + ' is drawing';
        wd.classList.add('is-mask');
      }
    } else if (st.phase === 'turnEnd') {
      display = 'Turn over';
      sub = '';
    } else if (st.phase === 'gameEnd') {
      display = 'Game over';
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
        : '-';
    ring.classList.toggle('low', st.phase === 'drawing' && left <= 10);
    ring.classList.toggle('idle', st.phase === 'gameEnd');

    const sorted = [...players].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
    $('game-players').innerHTML = sorted
      .map((p, i) => {
        const cls = ['gp'];
        if (activeTurn && p.id === st.drawerId) cls.push('is-drawer');
        if (p.guessed && (st.phase === 'drawing' || st.phase === 'turnEnd')) cls.push('is-guessed');
        if (p.id === you) cls.push('is-you');
        const drawIcon = activeTurn && p.id === st.drawerId ? '<span class="gp-draw" title="Drawing"></span>' : '';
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
        timeUp: "Time's up!",
        allGuessed: 'Everyone guessed it!',
        drawerLeft: 'The drawer left the game.'
      };
      $('turn-banner-sub').textContent =
        (reasons[st.turn.reason] || '') + (st.phase === 'turnEnd' ? ' Next turn loading...' : '');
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
        noteText = "You're drawing this turn.";
      } else if (me && me.guessed) {
        noteText = 'You guessed it! Waiting for the next turn.';
      } else {
        canGuess = true;
      }
    } else if (st.phase === 'choosing') {
      noteText = 'Waiting for a word to be picked...';
    } else if (st.phase === 'turnEnd') {
      noteText = 'Next turn coming up...';
    }
    form.classList.toggle('hidden', !canGuess);
    note.classList.toggle('hidden', canGuess);
    if (!canGuess) note.textContent = noteText || '';
    if (canGuess) {
      $('guess-input').placeholder = `Guess ${drawer ? drawer.name + "'s" : 'the'} word...`;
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
      $('choose-count').textContent = `Auto-picking in ${st.turn.timeLeft}s...`;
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
        const placeLabel = r.rank === 1 ? '1st' : r.rank === 2 ? '2nd' : '3rd';
        return `<div class="podium-spot place-${r.rank}">
          <div class="podium-medal">${placeLabel}</div>
          <div class="avatar avatar-lg" style="--c:${r.color}"><img class="avatar-img" src="${avatarSrc(r.avatar)}" alt="" draggable="false"></div>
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
    const colors = ['#ff8fb3', '#ffb3ca', '#b9a3f2', '#8ecdf3', '#79d6bd', '#ffdd8a', '#ff7fa8', '#c7b2ff'];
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

  function applyCopy() {
    const setText = (selector, text) => {
      const el = document.querySelector(selector);
      if (el) el.textContent = text;
    };
    setText('.home-topbar .brand-text p', 'draw and guess with friends');
    setText('.home-topbar .topbar-note', '2-10 players, no account needed');
    setText('.lobby-top .brand-text p', 'lobby');
    setText('#make-title', 'Create a room');
    setText('#join-title', 'Join a room');
    setText('.join-card .card-sub', 'Enter the 4-letter code from a friend.');
    setText('#btn-join-public', 'Join a public room');
    setText('.join-card > .field-hint', 'Placed in an open public room, or a new one if none are open.');
    setText('#privacy-private small', 'Code only');
    setText('#privacy-public small', 'Anyone can join');
    const stepCopy = [
      ['Make or join a room', 'Share the code with friends'],
      ['Take turns drawing', 'Everyone else guesses in chat'],
      ['Climb the podium', 'Faster guesses earn more points']
    ];
    document.querySelectorAll('.step').forEach((step, i) => {
      const copy = stepCopy[i];
      if (!copy) return;
      const title = step.querySelector('b');
      const desc = title && title.nextElementSibling;
      if (title) title.textContent = copy[0];
      if (desc) desc.textContent = copy[1];
    });
    const foot = document.querySelector('.home-foot');
    if (foot) {
      if (foot.firstElementChild) foot.firstElementChild.textContent = 'GooseDoodle';
      const links = foot.querySelector('.footer-links');
      if (links) links.textContent = 'v1.0';
    }
    setText('.word-modal .modal-title', 'Pick a word');
    setText('.word-modal > .muted', 'Choose a word for everyone else to guess.');
    setText('.results-title', 'Game over');
    setText('.disconnect-modal .modal-title', 'Connection lost');
    setText('.disconnect-modal > .muted', 'The connection dropped or the server stopped responding. Reload to get back in.');
    setText('#lobby-wait', 'Waiting for the host to start...');
    setText('#lobby-need', 'At least 2 players are needed to start.');
  }

  applyCopy();
  loadPrefs();
  buildAvatarGrid();
  buildToolbar();
  initEvents();
  updatePrivacyUI();
})();
