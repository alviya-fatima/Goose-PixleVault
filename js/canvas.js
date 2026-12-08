class CanvasBoard {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.W = canvas.width;
    this.H = canvas.height;
    this.color = '#1f2937';
    this.size = 10;
    this.erasing = false;
    this.enabled = false;
    this.segs = [];
    this.sidCounter = 0;
    this.currentSid = null;
    this.drawing = false;
    this.activePointer = null;
    this.last = null;
    this.startPoint = null;
    this.strokeEmitted = false;
    this.onSeg = null;
    this.onUndo = null;
    this.onClear = null;
    this._bind();
    this.paintBg();
  }

  _bind() {
    const c = this.canvas;
    c.addEventListener('pointerdown', (e) => this._down(e));
    c.addEventListener('pointermove', (e) => this._move(e));
    c.addEventListener('pointerup', (e) => this._up(e));
    c.addEventListener('pointercancel', (e) => this._up(e));
    c.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  setEnabled(on) {
    this.enabled = !!on;
    this.canvas.classList.toggle('is-disabled', !on);
    if (!this.enabled && this.drawing) this._finishStroke();
  }

  setColor(color) {
    this.color = color;
    this.erasing = false;
  }

  setEraser(on) {
    this.erasing = !!on;
  }

  setSize(n) {
    this.size = n;
  }

  _pt(e) {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return { x: 0, y: 0 };
    const x = ((e.clientX - rect.left) / rect.width) * this.W;
    const y = ((e.clientY - rect.top) / rect.height) * this.H;
    return {
      x: Math.max(0, Math.min(this.W, Math.round(x * 10) / 10)),
      y: Math.max(0, Math.min(this.H, Math.round(y * 10) / 10))
    };
  }

  _down(e) {
    if (!this.enabled) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    this.drawing = true;
    this.activePointer = e.pointerId;
    try {
      this.canvas.setPointerCapture(e.pointerId);
    } catch {}
    this.currentSid = 's' + Date.now().toString(36) + '-' + (this.sidCounter++).toString(36);
    this.strokeEmitted = false;
    const p = this._pt(e);
    this.last = p;
    this.startPoint = p;
  }

  _move(e) {
    if (!this.drawing || !this.enabled || e.pointerId !== this.activePointer) return;
    e.preventDefault();
    let events = [e];
    if (typeof e.getCoalescedEvents === 'function') {
      try {
        const coalesced = e.getCoalescedEvents();
        if (coalesced && coalesced.length) events = coalesced;
      } catch {}
    }
    for (const ev of events) {
      const p = this._pt(ev);
      if (!this.last) {
        this.last = p;
        continue;
      }
      const dx = p.x - this.last.x;
      const dy = p.y - this.last.y;
      if (dx * dx + dy * dy < 0.4) continue;
      const seg = {
        sid: this.currentSid,
        x1: this.last.x,
        y1: this.last.y,
        x2: p.x,
        y2: p.y,
        color: this.erasing ? 'erase' : this.color,
        size: this.size
      };
      this.segs.push(seg);
      this._drawSeg(seg);
      this.strokeEmitted = true;
      this.last = p;
      if (this.onSeg) this.onSeg(seg);
    }
  }

  _up(e) {
    if (!this.drawing) return;
    if (e && e.pointerId !== undefined && e.pointerId !== this.activePointer) return;
    if (e && e.preventDefault) e.preventDefault();
    this._finishStroke();
  }

  _finishStroke() {
    if (!this.drawing) return;
    if (!this.strokeEmitted && this.startPoint) {
      const p = this.startPoint;
      const seg = {
        sid: this.currentSid,
        x1: p.x,
        y1: p.y,
        x2: p.x,
        y2: p.y,
        color: this.erasing ? 'erase' : this.color,
        size: this.size
      };
      this.segs.push(seg);
      this._drawSeg(seg);
      if (this.onSeg) this.onSeg(seg);
    }
    try {
      if (this.activePointer !== null) this.canvas.releasePointerCapture(this.activePointer);
    } catch {}
    this.drawing = false;
    this.activePointer = null;
    this.currentSid = null;
    this.last = null;
    this.startPoint = null;
    this.strokeEmitted = false;
  }

  paintBg() {
    const ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, this.W, this.H);
    ctx.restore();
  }

  redraw() {
    this.paintBg();
    for (const seg of this.segs) this._drawSeg(seg);
  }

  _drawSeg(seg) {
    const ctx = this.ctx;
    const color = seg.color === 'erase' ? '#ffffff' : seg.color;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = seg.size;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    if (seg.x1 === seg.x2 && seg.y1 === seg.y2) {
      ctx.beginPath();
      ctx.arc(seg.x1, seg.y1, seg.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(seg.x1, seg.y1);
      ctx.lineTo(seg.x2, seg.y2);
      ctx.stroke();
    }
    ctx.restore();
  }

  applyRemoteSeg(seg) {
    this.segs.push(seg);
    this._drawSeg(seg);
  }

  applyRemoteUndo(sid) {
    this.segs = this.segs.filter((s) => s.sid !== sid);
    this.redraw();
  }

  applyRemoteClear() {
    this.clearLocal();
  }

  clearLocal() {
    this.segs = [];
    this.paintBg();
  }

  undo() {
    if (!this.enabled) return;
    let sid = null;
    for (let i = this.segs.length - 1; i >= 0; i--) {
      if (this.segs[i].sid !== this.currentSid) {
        sid = this.segs[i].sid;
        break;
      }
    }
    if (!sid) return;
    this.segs = this.segs.filter((s) => s.sid !== sid);
    this.redraw();
    if (this.onUndo) this.onUndo(sid);
  }

  clearAll() {
    if (!this.enabled) return;
    this.clearLocal();
    if (this.onClear) this.onClear();
  }
}
