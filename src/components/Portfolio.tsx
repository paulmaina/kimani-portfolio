import { useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { HiChevronDown, HiExternalLink } from 'react-icons/hi';
import { cases, projects } from '../content';
import { spotlight } from '../spotlight';
import Heading from './Heading';

const places = ['All', ...new Set(cases.map((c) => c.at))];
const placeHue = (p: string) => `hue${[1, 3, 2, 4, 5][places.indexOf(p)] ?? 1}`;

const Portfolio = () => {
  const [open, setOpen] = useState<number | null>(0);
  const [place, setPlace] = useState('All');
  const shown = place === 'All' ? cases : cases.filter((c) => c.at === place);
  return (
    <section id="portfolio" className="section border-t border-line">
      <div className="page">
        <Heading title="Featured Projects" text="A showcase of projects that demonstrate my passion and ability to streamline deployments, automate workflows, and design resilient cloud-native solutions." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" onPointerMove={spotlight}>
          {projects.map((p, n) => {
            const [A, B, C] = p.flow;
            return (
              <article key={p.title} className={`card flex flex-col p-6 hue${[1, 2, 3, 4, 5, 2][n]}`}>
                <div className="mb-7 mt-1 flex items-center" aria-hidden="true">
                  {[A, B, C].map((Icon, i) => [
                    i > 0 && <span key={`l${i}`} className="flow-line" />,
                    <span key={i} className={`grid h-12 w-12 place-items-center rounded-2xl border border-line bg-bg text-hue`}><Icon className="h-[22px] w-[22px]" /></span>,
                  ])}
                </div>
                <h3 className="text-lg font-semibold leading-snug">{p.title}</h3>
                {p.inProgress && <p className="mt-2 flex items-center gap-2 text-sm font-medium text-hue"><span className="h-1.5 w-1.5 rounded-full bg-hue" />In progress</p>}
                <p className="mb-5 mt-2 text-[0.9375rem] text-muted">{p.description}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5">{p.tags.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
                {(p.githubUrl || p.liveUrl) && (
                  <div className="-mb-2 mt-4 flex gap-5 text-[0.9375rem] font-medium">
                    {p.githubUrl && <a className="inline-flex min-h-[44px] items-center gap-2 hover:text-blue" href={p.githubUrl} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> Code<span className="sr-only"> for {p.title}</span></a>}
                    {p.liveUrl && <a className="inline-flex min-h-[44px] items-center gap-2 hover:text-blue" href={p.liveUrl} target="_blank" rel="noreferrer"><HiExternalLink aria-hidden="true" /> Live site</a>}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-24 max-w-3xl xl:max-w-5xl">
          <h3 className="text-center text-2xl font-semibold sm:text-3xl">Problems I’ve solved</h3>
          <p className="mt-3 text-center text-muted">Real cases from my work, with customer details left out.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by where">
            {places.map((p) => (
              <button key={p} type="button" aria-pressed={place === p} onClick={() => { setPlace(p); setOpen(0); }} className={`min-h-[44px] rounded-full border px-4 text-[0.9375rem] font-medium transition-colors ${placeHue(p)} ${place === p ? 'border-hue bg-hue/10 text-text' : 'border-line text-muted hover:text-text'}`}>
                {p} <span className="ml-1 tabular-nums text-hue">{p === 'All' ? cases.length : cases.filter((c) => c.at === p).length}</span>
              </button>
            ))}
          </div>
          <ul className="mt-8 border-t border-line">
            {shown.map((c, i) => (
              <li key={c.seen} className={`border-b border-line ${placeHue(c.at)}`}>
                <button type="button" aria-expanded={open === i} aria-controls={`case-${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex min-h-[60px] w-full items-center gap-4 py-3 text-left font-medium hover:text-blue">
                  <span className="flex-1">{c.seen}<span className="block text-sm font-normal text-hue">{c.at}</span></span>
                  <span className="hidden text-[0.9375rem] font-normal text-muted sm:inline">{c.area}</span>
                  <HiChevronDown className={`h-5 w-5 shrink-0 text-muted transition-transform ${open === i ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                <div id={`case-${i}`} className="fold" data-open={open === i}>
                  <div><p className="max-w-3xl pb-5 text-muted sm:pr-28 xl:pr-0">{c.code && <code className="mr-2 rounded-md border border-line bg-panel px-2 py-0.5 font-mono text-sm text-text">{c.code}</code>}{c.cause}</p></div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
