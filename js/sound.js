const Sound = (() => {
  let ctx = null;
  let muted = false;
  try {
    muted = localStorage.getItem('gd-muted') === '1';
  } catch {}

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        ctx = new AC();
      } catch {
        return null;
      }
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function unlock() {
    ensure();
  }

  function tone(freq, when, dur, opts = {}) {
    if (!ctx || muted) return;
    const { type = 'sine', gain = 0.06, slideTo = null } = opts;
    try {
      const t0 = ctx.currentTime + when;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    } catch {}
  }

  const effects = {
    pop() {
      tone(520, 0, 0.09, { type: 'triangle', gain: 0.05, slideTo: 760 });
    },
    turn() {
      tone(392, 0, 0.14, { type: 'triangle', gain: 0.07 });
      tone(523, 0.11, 0.18, { type: 'triangle', gain: 0.07 });
      tone(659, 0.23, 0.22, { type: 'sine', gain: 0.05 });
    },
    correct() {
      tone(660, 0, 0.1, { type: 'triangle', gain: 0.07 });
      tone(880, 0.09, 0.16, { type: 'triangle', gain: 0.07 });
    },
    tick() {
      tone(700, 0, 0.05, { type: 'square', gain: 0.025 });
    },
    end() {
      [523, 659, 784, 1047].forEach((f, i) => {
        tone(f, i * 0.13, 0.3, { type: 'triangle', gain: 0.07 });
      });
    }
  };

  function play(name) {
    if (muted) return;
    if (!ensure()) return;
    const fn = effects[name];
    if (fn) fn();
  }

  function toggle() {
    muted = !muted;
    try {
      localStorage.setItem('gd-muted', muted ? '1' : '0');
    } catch {}
    return muted;
  }

  return { play, toggle, unlock, isMuted: () => muted };
})();
