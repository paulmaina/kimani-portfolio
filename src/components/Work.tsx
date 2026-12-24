import { featured, moreProjects, type Project } from '../content';

const Stack = ({ items }: { items: string[] }) => (
  <p className="text-soft"><span className="font-semibold text-ink">Built with</span> {items.join(', ')}</p>
);

const Code = ({ p }: { p: Project }) =>
  p.url ? (
    <a className="textlink inline-flex min-h-[44px] items-center" href={p.url} target="_blank" rel="noreferrer">
      <span>Code<span className="sr-only"> for {p.title}</span> on GitHub</span>
    </a>
  ) : null;

const Points = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">
    {items.map((t) => (
      <li key={t} className="relative pl-6 before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-3 before:bg-link">{t}</li>
    ))}
  </ul>
);

const Work = () => (
  <section id="work" className="on-ground py-16 sm:py-24">
    <div className="page">
      <h2 className="h2">Things I’ve built</h2>
      <div className="mt-12 space-y-16 sm:space-y-24">
        {featured.map((p) => (
          <article key={p.title}>
            <div className={p.image ? 'grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14' : ''}>
              <div className={p.image ? 'lg:self-center' : 'grid gap-x-14 gap-y-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'}>
                <h3 className="text-3xl font-extrabold leading-tight tracking-[-0.015em] sm:text-4xl">{p.title}</h3>
                <p className={`text-lg leading-relaxed sm:text-xl ${p.image ? 'mt-4' : ''}`}>{p.summary}</p>
                {p.image && (
                  <div className="mt-6 space-y-6">
                    <Points items={p.points ?? []} />
                    <Stack items={p.stack} />
                  </div>
                )}
              </div>
              {p.image && (
                <figure className="-mx-5 bg-aqua pl-5 pt-5 sm:mx-0 sm:pl-10 sm:pt-10">
                  <img src={p.image.src} width={1600} height={1000} loading="lazy" alt={p.image.alt} className="block h-auto w-full rounded-tl-lg" />
                  <figcaption className="py-3 pr-5 text-sm font-medium text-[#08262a]">{p.image.note}</figcaption>
                </figure>
              )}
            </div>
            {p.path && (
              <ol className="path mt-10" aria-label={`How ${p.title} works`}>
                {p.path.map((s) => (
                  <li key={s.step}>
                    <strong className="font-display text-xl font-extrabold">{s.step}</strong>
                    <p className="mt-1 leading-snug text-soft">{s.detail}</p>
                  </li>
                ))}
              </ol>
            )}
            {!p.image && (
              <div className="mt-8 grid gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <div className="order-2 lg:order-1"><Stack items={p.stack} /><Code p={p} /></div>
                <div className="order-1 lg:order-2"><Points items={p.points ?? []} /></div>
              </div>
            )}
          </article>
        ))}
      </div>

      <h3 className="mt-20 text-3xl font-extrabold tracking-[-0.015em] sm:mt-28">More projects</h3>
      <div className="mt-6 grid gap-x-14 md:grid-cols-2">
        {moreProjects.map((p) => (
          <article key={p.title} className="border-t-2 border-ink py-6">
            <h4 className="font-display text-xl font-bold">{p.title}</h4>
            <p className="mb-3 mt-2">{p.summary}</p>
            <Stack items={p.stack} />
            <Code p={p} />
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Work;
