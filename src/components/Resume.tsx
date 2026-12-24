import { useEffect, useRef, useState } from 'react';
import { HiAcademicCap, HiBriefcase, HiChevronDown, HiDownload } from 'react-icons/hi';
import { PiCertificateDuotone } from 'react-icons/pi';
import { certifications, education, experience, resumeUrl, stats } from '../content';
import { spotlight } from '../spotlight';
import Heading from './Heading';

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
    <section id="resume" className="section border-t border-line">
      <div className="page">
        <Heading title="Resume" text="Grab my resume - it’s like a cheat sheet for hiring me 🤝" />
        <div className="-mt-6 mb-16 text-center">
          <a href={resumeUrl} download="Paul_Kimani_Resume.pdf" className="btn btn-main"><HiDownload className="h-5 w-5" aria-hidden="true" /> Download Resume</a>
        </div>

        <div className="grid gap-x-14 gap-y-14 lg:grid-cols-[minmax(0,1fr)_21rem] xl:gap-x-20 2xl:grid-cols-[minmax(0,1fr)_25rem]">
          <div>
            <h3 className="flex items-center gap-3 text-2xl font-semibold"><HiBriefcase className="h-6 w-6 text-blue" aria-hidden="true" /> Professional Experience</h3>
            <ol className="mt-8 border-l border-line">
              {experience.map((job, i) => (
                <li key={job.title} className="relative pb-10 pl-7 last:pb-0">
                  <span className={`absolute -left-[6px] top-[9px] h-[11px] w-[11px] rounded-full ${i ? 'border-2 border-blue bg-bg' : 'grad'}`} />
                  <h4 className="text-xl font-semibold leading-snug">{job.title}</h4>
                  <p className="mt-1 flex flex-wrap gap-x-4"><span className={`font-medium text-hue hue${[3, 2, 5][i]}`}>{job.company}</span><span className="text-muted">{job.period}</span></p>
                  <p className="mt-2 max-w-3xl text-muted">{job.description}</p>
                  <div id={`job-${i}`} className="fold" data-open={open === i}>
                    <div>
                      <ul className="grid gap-x-10 gap-y-2 pt-3 2xl:grid-cols-2">
                        {job.points.map((t) => <li key={t} className="relative pl-5 text-muted before:absolute before:left-0 before:top-[.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-violet">{t}</li>)}
                      </ul>
                    </div>
                  </div>
                  <button type="button" aria-expanded={open === i} aria-controls={`job-${i}`} onClick={() => setOpen(open === i ? null : i)} className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-[0.9375rem] font-medium hover:text-blue">
                    {open === i ? 'Show less' : 'Show more'}<span className="sr-only"> about {job.title}</span>
                    <HiChevronDown className={`h-4 w-4 transition-transform ${open === i ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ol>
            <h3 className="mt-14 flex items-center gap-3 text-2xl font-semibold"><HiAcademicCap className="h-6 w-6 text-blue" aria-hidden="true" /> Education</h3>
            <div className="relative mt-8 border-l border-line pl-7">
              <span className="absolute -left-[6px] top-[9px] h-[11px] w-[11px] rounded-full border-2 border-blue bg-bg" />
              <h4 className="text-xl font-semibold leading-snug">{education.degree}</h4>
              <p className="mt-1 flex flex-wrap gap-x-4"><span className="font-medium text-blue">{education.school}</span><span className="text-muted">{education.period}</span></p>
              <p className="mt-2 text-muted">{education.description}</p>
            </div>
          </div>

          <aside className="space-y-5" onPointerMove={spotlight}>
            <div className="card p-6">
              <h3 className="flex items-center gap-3 text-xl font-semibold"><PiCertificateDuotone className="h-6 w-6 text-blue" aria-hidden="true" /> Certifications</h3>
              <ul className="mt-4 divide-y divide-line">{certifications.map((c) => <li key={c} className="py-3 text-[0.9375rem] leading-snug last:pb-0">{c}</li>)}</ul>
            </div>
            <div className="card p-6">
              <h3 className="text-xl font-semibold">Quick Stats</h3>
              <dl className="mt-4 space-y-4">
                {stats.map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between gap-4">
                    <dt className="text-muted">{s.label}</dt>
                    <dd className="grad-text text-3xl font-semibold"><Count to={s.value} /></dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Resume;
