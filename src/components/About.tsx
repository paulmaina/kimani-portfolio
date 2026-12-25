import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import desk from '../assets/paul-desk.webp';
import deskLight from '../assets/paul-desk-light.webp';
import { about, isAi, path, skills } from '../content';
import { spotlight } from '../spotlight';
import Heading from './Heading';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const deskAlt = 'Paul working at his desk, with code and dashboards on the screens';

const session = [
  ['kubectl get pods', 'web  2/2  Running'],
  ['terraform plan', 'No changes. All up to date.'],
  ['argocd app sync web', 'Synced, Healthy'],
  ['claude "review the plan"', '1 risk found. Fix it first.'],
];

// A small terminal that types one command after another
const Typing = () => {
  const [n, setN] = useState(0);
  const [len, setLen] = useState(session[0][0].length);
  const [cmd, out] = session[n];
  const done = len >= cmd.length;
  useEffect(() => {
    if (reduced()) return;
    const t = setTimeout(() => {
      if (!done) return setLen(len + 1);
      setN((n + 1) % session.length);
      setLen(0);
    }, done ? 2600 : 70);
    return () => clearTimeout(t);
  }, [n, len, done]);
  return (
    <div className="glass bottom-[-22px] right-6 w-[15.5rem] px-4 py-3 font-mono text-[0.8125rem] leading-relaxed sm:bottom-1 sm:right-8 sm:w-[17rem]">
      <p className="truncate"><span className="text-[#a77bff]">$</span> {cmd.slice(0, len)}<span className="caret" /></p>
      <p className="truncate text-[#56d8b2]">{done ? out : '\u00a0'}</p>
    </div>
  );
};

const Desk = () => {
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reduced()) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--rx', String((e.clientX - r.left) / r.width - 0.5));
    e.currentTarget.style.setProperty('--ry', String((e.clientY - r.top) / r.height - 0.5));
  };
  const rest = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--rx', '0');
    e.currentTarget.style.setProperty('--ry', '0');
  };
  return (
    <div className="relative -mx-5 sm:mx-0 lg:-ml-8 lg:-mr-12" onPointerMove={tilt} onPointerLeave={rest}>
      <div className="halo" />
      <div className="desk">
        {/* Only the picture for the current theme is shown; the other is not downloaded until it is needed */}
        <img src={desk} className="night" width={1280} height={1024} loading="lazy" alt={deskAlt} />
        <img src={deskLight} className="day" width={1280} height={1024} loading="lazy" alt={deskAlt} />
        <div aria-hidden="true">
          <div className="glass left-6 top-[-24px] flex gap-4 px-4 py-2.5 text-[0.8125rem] font-medium sm:left-8 sm:top-1">
            {['Build', 'Test', 'Deploy'].map((s) => <span key={s} className="stage flex items-center gap-2"><i />{s}</span>)}
          </div>
          <Typing />
        </div>
      </div>
    </div>
  );
};

// The career path drawn like a git history: main runs through the jobs, side projects branch off
const Path = () => {
  const last = path.filter((p) => !p.branch).length - 1;
  const [on, setOn] = useState(last);
  const list = useRef<HTMLOListElement>(null);

  // Plays through once, the first time it comes into view
  useEffect(() => {
    const el = list.current;
    if (!el || reduced()) return;
    let timer = 0;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      setOn(0);
      let i = 0;
      timer = window.setInterval(() => { i += 1; setOn(i); if (i >= last) clearInterval(timer); }, 750);
      el.addEventListener('pointerenter', () => clearInterval(timer), { once: true });
    }, { threshold: 0.5 });
    seen.observe(el);
    return () => { seen.disconnect(); clearInterval(timer); };
  }, [last]);

  return (
    <ol ref={list} className="git">
      <svg viewBox="0 0 1000 88" preserveAspectRatio="none" aria-hidden="true">
        <path d="M6 56H1000" />
        <path d="M620 56C704 56 716 16 800 16H1000" />
      </svg>
      <svg className="lit" style={{ '--on': on } as CSSProperties} viewBox="0 0 1000 88" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="git-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="0"><stop stopColor="rgb(var(--blue))" /><stop offset=".6" stopColor="rgb(var(--violet))" /><stop offset="1" stopColor="rgb(var(--cyan))" /></linearGradient></defs>
        <path d="M6 56H620C704 56 716 16 800 16H1000" />
      </svg>
      {path.map((p, i) => (
        <li key={p.title} className={`hue${[1, 5, 2, 3, 4][i]} ${p.branch ? 'up' : ''}`} data-on={on === i} onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(i)} onClick={() => setOn(i)}>
          <span className="dot" />
          <p className="font-mono text-sm text-hue">{p.year}{p.branch ? <span className="text-muted"> branch</span> : i === last && <span className="text-muted"> now</span>}</p>
          <h4 className="h-item mt-1">{p.title}</h4>
          <p className="text-[0.9375rem] text-hue">{p.place}</p>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{p.note}</p>
        </li>
      ))}
    </ol>
  );
};

const About = () => (
  <section id="about" className="section overflow-x-clip">
    <div className="page">
      <Heading title="About Me" text={about.intro} />
      <div className="grid items-center gap-x-16 gap-y-20 lg:grid-cols-[1fr_1.12fr]">
        <div>
          <h3 className="h-part mb-7">My Story</h3>
          {about.story.map(({ title, icon: Icon, text, points }, i) => (
            <article key={title} className={`chapter hue${[1, 2, 3][i]}`}>
              <span><Icon className="h-[22px] w-[22px]" aria-hidden="true" /></span>
              <h4 className="h-item pt-2.5">{title}</h4>
              <p className="mt-2 text-[0.9688rem] text-muted">{text}</p>
              {points && (
                <dl className="mt-4 space-y-3 text-[0.9688rem]">
                  {points.map(([area, how], n) => (
                    <div key={area} className={`border-l-2 border-hue pl-4 hue${[1, 3, 4][n]}`}>
                      <dt className="font-medium text-hue">{area}</dt>
                      <dd className="text-muted">{how}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </article>
          ))}
        </div>
        <Desk />
      </div>

      <div className="mt-28 sm:mt-32"><h3 className="h-part mb-10 text-center lg:mb-6">The path so far</h3><Path /></div>

      <h3 className="h-part mb-10 mt-24 text-center">Skills & Technologies</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4" onPointerMove={spotlight}>
        {skills.map(({ category, icon: Icon, technologies }, i) => (
          <article key={category} className={`card p-6 hue${[4, 1, 3, 2, 5][i % 5]} ${i ? '' : 'sm:col-span-full'}`}>
            <h4 className="h-item flex items-center gap-3">
              <Icon className="h-6 w-6 shrink-0 text-hue" aria-hidden="true" /> {category}
            </h4>
            <ul className="mt-4 flex flex-wrap gap-1.5">{technologies.map((t) => <li key={t} className={`tag ${!i || isAi(t) ? 'tag-ai' : ''}`}>{t}</li>)}</ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default About;
