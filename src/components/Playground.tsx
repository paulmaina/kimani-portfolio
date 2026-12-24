import { useState } from 'react';
import ClusterBoard from './ClusterBoard';
import Heading from './Heading';
import Terminal from './Terminal';

const tabs = [{ id: 'cluster', label: 'Cluster' }, { id: 'terminal', label: 'Terminal' }] as const;

const Playground = () => {
  const [tab, setTab] = useState<(typeof tabs)[number]['id']>('cluster');
  return (
    <section id="playground" className="section border-t border-line">
      <div className="page">
        <Heading title="Playground" text="Break a Kubernetes cluster and watch it heal, or explore my work from the command line." />
        <div className="overflow-hidden rounded-[18px] border border-line bg-panel">
          <div role="tablist" aria-label="Playground" className="flex gap-1 border-b border-line px-3 sm:px-5">
            {tabs.map((t) => (
              <button key={t.id} type="button" role="tab" id={`tab-${t.id}`} aria-selected={tab === t.id} aria-controls={`panel-${t.id}`} onClick={() => setTab(t.id)} className={`relative min-h-[52px] px-4 font-medium transition-colors ${tab === t.id ? '' : 'text-muted hover:text-text'}`}>
                {t.label}
                {tab === t.id && <span className="grad absolute inset-x-4 bottom-[-1px] h-[2px] rounded-full" />}
              </button>
            ))}
          </div>
          <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>{tab === 'cluster' ? <ClusterBoard /> : <Terminal />}</div>
        </div>
      </div>
    </section>
  );
};

export default Playground;
