// Transport World - Particle Effects Canvas (Confetti, Stars, Sparkles)

class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.raf = null;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    this.canvas.width = Math.max(1, w);
    this.canvas.height = Math.max(1, h);
  }

  burst(x, y, count = 42, colors = ['#facc15', '#22c55e', '#38bdf8', '#f472b6', '#fb923c', '#ffffff']) {
    const rect = this.canvas.getBoundingClientRect();
    const lx = x - rect.left;
    const ly = y - rect.top;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 3 + Math.random() * 8.5;
      const shapes = ['circle', 'rect', 'star'];
      this.particles.push({
        x: lx,
        y: ly,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        size: 6 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        alpha: 1,
        life: 0,
        maxLife: 48 + Math.random() * 34,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.28,
        gravity: 0.16,
      });
    }
    this.startLoop();
  }

  celebrationRain() {
    const w = this.canvas.width;
    const rect = this.canvas.getBoundingClientRect();
    for (let i = 0; i < 4; i++) {
      setTimeout(() => {
        this.burst(rect.left + w * (0.2 + Math.random() * 0.6), rect.top + this.canvas.height * (0.18 + Math.random() * 0.25), 34);
      }, i * 240);
    }
  }

  drawStar(ctx, size) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const outer = (Math.PI * 2 * i) / 5 - Math.PI / 2;
      const inner = outer + Math.PI / 5;
      ctx.lineTo(Math.cos(outer) * size, Math.sin(outer) * size);
      ctx.lineTo(Math.cos(inner) * (size * 0.45), Math.sin(inner) * (size * 0.45));
    }
    ctx.closePath();
    ctx.fill();
  }

  startLoop() {
    if (this.raf) return;
    const step = () => {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.rot += p.vrot;
        p.alpha = Math.max(0, 1 - p.life / p.maxLife);

        this.ctx.save();
        this.ctx.globalAlpha = p.alpha;
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate(p.rot);
        this.ctx.fillStyle = p.color;
        if (p.shape === 'circle') {
          this.ctx.beginPath();
          this.ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
          this.ctx.fill();
        } else if (p.shape === 'rect') {
          this.ctx.fillRect(-p.size * 0.5, -p.size * 0.35, p.size, p.size * 0.7);
        } else {
          this.drawStar(this.ctx, p.size * 0.65);
        }
        this.ctx.restore();

        if (p.life >= p.maxLife) this.particles.splice(i, 1);
      }

      if (this.particles.length > 0) {
        this.raf = requestAnimationFrame(step);
      } else {
        this.raf = null;
      }
    };
    this.raf = requestAnimationFrame(step);
  }
}

export { ParticleSystem };
