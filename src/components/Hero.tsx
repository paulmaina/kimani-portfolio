import { useEffect, useState } from 'react';
import photo from '../assets/paul.webp';
import { hero, tools } from '../content';
import Circuit from './Circuit';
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

const time = () => new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Nairobi', hour: '2-digit', minute: '2-digit' }).format(new Date());

const Hero = () => {
  const role = useTyped(hero.roles);
  const [now, setNow] = useState(time);
  useEffect(() => { const t = setInterval(() => setNow(time()), 10000); return () => clearInterval(t); }, []);

  return (
    <section id="hero" className="relative overflow-hidden">
      <Circuit />
      <div className="page hero-grid relative pt-24 lg:pt-[68px]">
        <h1 className="hero-name"><span className="sweep">Paul</span> <span className="sweep">Kimani</span></h1>
        <div className="hero-photo"><div className="aurora" aria-hidden="true"><i /><i /><i /></div><img src={photo} width={573} height={900} alt="Paul Kimani" /></div>
        <div data-clear className="hero-left pb-8 pt-8 lg:pt-9">
          <p className="min-h-[1.7em] font-mono text-[1.0625rem]">
            <span className="sr-only">{hero.roles.join(', ')}</span>
            <span aria-hidden="true">{role}<span className="caret" /></span>
          </p>
          <p className="mt-2 text-muted">Nairobi, Kenya, <time className="tabular-nums">{now}</time></p>
          <div className="-ml-3 mt-4"><Socials /></div>
        </div>
        <div data-clear className="hero-right pb-14 lg:pt-9">
          <p className="text-2xl font-medium leading-snug tracking-[-0.02em]">{hero.tagline}</p>
          <p className="mt-4 text-muted">{hero.text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-main">Get In Touch</a>
            <a href="#portfolio" className="btn btn-line">View My Work</a>
          </div>
        </div>
      </div>
      <div className="relative border-t border-line bg-bg py-5" aria-label="Tools I work with"><div className="strip">
        <ul>
          {[...tools, ...tools].map(({ name, icon: Icon }, i) => (
            <li key={i} aria-hidden={i >= tools.length} className="flex items-center gap-2.5 whitespace-nowrap px-6 text-[0.9375rem] text-muted transition-colors hover:text-text">
              <Icon className={`h-5 w-5 text-hue hue${(i % tools.length) % 5 + 1}`} aria-hidden="true" /> {name}
            </li>
          ))}
        </ul>
      </div></div>
    </section>
  );
};

export default Hero;
