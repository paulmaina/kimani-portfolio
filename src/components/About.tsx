import workspace from '../assets/workspace.webp';
import { about, skills } from '../content';
import { spotlight } from '../spotlight';
import Heading from './Heading';

const About = () => (
  <section id="about" className="section">
    <div className="page">
      <Heading title="About Me" text={about.intro} />
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <h3 className="text-2xl font-semibold">My Story</h3>
          <div className="mt-4 space-y-4 text-muted">{about.story.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
        </div>
        <img src={workspace} width={1280} height={896} loading="lazy" alt="Developer at a desk with three monitors of code" className="h-auto w-full rounded-[18px] border border-line" />
      </div>

      <h3 className="mb-10 mt-24 text-center text-2xl font-semibold sm:text-3xl">Skills & Technologies</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" onPointerMove={spotlight}>
        {skills.map(({ category, icon: Icon, technologies }, i) => (
          <article key={category} className={`card p-6 hue${[1, 3, 2, 5, 4][i % 5]}`}>
            <h4 className="flex items-center gap-3 text-lg font-semibold">
              <Icon className="h-6 w-6 shrink-0 text-hue" aria-hidden="true" /> {category}
            </h4>
            <ul className="mt-4 flex flex-wrap gap-1.5">{technologies.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default About;
