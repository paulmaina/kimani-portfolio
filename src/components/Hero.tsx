import { useEffect, useState, type PointerEvent } from 'react';
import { HiLocationMarker } from 'react-icons/hi';
import photo from '../assets/paul.webp';
import { hero, heroChips, tools } from '../content';
import Network from './Network';
import Socials from './Socials';

const useTyped = (words: string[]) => {
  const [n, setN] = useState(0);
  const [len, setLen] = useState(words[0].length);
  const [back, setBack] = useState(false);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const word = words[n];
    const wait = !back && len === word.length ? 2600 : back ? 32 : 68;
    const t = setTimeout(() => {
      if (!back && len === word.length) setBack(true);
      else if (back && len === 0) { setBack(false); setN((n + 1) % words.length); }
      else setLen(len + (back ? -1 : 1));
    }, wait);
    return () => clearTimeout(t);
  }, [words, n, len, back]);
  return words[n].slice(0, len);
};

const time = () => new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Nairobi', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());

// The last part of each spreads the icons out a little on wide screens, where the photo has more room around it
const places = [
  'left-[-2%] top-[22%] min-[1360px]:left-[-15%]',
  'right-[-1%] top-[14%] min-[1360px]:right-[-9%]',
  'left-[-6%] top-[62%] min-[1360px]:left-[-20%]',
  'right-[-5%] top-[56%] min-[1360px]:right-[-15%]',
  'right-[-2%] top-[82%] min-[1360px]:right-[-10%]',
];

const Hero = () => {
  const role = useTyped(hero.roles);
  const [now, setNow] = useState(time);
  // Waits for the next full second each time, so the clock never skips one
  useEffect(() => {
    let t = 0;
    const tick = () => { setNow(time()); t = window.setTimeout(tick, 1000 - (Date.now() % 1000)); };
    tick();
    return () => clearTimeout(t);
  }, []);

  const drift = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    e.currentTarget.style.setProperty('--px', String(e.clientX / innerWidth - 0.5));
    e.currentTarget.style.setProperty('--py', String(e.clientY / innerHeight - 0.5));
  };

  return (
    <section id="hero" className="relative overflow-hidden" onPointerMove={drift}>
      <Network />
      <div className="page relative grid items-center gap-x-10 gap-y-12 pb-14 pt-28 lg:min-h-[min(48rem,88vh)] lg:grid-cols-[minmax(0,1fr)_25rem] lg:pt-24 min-[1360px]:grid-cols-[42rem_minmax(0,1fr)] min-[1360px]:gap-x-14">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 text-[0.9375rem] text-muted">
            <HiLocationMarker className="h-4 w-4 text-violet" aria-hidden="true" /> Nairobi, Kenya, <time className="tabular-nums text-text">{now}</time>
          </p>
          <h1 className="mt-4 text-[clamp(2.6rem,7vw,4.5rem)] font-semibold xl:text-[5.25rem] leading-[1.05] tracking-[-0.04em]">
            Hi, I’m <span className="name whitespace-nowrap">Paul Kimani</span>
          </h1>
          <p className="mt-3 min-h-[1.6em] font-mono text-lg sm:text-2xl">
            <span className="sr-only">{hero.roles.join(', ')}</span>
            <span aria-hidden="true">{role}<span className="caret" /></span>
          </p>
          <p className="mx-auto mt-6 max-w-xl text-lg font-medium [text-wrap:balance] lg:mx-0 lg:text-xl xl:max-w-2xl xl:text-2xl">{hero.tagline}</p>
          <p className="mx-auto mt-4 max-w-xl text-muted lg:mx-0 xl:max-w-2xl xl:text-lg">{hero.text}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a href="#contact" className="btn btn-main">Get In Touch</a>
            <a href="#portfolio" className="btn btn-line">View My Work</a>
          </div>
          <div className="mt-8 flex justify-center lg:justify-start"><Socials /></div>
        </div>
        <div className="relative mx-auto w-[72%] max-w-[23rem] lg:w-full lg:max-w-none min-[1360px]:w-[min(70%,max(21rem,calc((100vh-13.5rem)*.637)))]">
          <div className="halo" />
          <img src={photo} width={573} height={900} alt="Paul Kimani" className="photo relative h-auto w-full" />
          {heroChips.map(({ icon: Icon, name, color }, i) => (
            <span key={name} title={name} className={`chip ${places[i]}`} style={{ color, '--d': (i % 2 ? -1 : 1) * (22 + i * 9) } as React.CSSProperties}>
              <Icon aria-label={name} role="img" />
            </span>
          ))}
        </div>
      </div>
      <div className="strip relative border-y border-line py-5" aria-label="Tools I work with">
        <ul>
          {[...tools, ...tools].map(({ name, icon: Icon }, i) => (
            <li key={i} aria-hidden={i >= tools.length} className="flex items-center gap-2.5 whitespace-nowrap px-6 text-[0.9375rem] text-muted transition-colors hover:text-text">
              <Icon className={`h-5 w-5 text-hue hue${(i % tools.length) % 5 + 1}`} aria-hidden="true" /> {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Hero;
