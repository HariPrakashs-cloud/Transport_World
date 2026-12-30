// Transport World - Interactive Living World FX Canvas (v47)
// Drifting clouds, sweeping lighthouse beam, soaring birds, sparkling waves,
// warm sunlit motes, and interactive tap ripples/puffs anywhere on open background!

export class WorldFX {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.mode = 'splash';
    this.raf = null;
    this.t = 0;
    this.birds = [];
    this.sparkles = [];
    this.clouds = [];
    this.waves = [];
    this.tapFX = [];
    this.motes = [];
    this.resize();
    this.initEntities();
    window.addEventListener('resize', () => this.resize());
    this.start();
  }

  resize() {
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    this.canvas.width = Math.max(1, w);
    this.canvas.height = Math.max(1, h);
  }

  setMode(mode) {
    this.mode = mode;
  }

  initEntities() {
    const w = this.canvas.width || 1280;
    const h = this.canvas.height || 720;

    // Soft layered clouds drifting slowly across the upper sky
    this.clouds = Array.from({ length: 5 }, (_, i) => ({
      x: (i / 5) * w + Math.random() * 120,
      y: h * (0.06 + (i % 3) * 0.085),
      scale: 0.65 + Math.random() * 0.65,
      speed: 0.14 + Math.random() * 0.16,
      alpha: 0.22 + Math.random() * 0.16,
    }));

    // Flapping seagulls
    this.birds = Array.from({ length: 5 }, () => ({
      x: Math.random() * w,
      y: h * (0.08 + Math.random() * 0.2),
      speed: 0.45 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      size: 4.5 + Math.random() * 3.5,
    }));

    // Sparkling sunlit water glints (right harbour bay on splash, full ocean on water)
    this.sparkles = Array.from({ length: 28 }, () => ({
      rx: Math.random(),
      ry: Math.random(),
      phase: Math.random() * Math.PI * 2,
      size: 1.6 + Math.random() * 2.5,
    }));

    // Gentle sunlit floating motes
    this.motes = Array.from({ length: 14 }, () => ({
      rx: Math.random(),
      ry: Math.random(),
      vx: 0.08 + Math.random() * 0.12,
      vy: -0.05 - Math.random() * 0.08,
      phase: Math.random() * Math.PI * 2,
      r: 1.6 + Math.random() * 2.2,
    }));

    // Subtle moving horizontal wave streaks on right bay
    this.waves = Array.from({ length: 9 }, (_, i) => ({
      rx: Math.random(),
      ry: 0.56 + (i / 9) * 0.36,
      len: 28 + Math.random() * 44,
      speed: 0.2 + Math.random() * 0.25,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  /** Spawns joyful tap feedback (cloud puff in sky, ripple in sea, sun sparkle on road). */
  spawnTapFX(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const isSky = y < h * 0.44;
    const isWater = (this.mode === 'water' && y >= h * 0.42) || (this.mode === 'splash' && x > w * 0.52 && y > h * 0.46);

    if (isWater) {
      // Two expanding ocean ripple rings + splash droplets
      for (let i = 0; i < 2; i++) {
        this.tapFX.push({ kind: 'ripple', x, y, r: 6 + i * 6, maxR: 54 + i * 18, life: 0, maxLife: 48 + i * 10 });
      }
      for (let i = 0; i < 8; i++) {
        const ang = (Math.PI * 2 * i) / 8 + Math.random() * 0.3;
        this.tapFX.push({
          kind: 'dot', x, y,
          vx: Math.cos(ang) * (1.8 + Math.random() * 2.2),
          vy: Math.sin(ang) * (1.4 + Math.random() * 1.6) - 1.5,
          r: 3 + Math.random() * 2.5,
          color: i % 2 === 0 ? '#FFFFFF' : '#7CEEFF',
          life: 0, maxLife: 34,
        });
      }
    } else if (isSky) {
      // Soft cloud puff burst + golden star sparks
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6;
        this.tapFX.push({
          kind: 'puff', x: x + Math.cos(ang) * 8, y: y + Math.sin(ang) * 5,
          vx: Math.cos(ang) * 0.85, vy: Math.sin(ang) * 0.55 - 0.3,
          r: 9 + Math.random() * 7, life: 0, maxLife: 40,
        });
      }
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6 + 0.5;
        this.tapFX.push({
          kind: 'dot', x, y,
          vx: Math.cos(ang) * 2.4, vy: Math.sin(ang) * 2.0,
          r: 3.2, color: '#FFE066', life: 0, maxLife: 32,
        });
      }
    } else {
      // Cheerful golden road sparkles
      for (let i = 0; i < 10; i++) {
        const ang = (Math.PI * 2 * i) / 10;
        const spd = 1.6 + Math.random() * 2.2;
        this.tapFX.push({
          kind: 'dot', x, y,
          vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 0.9,
          r: 2.8 + Math.random() * 2.2,
          color: i % 2 === 0 ? '#FFD43B' : '#FFFFFF',
          life: 0, maxLife: 34,
        });
      }
    }
  }

  drawCloud(c) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.scale(c.scale, c.scale);
    ctx.globalAlpha = c.alpha;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.arc(26, -8, 32, 0, Math.PI * 2);
    ctx.arc(58, -2, 26, 0, Math.PI * 2);
    ctx.arc(30, 10, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawBird(b) {
    const ctx = this.ctx;
    const flap = Math.sin(this.t * 0.11 + b.phase) * b.size * 0.65;
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.strokeStyle = 'rgba(20, 48, 86, 0.42)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-b.size * 1.4, -flap);
    ctx.quadraticCurveTo(-b.size * 0.5, -b.size * 0.7, 0, 0);
    ctx.quadraticCurveTo(b.size * 0.5, -b.size * 0.7, b.size * 1.4, -flap);
    ctx.stroke();
    ctx.restore();
  }

  drawLighthouseBeam(w, h) {
    const ctx = this.ctx;
    // Matches the red-and-cream striped lighthouse lantern on the right cliff of the new splash_bg.jpg!
    const lx = w * 0.903;
    const ly = h * 0.312;
    const sweep = Math.sin(this.t * 0.018);
    const angle = sweep * 0.42;
    ctx.save();
    ctx.translate(lx, ly);
    const glow = 0.22 + 0.14 * Math.abs(Math.cos(this.t * 0.018));
    // Warm lantern core glow
    const cg = ctx.createRadialGradient(0, 0, 1, 0, 0, Math.max(26, w * 0.03));
    cg.addColorStop(0, `rgba(255, 246, 178, ${glow + 0.25})`);
    cg.addColorStop(0.5, `rgba(255, 232, 132, ${glow * 0.6})`);
    cg.addColorStop(1, 'rgba(255, 232, 132, 0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(26, w * 0.03), 0, Math.PI * 2);
    ctx.fill();

    // Sweeping soft light cone across the sunny harbour sky
    const beamLen = w * 0.28;
    const grad = ctx.createLinearGradient(0, 0, -beamLen, 0);
    grad.addColorStop(0, `rgba(255, 248, 190, ${glow})`);
    grad.addColorStop(1, 'rgba(255, 248, 190, 0)');
    ctx.rotate(angle);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-beamLen, -h * 0.055);
    ctx.lineTo(-beamLen, h * 0.055);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  start() {
    if (this.raf) return;
    const tick = () => {
      this.t++;
      const w = this.canvas.width;
      const h = this.canvas.height;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, w, h);

      // 1. Soft sunlit drifting clouds (splash & air & land)
      if (this.mode !== 'water') {
        for (const c of this.clouds) {
          c.x += c.speed;
          if (c.x - 100 > w) c.x = -120;
          this.drawCloud(c);
        }
      }

      // 2. Warm rotating lighthouse glow & beam on coastal Home/Menu scene!
      if (this.mode === 'splash') {
        this.drawLighthouseBeam(w, h);
      }

      // 3. Cheerful soaring birds
      if (this.mode !== 'water') {
        for (const b of this.birds) {
          b.x += b.speed;
          b.y += Math.sin(this.t * 0.025 + b.phase) * 0.22;
          if (b.x > w + 40) b.x = -40;
          this.drawBird(b);
        }
      }

      // 4. Shimmering wave streaks & sparkling water glints
      if (this.mode === 'water' || this.mode === 'splash') {
        const minX = this.mode === 'splash' ? w * 0.54 : 0;
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        for (const wv of this.waves) {
          const x = minX + ((wv.rx * w + this.t * wv.speed) % Math.max(100, w - minX));
          const y = wv.ry * h + Math.sin(this.t * 0.03 + wv.phase) * 3;
          ctx.globalAlpha = 0.22 + 0.22 * Math.sin(this.t * 0.04 + wv.phase);
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.quadraticCurveTo(x + wv.len * 0.5, y - 4, x + wv.len, y);
          ctx.stroke();
        }
        ctx.restore();

        for (const s of this.sparkles) {
          const sx = this.mode === 'splash' ? w * (0.56 + s.rx * 0.43) : s.rx * w;
          const sy = h * (0.5 + s.ry * 0.47);
          const glow = 0.14 + 0.65 * Math.abs(Math.sin(this.t * 0.045 + s.phase));
          ctx.save();
          ctx.globalAlpha = glow;
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 5. Gentle sunlit floating motes
      for (const m of this.motes) {
        const mx = ((m.rx * w + this.t * m.vx * 2) % w + w) % w;
        const my = ((m.ry * h + this.t * m.vy * 1.4) % h + h) % h;
        const a = 0.16 + 0.22 * Math.abs(Math.sin(this.t * 0.02 + m.phase));
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = '#FFF9D6';
        ctx.beginPath();
        ctx.arc(mx, my, m.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 6. Interactive tap ripples, cloud puffs & golden sparkles!
      for (let i = this.tapFX.length - 1; i >= 0; i--) {
        const fx = this.tapFX[i];
        fx.life++;
        const p = fx.life / fx.maxLife;
        if (p >= 1) {
          this.tapFX.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = 1 - p;
        if (fx.kind === 'ripple') {
          fx.r += (fx.maxR - fx.r) * 0.12;
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2.6 * (1 - p);
          ctx.beginPath();
          ctx.ellipse(fx.x, fx.y, fx.r, fx.r * 0.42, 0, 0, Math.PI * 2);
          ctx.stroke();
        } else if (fx.kind === 'puff') {
          fx.x += fx.vx;
          fx.y += fx.vy;
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(fx.x, fx.y, fx.r * (0.8 + p * 0.5), 0, Math.PI * 2);
          ctx.fill();
        } else {
          fx.x += fx.vx;
          fx.y += fx.vy;
          fx.vy += 0.08;
          ctx.fillStyle = fx.color;
          ctx.beginPath();
          ctx.arc(fx.x, fx.y, fx.r * (1 - p * 0.35), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }
}
