import { useEffect, useReducer } from 'react';
import { MAX, MIN, TARGET_CPU, cpu, initial, reduce, running, settled } from '../cluster';

const ROW = 52; // row height plus gap, matching .board in index.css
const HEIGHT = ROW * MAX - 8;

const ClusterBoard = () => {
  const [c, act] = useReducer(reduce, initial);
  const quiet = settled(c);

  // The clock only runs while something is changing.
  useEffect(() => {
    if (quiet) return;
    const t = setInterval(() => act({ type: 'tick' }), 650);
    return () => clearInterval(t);
  }, [quiet]);

  const up = running(c);
  const load = cpu(c);

  return (
    <div className="board relative">
      <div className="page grid gap-x-8 gap-y-6 py-8 lg:grid-cols-[15rem_minmax(0,1fr)_19rem] lg:py-10">
        <div>
          <h2 className="text-2xl font-extrabold leading-tight">Try to break this cluster</h2>
          <p className="mt-2 text-[0.95rem] leading-snug text-[#b7d0d1]">
            Kubernetes heals, scales and updates itself when it is set up well.
          </p>
          <div className="mt-5 grid grid-cols-1 gap-2 min-[420px]:grid-cols-3 lg:grid-cols-1">
            <button type="button" className="btn bg-cable text-[#08262a]" onClick={() => act({ type: 'kill' })} disabled={!up}>Kill a pod</button>
            <button type="button" className="btn bg-[#12393f] hover:bg-[#1b4b52]" onClick={() => act({ type: 'traffic' })}>Send traffic</button>
            <button type="button" className="btn bg-[#12393f] hover:bg-[#1b4b52]" onClick={() => act({ type: 'ship' })}>Ship a release</button>
          </div>
        </div>

        <div>
          <p className="mb-3 flex flex-wrap justify-between gap-x-6 font-semibold">
            <span>{up ? 'The site is up' : 'The site is down'}: {up} {up === 1 ? 'pod' : 'pods'} ready, {c.desired} wanted</span>
            <span>Average CPU {load}%</span>
          </p>
          <div className="grid grid-cols-[3.25rem_2.5rem_minmax(0,1fr)] sm:grid-cols-[5.5rem_minmax(3rem,7rem)_minmax(0,1fr)]">
            <div className="grid place-items-center rounded bg-aqua px-1 text-center text-sm font-bold leading-tight text-[#08262a] sm:text-base" style={{ height: HEIGHT }}>
              <span className="[writing-mode:vertical-rl] sm:[writing-mode:horizontal-tb]">Traffic in</span>
            </div>
            <svg className="cables" viewBox={`0 0 100 ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
              {Array.from({ length: MAX }, (_, slot) => {
                const live = c.pods.some((p) => p.slot === slot && p.status === 'Running');
                const y = 22 + slot * ROW;
                const from = HEIGHT / 2 + (slot - 2) * 16;
                return <path key={slot} className={live ? 'live' : undefined} data-busy={load > TARGET_CPU} d={`M0 ${from} C55 ${from} 45 ${y} 100 ${y}`} />;
              })}
            </svg>
            <ul className="pods" aria-label="Pods">
              {Array.from({ length: MAX }, (_, slot) => {
                const p = c.pods.find((x) => x.slot === slot);
                if (!p) return <li key={`free-${slot}`} className="pod" data-s="Empty"><i /><span>Free</span></li>;
                return (
                  <li key={`pod-${p.id}`} className="pod" data-s={p.status}>
                    <i />
                    <span className="truncate font-mono text-[0.95rem]">{p.name}<span className="hidden text-[#a9c6c8] sm:inline"> v{p.version}</span></span>
                    <span className="text-sm font-medium">{p.status}</span>
                    <span className="cpu" aria-hidden="true"><b data-hot={load > TARGET_CPU} style={{ width: p.status === 'Running' ? `${load}%` : 0 }} /></span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="min-h-[13rem] lg:border-l lg:border-[#2f585e] lg:pl-8">
          <h3 className="font-bold">What just happened</h3>
          <ol className="mt-3 space-y-2 text-[0.95rem] leading-snug" role="log" aria-live="polite">
            {c.log.map((l, i) => (
              <li key={l.id} className={i ? 'text-[#a9c6c8]' : 'font-semibold'}>{l.text}</li>
            ))}
          </ol>
        </div>

        <p className="text-sm text-[#a9c6c8] lg:col-span-3">
          A simulation in your browser. The {MIN} to {MAX} pod range and the {TARGET_CPU}% CPU target come from{' '}
          <a className="font-semibold text-white underline underline-offset-4" href="https://github.com/paulmaina/devops-playground/blob/main/k8s/hpa-backend.yaml" target="_blank" rel="noreferrer">
            the autoscaler in my devops-playground repo
          </a>.
        </p>
      </div>
    </div>
  );
};

export default ClusterBoard;
