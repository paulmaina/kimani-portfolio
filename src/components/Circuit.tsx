import { useEffect, useRef } from 'react';

interface Trace { pts: [number, number][]; len: number; hue: number }
interface Pulse { trace: number; at: number; speed: number }

const CELL = 28;
const STEPS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];

// Circuit-board traces behind the hero. Signals run along them, and those near the pointer light up.
const Circuit = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext('2d');
    const host = canvas?.parentElement;
    if (!canvas || !g || !host) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const base = document.createElement('canvas');
    const mouse = { x: -9999, y: -9999 };
    let traces: Trace[] = [], pulses: Pulse[] = [];
    let w = 0, h = 0, ratio = 1, frame = 0, visible = true, line = '';
    let hues: string[] = [];

    const paintBase = () => {
      const css = getComputedStyle(document.documentElement);
      hues = [1, 2, 3, 4, 5].map((n) => css.getPropertyValue(`--h${n}`).trim().split(/\s+/).join(','));
      line = css.getPropertyValue('--line').trim().split(/\s+/).join(',');
      base.width = canvas.width; base.height = canvas.height;
      const b = base.getContext('2d');
      if (!b) return;
      b.setTransform(ratio, 0, 0, ratio, 0, 0);
      b.strokeStyle = `rgba(${line},.75)`; b.lineWidth = 1.5; b.lineJoin = 'round';
      for (const { pts } of traces) {
        b.beginPath(); pts.forEach(([x, y], i) => (i ? b.lineTo(x, y) : b.moveTo(x, y))); b.stroke();
        for (const [x, y] of [pts[0], pts[pts.length - 1]]) { b.beginPath(); b.arc(x, y, 3.5, 0, 7); b.fillStyle = `rgb(${css.getPropertyValue('--bg').trim().split(/\s+/).join(',')})`; b.fill(); b.stroke(); }
      }
    };

    const layout = () => {
      const r = host.getBoundingClientRect();
      ratio = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * ratio; canvas.height = h * ratio;
      const cols = Math.ceil(w / CELL), rows = Math.ceil(h / CELL);
      const used = new Set<number>();
      let seed = 7;
      const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; // same board every time
      // Keep the traces out from behind the text
      for (const el of host.querySelectorAll('[data-clear]')) {
        const range = document.createRange(); range.selectNodeContents(el);
        const c = range.getBoundingClientRect();
        for (let y = Math.floor((c.top - r.top) / CELL); y <= Math.ceil((c.bottom - r.top) / CELL); y++)
          for (let x = Math.floor((c.left - r.left) / CELL); x <= Math.ceil((c.right - r.left) / CELL); x++) used.add(y * 1000 + x);
      }
      traces = [];
      for (let t = 0; t < (cols * rows) / 9; t++) {
        let x = Math.floor(rnd() * cols), y = Math.floor(rnd() * rows), dir = Math.floor(rnd() * 4) * 2;
        const cells: [number, number][] = [];
        const max = 7 + rnd() * 18;
        while (cells.length < max && x >= 0 && y >= 0 && x <= cols && y <= rows && !used.has(y * 1000 + x)) {
          cells.push([x, y]);
          if (rnd() < 0.24) dir = (dir + (rnd() < 0.5 ? 1 : 7)) % 8;
          x += STEPS[dir][0]; y += STEPS[dir][1];
        }
        if (cells.length < 6) continue;
        cells.forEach(([cx, cy]) => used.add(cy * 1000 + cx));
        traces.push({ pts: cells.map(([cx, cy]) => [cx * CELL, cy * CELL]), len: cells.length - 1, hue: traces.length % 5 });
      }
      pulses = Array.from({ length: Math.min(22, Math.ceil(traces.length / 3)) }, (_, i) => ({ trace: (i * 7) % Math.max(1, traces.length), at: -i * 1.7, speed: 0.05 + (i % 4) * 0.012 }));
      paintBase(); draw();
    };

    const point = ({ pts, len }: Trace, at: number): [number, number] => {
      const k = Math.max(0, Math.min(len, at)), i = Math.min(len - 1, Math.floor(k)), f = k - i;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
    };

    const draw = () => {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, canvas.width, canvas.height);
      g.drawImage(base, 0, 0);
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      g.lineCap = 'round'; g.lineWidth = 1.5;
      if (mouse.x > -999) for (const { pts, hue } of traces) for (let i = 1; i < pts.length; i++) {
        const near = 1 - Math.hypot((pts[i][0] + pts[i - 1][0]) / 2 - mouse.x, (pts[i][1] + pts[i - 1][1]) / 2 - mouse.y) / 190;
        if (near <= 0) continue;
        g.strokeStyle = `rgba(${hues[hue]},${near})`;
        g.beginPath(); g.moveTo(...pts[i - 1]); g.lineTo(...pts[i]); g.stroke();
      }
      if (still) return;
      for (const p of pulses) {
        const t = traces[p.trace];
        if (!t || p.at < 0) continue;
        for (let s = 0; s < 8; s++) {
          if (p.at - s * 0.2 < 0 || p.at - s * 0.2 > t.len) continue;
          g.strokeStyle = `rgba(${hues[t.hue]},${0.95 * (1 - s / 8)})`; g.lineWidth = 2;
          g.beginPath(); g.moveTo(...point(t, p.at - s * 0.2)); g.lineTo(...point(t, p.at - (s + 1) * 0.2)); g.stroke();
        }
      }
    };

    const step = () => {
      for (const p of pulses) {
        p.at += p.speed;
        if (traces[p.trace] && p.at > traces[p.trace].len + 2) { p.at = -Math.random() * 4; p.trace = Math.floor(Math.random() * traces.length); }
      }
      draw();
      frame = visible ? requestAnimationFrame(step) : 0;
    };
    const move = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; if (still) draw(); };
    const leave = () => { mouse.x = mouse.y = -9999; if (still) draw(); };

    const sizes = new ResizeObserver(layout); sizes.observe(host);
    const colours = new MutationObserver(() => { paintBase(); draw(); }); colours.observe(document.documentElement, { attributes: true });
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !frame && !still) frame = requestAnimationFrame(step); }); seen.observe(host);
    host.addEventListener('pointermove', move); host.addEventListener('pointerleave', leave);
    return () => { visible = false; cancelAnimationFrame(frame); sizes.disconnect(); colours.disconnect(); seen.disconnect(); host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
};

export default Circuit;
