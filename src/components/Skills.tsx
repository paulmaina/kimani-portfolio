import { skills } from '../content';

const Skills = () => (
  <section id="skills" className="on-ground pb-16 sm:pb-24">
    <div className="page">
      <h2 className="h2">What I work with</h2>
      <dl className="mt-10">
        {skills.map((s) => (
          <div key={s.area} className="grid gap-x-14 gap-y-1 border-t border-rule py-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <dt>
              <span className="block font-display text-xl font-bold">{s.area}</span>
              <span className="text-soft">{s.uses}</span>
            </dt>
            <dd className="text-lg lg:self-center">{s.tools.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Skills;
