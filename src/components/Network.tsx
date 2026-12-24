import { useEffect, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';

interface Node { x: number; y: number; vx: number; vy: number; hue: number }

// A quiet network behind the hero: nodes drift, link up when close and reach for the pointer
const Network = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext('2d');
    const host = canvas?.parentElement;
    if (!canvas || !g || !host) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hues = theme === 'dark' ? ['96,148,255', '167,123,255', '72,204,236', '246,128,196'] : ['37,99,235', '124,58,237', '14,116,144', '190,36,122'];
    const strength = theme === 'dark' ? 0.26 : 0.18;
    const reach = 150;
    let nodes: Node[] = [];
    let w = 0, h = 0, frame = 0, visible = true;
    const mouse = { x: -9999, y: -9999 };

    const draw = () => {
      g.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < reach) { g.strokeStyle = `rgba(${hues[a.hue]},${(1 - d / reach) * strength})`; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }
        }
        const m = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (m < 210) { g.strokeStyle = `rgba(${hues[a.hue]},${(1 - m / 210) * 0.65})`; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(mouse.x, mouse.y); g.stroke(); }
        g.fillStyle = `rgba(${hues[a.hue]},${m < 210 ? 0.95 : strength * 1.7})`;
        g.beginPath(); g.arc(a.x, a.y, m < 210 ? 2.4 : 1.6, 0, 7); g.fill();
      }
    };
    const step = () => {
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < -20) n.x = w + 20; else if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20; else if (n.y > h + 20) n.y = -20;
      }
      draw();
      frame = visible ? requestAnimationFrame(step) : 0;
    };
    const size = () => {
      const r = host.getBoundingClientRect();
      const ratio = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * ratio; canvas.height = h * ratio;
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(80, Math.round((w * h) / 17000));
      nodes = Array.from({ length: count }, (_, i) => ({ hue: [0, 1, 0, 2, 1, 3][i % 6], x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.24, vy: (Math.random() - 0.5) * 0.24 }));
      draw();
    };
    const move = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const leave = () => { mouse.x = mouse.y = -9999; };

    const sizes = new ResizeObserver(size);
    sizes.observe(host);
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !frame && !still) frame = requestAnimationFrame(step);
    });
    seen.observe(host);
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(frame); visible = false; sizes.disconnect(); seen.disconnect(); host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave); };
  }, [theme]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full [mask-image:linear-gradient(#000_55%,transparent)]" />;
};

export default Network;
