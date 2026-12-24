import { useEffect, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';

// The colour each section lends to the strands
const sectionHue: Record<string, string> = { about: '--blue', portfolio: '--violet', playground: '--cyan', resume: '--blue', contact: '--pink' };

// Fibre strands down both page margins. They carry pulses of light, take the colour of the section
// on screen and bend away from the pointer. Only drawn where the margins are wide enough to hold them.
const Strands = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext('2d');
    if (!canvas || !g) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const css = getComputedStyle(document.documentElement);
    const hue = (name: string) => css.getPropertyValue(name).trim().split(/\s+/).map(Number);
    const strength = theme === 'dark' ? 0.42 : 0.34;
    const mouse = { x: -9999, y: -9999, on: 0, seen: false };
    let color = hue('--blue'), goal = color;
    let w = 0, h = 0, room = 0, count = 0, show = 0, frame = 0, last = 0, clock = 0, lastScroll = scrollY;
    let pulses: { side: number; strand: number; y: number; speed: number; size: number }[] = [];

    const xAt = (side: number, i: number, y: number) => {
      const sway = Math.min(room * 0.1, 20);
      const flow = y + (still ? 0 : lastScroll * 0.3);
      let x = 6 + sway + (i / Math.max(1, count - 1)) * (room - sway * 2 - 12);
      x += Math.sin(flow * 0.0046 + i * 0.5 + clock * 0.3 + side * 2) * sway * 0.62 + Math.sin(flow * 0.0019 - i * 0.34 + clock * 0.19) * sway * 0.38;
      if (side) x = w - x;
      const dx = x - mouse.x, dy = y - mouse.y;
      return x + (dx / Math.sqrt(dx * dx + 700)) * 34 * mouse.on * Math.exp(-(dx * dx + dy * dy) / 11000);
    };
    const paint = (a: number) => `rgba(${color.map(Math.round).join(',')},${a * show})`;

    const draw = () => {
      g.clearRect(0, 0, w, h);
      if (show < 0.01 || !count) return;
      for (const side of [0, 1]) {
        const glow = g.createLinearGradient(side ? w : 0, 0, side ? w - room : room, 0);
        glow.addColorStop(0, paint(strength * 0.24)); glow.addColorStop(1, paint(0));
        g.fillStyle = glow; g.fillRect(side ? w - room : 0, 0, room, h);
        g.lineWidth = 1;
        for (let i = 0; i < count; i++) {
          g.strokeStyle = paint(strength * (1 - (i / count) * 0.8));
          g.beginPath();
          for (let y = -10; y <= h + 14; y += 14) g.lineTo(xAt(side, i, y), y);
          g.stroke();
        }
      }
      if (still) return;
      g.lineWidth = 1.8; g.lineCap = 'round';
      for (const p of pulses) {
        const fade = 1 - (p.strand / count) * 0.55;
        for (let k = 0; k < 10; k++) {
          const a = p.y - p.size * (1 - k / 10), b = p.y - p.size * (1 - (k + 1) / 10);
          g.strokeStyle = paint(((k + 1) / 10) ** 2 * fade);
          g.beginPath(); g.moveTo(xAt(p.side, p.strand, a), a); g.lineTo(xAt(p.side, p.strand, b), b); g.stroke();
        }
        const x = xAt(p.side, p.strand, p.y);
        g.fillStyle = paint(0.2 * fade); g.beginPath(); g.arc(x, p.y, 6, 0, 7); g.fill();
        g.fillStyle = paint(fade); g.beginPath(); g.arc(x, p.y, 2.1, 0, 7); g.fill();
      }
    };

    // The hero has its own network, so the strands arrive as it scrolls away
    const read = () => {
      show = Math.min(1, Math.max(0, (scrollY - h * 0.25) / (h * 0.5)));
      let id = '';
      for (const s of Object.keys(sectionHue)) if ((document.getElementById(s)?.getBoundingClientRect().top ?? Infinity) < h * 0.5) id = s;
      goal = hue(sectionHue[id] ?? '--blue');
    };
    const step = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000); last = t; clock += dt;
      const moved = scrollY - lastScroll; lastScroll = scrollY;
      color = color.map((c, i) => c + (goal[i] - c) * Math.min(1, dt * 3));
      mouse.on += ((mouse.seen ? 1 : 0) - mouse.on) * Math.min(1, dt * 6);
      for (const p of pulses) {
        p.y += p.speed * dt + Math.max(0, moved) * 0.35;
        if (p.y - p.size > h) { p.y = -Math.random() * h * 0.6; p.strand = Math.floor(Math.random() * count); }
      }
      draw();
      frame = show > 0 && count ? requestAnimationFrame(step) : 0;
    };
    const wake = () => {
      read();
      if (still) { color = goal; draw(); }
      else if (!frame && show > 0 && count) { last = performance.now(); lastScroll = scrollY; frame = requestAnimationFrame(step); }
    };
    const size = () => {
      const page = document.querySelector<HTMLElement>('main .page');
      const ratio = Math.min(devicePixelRatio || 1, 2);
      w = document.documentElement.clientWidth; h = innerHeight;
      canvas.width = w * ratio; canvas.height = h * ratio;
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      room = page ? page.getBoundingClientRect().left + parseFloat(getComputedStyle(page).paddingLeft) - 28 : 0;
      count = room < 60 ? 0 : Math.min(11, Math.max(3, Math.round(room / 20)));
      pulses = Array.from({ length: count ? Math.min(10, count + 1) : 0 }, (_, i) => ({ side: i % 2, strand: Math.floor(Math.random() * count), y: Math.random() * h, speed: 70 + Math.random() * 90, size: 90 + Math.random() * 90 }));
      g.clearRect(0, 0, w, h);
      wake();
    };
    const move = (e: PointerEvent) => { if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY; mouse.seen = true; } };
    const leave = () => { mouse.seen = false; };

    size();
    const settled = requestAnimationFrame(wake); // the theme class lands just after this runs, so read the colours again
    addEventListener('resize', size);
    addEventListener('scroll', wake, { passive: true });
    if (!still) { addEventListener('pointermove', move, { passive: true }); document.documentElement.addEventListener('pointerleave', leave); }
    return () => {
      cancelAnimationFrame(frame); cancelAnimationFrame(settled);
      removeEventListener('resize', size); removeEventListener('scroll', wake); removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, [theme]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
};

export default Strands;
