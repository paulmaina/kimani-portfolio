import { useEffect, useRef, useState } from 'react';
import { HiChevronDown, HiDownload } from 'react-icons/hi';
import { certifications, education, experience, resumeUrl, stats } from '../content';

const Count = ({ to }: { to: number }) => {
  const [n, setN] = useState(to);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      const begin = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - begin) / 1100);
        setN(Math.round(to * (1 - (1 - k) ** 3)));
        if (k < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    seen.observe(el);
    return () => { seen.disconnect(); cancelAnimationFrame(frame); };
  }, [to]);
  return <span ref={ref} className="tabular-nums">{n}+</span>;
};

const Resume = () => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="resume" className="section">
      <div className="page">
        <div className="split mb-16 items-end">
          <h2 className="h2">Resume</h2>
          <div className="flex flex-wrap items-center justify-between gap-5">
            <p className="text-lg text-muted">Grab my resume - it’s like a cheat sheet for hiring me 🤝</p>
            <a href={resumeUrl} download="Paul_Kimani_Resume.pdf" className="btn btn-main"><HiDownload className="h-5 w-5" aria-hidden="true" /> Download Resume</a>
          </div>
        </div>

        <dl className="grid border-y border-line sm:grid-cols-3">
          {stats.map((s, i) => (
            <div key={s.label} className="flex items-baseline justify-between gap-4 border-line py-5 sm:block sm:border-l sm:py-8 sm:pl-8 sm:first:border-l-0 sm:first:pl-0 max-sm:border-b max-sm:last:border-b-0">
              <dt className="text-muted">{s.label}</dt>
              <dd className={`text-hue hue${[3, 2, 4][i]} text-5xl font-medium tracking-[-0.05em] sm:mt-1 sm:text-7xl`}><Count to={s.value} /></dd>
            </div>
          ))}
        </dl>

        <h3 className="mb-8 mt-20 text-3xl font-medium sm:text-4xl">Professional Experience</h3>
        <ol className="border-t border-line">
          {experience.map((job, i) => (
            <li key={job.title} className="split !gap-y-3 border-b border-line py-8">
              <div>
                <p className="text-muted">{job.period}</p>
                <p className={`mt-1 font-medium text-hue hue${[3, 2, 5][i]}`}>{job.company}</p>
              </div>
              <div>
                <h4 className="text-2xl font-medium leading-snug">{job.title}</h4>
                <p className="mt-2 max-w-[64ch] text-muted">{job.description}</p>
                <div id={`job-${i}`} className="fold" data-open={open === i}>
                  <div>
                    <ul className="max-w-[64ch] space-y-2 pt-4">
                      {job.points.map((t) => <li key={t} className="relative pl-6 text-muted before:absolute before:left-0 before:top-[.75em] before:h-px before:w-3 before:bg-accent">{t}</li>)}
                    </ul>
                  </div>
                </div>
                <button type="button" aria-expanded={open === i} aria-controls={`job-${i}`} onClick={() => setOpen(open === i ? null : i)} className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 font-medium hover:text-accent">
                  {open === i ? 'Show less' : 'Show more'}<span className="sr-only"> about {job.title}</span>
                  <HiChevronDown className={`h-4 w-4 transition-transform ${open === i ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ol>

        <div className="split mt-20">
          <div>
            <h3 className="text-3xl font-medium">Education</h3>
            <p className="mt-6 text-lg font-medium leading-snug">{education.degree}</p>
            <p className="mt-1 font-medium text-accent">{education.school}</p>
            <p className="text-muted">{education.period}</p>
            <p className="mt-3 text-muted">{education.description}</p>
          </div>
          <div>
            <h3 className="text-3xl font-medium">Certifications</h3>
            <ul className="mt-6 grid gap-x-10 border-t border-line sm:grid-cols-2">{certifications.map((c) => <li key={c} className="border-b border-line py-4 leading-snug">{c}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
