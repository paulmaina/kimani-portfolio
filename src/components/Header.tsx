import { useEffect, useRef, useState } from 'react';
import { HiCode, HiMenu, HiX } from 'react-icons/hi';
import ThemeToggle from './ThemeToggle';
import { nav } from '../content';

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let queued = false;
    const read = () => {
      queued = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      setScrolled(scrollY > 12);
      const passed = nav.filter((n) => (document.getElementById(n.id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.4);
      setActive(scrollY >= max - 4 && max > 0 ? nav[nav.length - 1].id : passed[passed.length - 1]?.id ?? 'hero');
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(read); } };
    read();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${scrolled || open ? 'border-line bg-bg/85 backdrop-blur-xl' : 'border-transparent'}`}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <div ref={bar} className="grad absolute inset-x-0 bottom-[-1px] h-px origin-left" style={{ transform: 'scaleX(0)' }} />
      <nav className="page flex h-[68px] items-center justify-between" aria-label="Main">
        <a href="#hero" aria-label="Portfolio, back to the top" className="flex min-h-[44px] items-center gap-2 text-lg font-semibold tracking-tight">
          <HiCode className="h-6 w-6 text-blue" aria-hidden="true" /> Portfolio
        </a>
        <div className="flex items-center gap-2">
          <ul className="mr-2 hidden items-center lg:flex">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined} className={`relative flex min-h-[44px] items-center px-3.5 text-[0.9375rem] transition-colors ${active === n.id ? 'text-text' : 'text-muted hover:text-text'}`}>
                  {n.label}
                  <span className={`grad absolute inset-x-3.5 bottom-1.5 h-[2px] rounded-full transition-opacity ${active === n.id ? 'opacity-100' : 'opacity-0'}`} />
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <button type="button" className="icon-btn lg:hidden" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <HiX className="h-5 w-5" /> : <HiMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="menu" className="page pb-5 lg:hidden">
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={() => setOpen(false)} className={`flex min-h-[50px] items-center text-xl font-medium ${active === n.id ? '' : 'text-muted'}`}>{n.label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Header;
