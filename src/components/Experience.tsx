import { HiDownload } from 'react-icons/hi';
import { certifications, education, experience, resumeUrl } from '../content';

const Experience = () => (
  <section id="experience" className="on-ground py-16 sm:py-24">
    <div className="page">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="h2">Experience</h2>
        {resumeUrl && (
          <a href={resumeUrl} download="Paul_Kimani_Resume.pdf" className="btn bg-field text-white">
            <HiDownload className="h-5 w-5" aria-hidden="true" /> Download resume (PDF)
          </a>
        )}
      </div>
      <div className="mt-10">
        {experience.map((job) => (
          <article key={job.title} className="grid gap-x-14 gap-y-4 border-t-2 border-ink py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <h3 className="text-2xl font-bold leading-snug">{job.title}</h3>
              <p className="mt-1 font-semibold text-link">{job.company}</p>
              <p className="text-soft">{job.period}</p>
            </div>
            <ul className="space-y-3">
              {job.points.map((t) => (
                <li key={t} className="relative pl-6 before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-3 before:bg-link">{t}</li>
              ))}
            </ul>
          </article>
        ))}
        <div className="grid gap-x-14 gap-y-10 border-t-2 border-ink pt-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h3 className="text-2xl font-bold">Education</h3>
            <p className="mt-3 font-semibold">{education.degree}</p>
            <p className="font-semibold text-link">{education.school}</p>
            <p className="text-soft">{education.period}</p>
            <p className="mt-2 max-w-[42ch]">{education.detail}</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">Certifications</h3>
            <ul className="mt-3 grid gap-x-10 sm:grid-cols-2">
              {certifications.map((c) => (
                <li key={c.name} className="py-2 leading-snug">
                  <span className="block font-semibold">{c.name}</span>
                  <span className="text-soft">{c.by}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
