import { useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import ThemeToggle from './ThemeToggle';
import { nav } from '../content';

const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-field text-white" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <nav className="page flex min-h-[64px] items-center justify-between" aria-label="Main">
        <a href="#top" className="font-display text-xl font-extrabold">Paul Kimani</a>
        <div className="flex items-center gap-1">
          <ul className="hidden items-center lg:flex">
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="flex min-h-[44px] items-center rounded-md px-3.5 font-medium hover:bg-white/15">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-md hover:bg-white/15 lg:hidden"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <HiX className="h-6 w-6" /> : <HiMenu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="menu" className="page border-t border-white/25 pb-4 pt-2 lg:hidden">
          {nav.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} onClick={() => setOpen(false)} className="flex min-h-[48px] items-center text-lg font-medium">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Header;
