import workspace from '../assets/workspace.webp';
import { about, skills } from '../content';

const About = () => (
  <section id="about" className="section">
    <div className="page">
      <div className="split">
        <div>
          <h2 className="h2">About Me</h2>
          <img src={workspace} width={1280} height={896} loading="lazy" alt="Developer at a desk with three monitors of code" className="mt-10 h-auto w-full rounded-xl" />
        </div>
        <div>
          <p className="text-2xl font-medium leading-snug tracking-[-0.02em] sm:text-[1.75rem]">{about.intro}</p>
          <h3 className="mt-10 text-xl font-medium text-accent">My Story</h3>
          <div className="mt-3 max-w-[66ch] space-y-4 text-muted">{about.story.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
        </div>
      </div>
      <h3 className="mb-8 mt-24 text-3xl font-medium sm:mt-32 sm:text-4xl">Skills & Technologies</h3>
      <ul className="rows border-t border-line">
        {skills.map(({ category, icon: Icon, technologies }, i) => (
          <li key={category} className="split !gap-y-2 border-b border-line py-5">
            <h4 className="flex items-center gap-4 text-lg font-medium sm:text-xl"><Icon className={`h-6 w-6 shrink-0 text-hue hue${i % 5 + 1}`} aria-hidden="true" /> {category}</h4>
            <p className="pl-10 text-muted lg:self-center lg:pl-0">{technologies.join(', ')}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default About;
