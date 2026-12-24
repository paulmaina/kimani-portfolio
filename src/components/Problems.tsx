import { problems } from '../content';

const Problems = () => (
  <section id="problems" className="bg-field py-16 text-white sm:py-24">
    <div className="page">
      <div className="grid gap-x-14 gap-y-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <h2 className="h2">Problems I’ve tracked down</h2>
        <p className="max-w-[60ch] text-lg sm:text-xl">
          Support work taught me that the error message is rarely the cause. These are real cases, with customer details left out.
        </p>
      </div>
      <dl className="mt-12">
        {problems.map((p) => (
          <div key={p.seen} className="grid gap-x-14 gap-y-3 border-t border-white/35 py-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <dt>
              <span className="block font-display text-2xl font-bold leading-snug">{p.seen}</span>
              {p.code && <code className="mt-3 inline-block bg-[#08262a] px-2.5 py-1 font-mono text-base text-cable">{p.code}</code>}
            </dt>
            <dd className="max-w-[60ch]">
              <p className="text-lg leading-relaxed">{p.cause}</p>
              <p className="mt-2 font-semibold text-aqua">{p.area}</p>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Problems;
