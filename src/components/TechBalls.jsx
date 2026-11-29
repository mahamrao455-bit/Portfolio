import { useEffect, useRef } from 'react';
import { NAMES, REDUCE } from '../data.js';

const COL = [['#f4ebff', '#b79cff', '#6a47c9'], ['#fff1e9', '#ffb597', '#d1704a'], ['#ffffff', '#eadff8', '#a692c6']];

// Balls fall, pile up and bounce away from your cursor
export default function TechBalls() {
  const cv = useRef();
  useEffect(() => {
    const c = cv.current, g = c.getContext('2d');
    let W, H, B = [], on = false, id, t;
    const m = { x: 0, y: 0, a: false };

    function init() {
      const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      c.width = W * d; c.height = H * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      const base = W < 760 ? 27 : 40;
      B = NAMES.map((n, i) => {
        const rad = base + (i % 3) * 4 + (n.length > 7 ? 6 : 0);
        return {
          n, r: rad, k: i % 3,
          fs: Math.min(rad * 0.42, (rad * 1.7) / (n.length * 0.6)),
          x: rad + Math.random() * (W - 2 * rad),
          y: REDUCE ? H * Math.random() : -Math.random() * H * 1.4 - rad,
          vx: 0, vy: 0,
        };
      });
      if (REDUCE) { for (let s = 0; s < 500; s++) step(); draw(); }
    }

    function step() {
      for (const b of B) {
        b.vy += 0.42; b.x += b.vx; b.y += b.vy; b.vx *= 0.996;
        if (b.x < b.r) { b.x = b.r; b.vx *= -0.5; } else if (b.x > W - b.r) { b.x = W - b.r; b.vx *= -0.5; }
        if (b.y > H - b.r) { b.y = H - b.r; b.vy *= -0.42; b.vx *= 0.97; }
        if (m.a) {
          const dx = b.x - m.x, dy = b.y - m.y, d = Math.hypot(dx, dy), Rr = b.r + 80;
          if (d < Rr && d > 0) { const f = ((Rr - d) / 80) * 1.8; b.vx += (dx / d) * f; b.vy += (dy / d) * f; }
        }
      }
      for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
        const a = B[i], b = B[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), min = a.r + b.r;
        if (d < min && d > 0) {
          const nx = dx / d, ny = dy / d, o = (min - d) / 2;
          a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o;
          const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (vn < 0) { const j2 = (-1.4 * vn) / 2; a.vx -= j2 * nx; a.vy -= j2 * ny; b.vx += j2 * nx; b.vy += j2 * ny; }
        }
      }
    }

    function draw() {
      g.clearRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      for (const b of B) {
        const col = COL[b.k], gr = g.createRadialGradient(b.x - b.r * 0.35, b.y - b.r * 0.4, b.r * 0.1, b.x, b.y, b.r);
        gr.addColorStop(0, col[0]); gr.addColorStop(0.55, col[1]); gr.addColorStop(1, col[2]);
        g.fillStyle = gr; g.beginPath(); g.arc(b.x, b.y, b.r, 0, 6.3); g.fill();
        g.fillStyle = '#2a1340'; g.font = `700 ${b.fs}px Manrope,system-ui,sans-serif`; g.fillText(b.n, b.x, b.y + 1);
      }
    }

    function loop() { if (!on) return; step(); step(); draw(); id = requestAnimationFrame(loop); }

    const mv = (e) => { const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; m.a = true; };
    const lv = () => { m.a = false; };
    const rs = () => { clearTimeout(t); t = setTimeout(init, 200); };
    c.addEventListener('pointermove', mv);
    c.addEventListener('pointerleave', lv);
    addEventListener('resize', rs);
    init();

    const io = new IntersectionObserver((e) => {
      const v = e[0].isIntersecting;
      if (v && !on) { on = true; loop(); } else if (!v) on = false;
    }, { threshold: 0.15 });
    if (!REDUCE) io.observe(c);

    return () => {
      on = false; cancelAnimationFrame(id); clearTimeout(t); io.disconnect();
      c.removeEventListener('pointermove', mv); c.removeEventListener('pointerleave', lv);
      removeEventListener('resize', rs);
    };
  }, []);

  return (
    <section className="tech" id="tech" aria-label="My tech stack">
      <h2>Techstack</h2>
      <canvas id="balls" ref={cv} role="img" aria-label="Floating balls labelled with the technologies I use" />
    </section>
  );
}
