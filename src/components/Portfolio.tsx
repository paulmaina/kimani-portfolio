import { useEffect, useRef, useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { HiChevronDown, HiExternalLink } from 'react-icons/hi';
import { cases, projects, type Case, type Project } from '../content';

const useWide = () => {
  const query = '(min-width: 1024px)';
  const [wide, setWide] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const m = matchMedia(query);
    const on = () => setWide(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return wide;
};

// How a project flows, drawn as a circuit trace between its three main parts
const Flow = ({ flow }: { flow: Project['flow'] }) => (
  <div className="relative h-[104px] max-w-[420px]" aria-hidden="true">
    <svg viewBox="0 0 420 104" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
      <path className="trace" d="M28 76H100L148 28H262L310 76H392" />
      <path className="signal" d="M28 76H100L148 28H262L310 76H392" />
    </svg>
    {flow.map((Icon, i) => (
      <span key={i} className="absolute grid h-14 w-14 place-items-center rounded-lg border border-line bg-bg text-hue" style={{ left: ['0%', '50%', '100%'][i], top: i === 1 ? 0 : 48, transform: `translateX(${[0, -50, -100][i]}%)` }}>
        <Icon className="h-6 w-6" />
      </span>
    ))}
  </div>
);

const Details = ({ p }: { p: Project }) => (
  <>
    {p.inProgress && <p className="mb-2 font-medium text-hue">In progress</p>}
    <p className="max-w-[52ch] text-muted">{p.description}</p>
    <p className="mt-4 text-[0.9375rem]">{p.tags.join(', ')}</p>
    {(p.githubUrl || p.liveUrl) && (
      <div className="mt-3 flex gap-6 font-medium">
        {p.githubUrl && <a className="inline-flex min-h-[44px] items-center gap-2 hover:text-accent" href={p.githubUrl} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> Code<span className="sr-only"> for {p.title}</span></a>}
        {p.liveUrl && <a className="inline-flex min-h-[44px] items-center gap-2 hover:text-accent" href={p.liveUrl} target="_blank" rel="noreferrer"><HiExternalLink aria-hidden="true" /> Live site</a>}
      </div>
    )}
  </>
);

const Panels = () => {
  const [open, setOpen] = useState(0);
  const [touring, setTouring] = useState(true);
  const list = useRef<HTMLUListElement>(null);
  const pick = (i: number) => { setTouring(false); setOpen(i); };

  // Until someone picks a project, the panels show themselves one by one while on screen
  useEffect(() => {
    const el = list.current;
    if (!el || !touring || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0;
    const seen = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = window.setInterval(() => setOpen((n) => (n + 1) % projects.length), 4200);
    }, { threshold: 0.5 });
    seen.observe(el);
    return () => { clearInterval(timer); seen.disconnect(); };
  }, [touring]);
  // The open panel's text keeps its final width, so nothing re-wraps while the panel grows
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const fit = () => el.style.setProperty('--open-w', `${((el.clientWidth - 8 * (projects.length - 1)) * 8.5) / (projects.length - 1 + 8.5) - 2}px`);
    const o = new ResizeObserver(fit); o.observe(el); fit();
    return () => o.disconnect();
  }, []);
  return (
    <ul ref={list} className="panels">
      {projects.map((p, i) => {
        const Icon = p.flow[2];
        return (
          <li key={p.title} className={`panel hue${i % 5 + 1}`} data-open={open === i} onPointerEnter={(e) => e.pointerType === 'mouse' && pick(i)}>
            <button type="button" className="spine" aria-expanded={open === i} aria-controls={`project-${i}`} tabIndex={open === i ? -1 : 0} onClick={() => pick(i)} onFocus={() => pick(i)}>
              <b>{p.title.replace(' with Terraform & GitOps', '').replace(' & Technical Showcase', '').replace(' & Authentication Integration', '')}</b>
              <Icon className="h-6 w-6" aria-hidden="true" />
            </button>
            <div id={`project-${i}`} className="inside flex flex-col">
              <Flow flow={p.flow} />
              <div className="mt-auto">
                <h3 className="mb-3 max-w-[20ch] text-4xl font-medium leading-[1.08] tracking-[-0.035em]">{p.title}</h3>
                <Details p={p} />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

const Rows = <T,>({ items, title, under, side, body, name, hue }: { items: T[]; hue: (t: T, i: number) => string; title: (t: T) => string; under?: (t: T) => string; side?: (t: T) => string; body: (t: T) => React.ReactNode; name: string }) => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="border-t border-line">
      {items.map((t, i) => (
        <li key={title(t)} className={`border-b border-line ${hue(t, i)}`}>
          <button type="button" aria-expanded={open === i} aria-controls={`${name}-${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex min-h-[68px] w-full items-center gap-4 py-3 text-left text-lg font-medium leading-snug hover:text-accent">
            <span className="flex-1">{title(t)}{under && <span className="mt-0.5 block text-[0.9375rem] font-normal text-hue">{under(t)}</span>}</span>
            {side && <span className="hidden text-base font-normal text-muted sm:inline">{side(t)}</span>}
            <HiChevronDown className={`h-5 w-5 shrink-0 text-muted transition-transform ${open === i ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
          <div id={`${name}-${i}`} className="fold" data-open={open === i}><div><div className="pb-6">{body(t)}</div></div></div>
        </li>
      ))}
    </ul>
  );
};

const places = ['All', ...new Set(cases.map((c) => c.at))];
const placeHue = (p: string) => `hue${[1, 3, 2, 4, 5][places.indexOf(p)] ?? 1}`;

const Portfolio = () => {
  const wide = useWide();
  const [place, setPlace] = useState('All');
  return (
    <section id="portfolio" className="section">
      <div className="page">
        <div className="split mb-12 items-end">
          <h2 className="h2">Featured Projects</h2>
          <p className="max-w-[56ch] text-lg text-muted">A showcase of projects that demonstrate my passion and ability to streamline deployments, automate workflows, and design resilient cloud-native solutions.</p>
        </div>
        {wide ? <Panels /> : <Rows name="project" hue={(_, i) => `hue${i % 5 + 1}`} items={projects} title={(p) => p.title} body={(p) => <><div className="mb-5 pt-1"><Flow flow={p.flow} /></div><Details p={p} /></>} />}

        <div className="split mt-24 sm:mt-32">
          <div>
            <h3 className="text-3xl font-medium sm:text-4xl">Problems I’ve solved</h3>
            <p className="mt-4 text-muted">Real cases from my work, with customer details left out.</p>
            <div className="mt-7 flex flex-wrap gap-2 lg:flex-col lg:items-start" role="group" aria-label="Filter by where">
              {places.map((p) => (
                <button key={p} type="button" aria-pressed={place === p} onClick={() => setPlace(p)} className={`inline-flex min-h-[44px] items-center gap-2.5 rounded-lg px-3.5 font-medium transition-colors ${place === p ? 'bg-line/70 text-text' : 'text-muted hover:text-text'}`}>
                  {p} <span className={`text-sm tabular-nums text-hue ${placeHue(p)}`}>{p === 'All' ? cases.length : cases.filter((c) => c.at === p).length}</span>
                </button>
              ))}
            </div>
          </div>
          <Rows key={place} name="case" hue={(c) => placeHue(c.at)} items={place === 'All' ? cases : cases.filter((c) => c.at === place)} title={(c: Case) => c.seen} under={(c) => c.at} side={(c) => c.area} body={(c) => <p className="max-w-[60ch] text-muted">{c.code && <code className="mr-2 rounded border border-line bg-panel px-2 py-0.5 font-mono text-sm text-hue">{c.code}</code>}{c.cause}</p>} />
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
