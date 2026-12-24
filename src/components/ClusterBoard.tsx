import { useEffect, useReducer } from 'react';
import { MAX, MIN, TARGET_CPU, cpu, initial, reduce, running, settled } from '../cluster';

const ROW = 50; // row height plus gap, matching .pods in index.css
const HEIGHT = ROW * MAX - 8;

const ClusterBoard = () => {
  const [c, act] = useReducer(reduce, initial);
  const quiet = settled(c);

  // The clock only runs while something is changing
  useEffect(() => {
    if (quiet) return;
    const t = setInterval(() => act({ type: 'tick' }), 650);
    return () => clearInterval(t);
  }, [quiet]);

  const up = running(c);
  const load = cpu(c);

  return (
    <div className="p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div className="flex flex-wrap gap-2.5">
          <button type="button" className="btn btn-main" onClick={() => act({ type: 'kill' })} disabled={!up}>Kill a pod</button>
          <button type="button" className="btn btn-line" onClick={() => act({ type: 'traffic' })}>Send traffic</button>
          <button type="button" className="btn btn-line" onClick={() => act({ type: 'ship' })}>Ship a release</button>
        </div>
        <p className="flex flex-wrap gap-x-6 text-[0.9375rem] tabular-nums text-muted">
          <span><b className="font-semibold text-text">{up}</b> of {Math.max(up, c.desired)} pods ready</span>
          <span>CPU <b className="font-semibold text-text">{load}%</b></span>
        </p>
      </div>

      <div className="mt-8 grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="grid grid-cols-[4.2rem_2rem_minmax(0,1fr)] items-center sm:grid-cols-[6rem_minmax(3rem,9rem)_minmax(0,1fr)]">
          <span className="grid h-14 place-items-center rounded-xl border border-line bg-bg text-[0.8125rem] font-medium sm:text-[0.9375rem]">Ingress</span>
          <svg className="cables" viewBox={`0 0 100 ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
            {Array.from({ length: MAX }, (_, slot) => {
              const live = c.pods.some((p) => p.slot === slot && p.status === 'Running');
              const y = 21 + slot * ROW;
              return <path key={slot} className={live ? `live hue${slot + 1}` : undefined} data-busy={load > TARGET_CPU} d={`M0 ${HEIGHT / 2} C55 ${HEIGHT / 2} 45 ${y} 100 ${y}`} />;
            })}
          </svg>
          <ul className="pods" aria-label="Pods">
            {Array.from({ length: MAX }, (_, slot) => {
              const p = c.pods.find((x) => x.slot === slot);
              if (!p) return <li key={`free-${slot}`} className="pod" data-s="Empty"><i /><span>Free</span></li>;
              return (
                <li key={`pod-${p.id}`} className={`pod hue${slot + 1}`} data-s={p.status}>
                  <i />
                  <span className="truncate font-mono">{p.name}<span className="hidden text-muted sm:inline"> v{p.version}</span></span>
                  <span className="text-muted">{p.status}</span>
                  <span className="cpu" aria-hidden="true"><b data-hot={load > TARGET_CPU} style={{ width: p.status === 'Running' ? `${load}%` : 0 }} /></span>
                </li>
              );
            })}
          </ul>
        </div>
        <ol className="h-[242px] space-y-2 overflow-hidden text-[0.9375rem] leading-snug [mask-image:linear-gradient(#000_65%,transparent)] lg:border-l lg:border-line lg:pl-8" role="log" aria-live="polite" aria-label="What just happened">
          {c.log.map((l, i) => <li key={l.id} className={i ? 'text-muted' : 'font-medium'}>{l.text}</li>)}
        </ol>
      </div>
      <p className="mt-6 text-sm text-muted">
        A simulation in your browser. The {MIN} to {MAX} pod range and {TARGET_CPU}% CPU target come from{' '}
        <a className="text-text underline underline-offset-4 hover:text-accent" href="https://github.com/paulmaina/devops-playground/blob/main/k8s/hpa-backend.yaml" target="_blank" rel="noreferrer">a real autoscaler in my repo</a>.
      </p>
    </div>
  );
};

export default ClusterBoard;
