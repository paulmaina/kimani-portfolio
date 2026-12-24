import { useEffect, useRef, useState } from 'react';
import { about, certifications, experience, hero, links, projects, skills } from '../content';

const commands: Record<string, { about: string; run: () => string[] }> = Object.assign(Object.create(null), {
  help: { about: 'list the commands', run: () => Object.entries(commands).map(([k, v]) => `${k.padEnd(12)}${v.about}`) },
  whoami: { about: 'who I am', run: () => ['Paul Kimani, Nairobi', hero.roles.join(' / '), '', about.intro] },
  skills: { about: 'what I work with', run: () => skills.map((s) => `${s.category}: ${s.technologies.slice(0, 5).join(', ')}`) },
  ai: { about: 'how I work with AI', run: () => { const s = about.story.find((c) => c.points); return s ? [s.text, '', ...(s.points ?? []).map(([area, how]) => `${area}: ${how}`)] : []; } },
  projects: { about: 'what I have built', run: () => projects.map((p) => `${p.title}${p.inProgress ? ' (in progress)' : ''}`) },
  experience: { about: 'where I have worked', run: () => experience.map((e) => `${e.period.padEnd(24)}${e.title}, ${e.company}`) },
  certs: { about: 'my certifications', run: () => certifications },
  contact: { about: 'how to reach me', run: () => [links.email, links.phone, links.github, links.linkedin] },
  clear: { about: 'clear the screen', run: () => [] },
} satisfies Record<string, { about: string; run: () => string[] }>);
const hidden: Record<string, () => string[]> = Object.assign(Object.create(null), {
  'kubectl get pods': () => ['NAME        READY   STATUS    RESTARTS', 'web-g6fkm   1/1     Running   0', 'web-q4k4x   1/1     Running   0', '', 'Open the Cluster tab to break them.'],
  'sudo hire paul': () => ['Permission granted.', `Send the details to ${links.email}`],
  ls: () => projects.map((p) => p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')),
});

interface Entry { id: number; cmd: string; out: string[] }

const Terminal = () => {
  const [log, setLog] = useState<Entry[]>([{ id: 0, cmd: 'whoami', out: commands.whoami.run() }]);
  const [text, setText] = useState('');
  const [past, setPast] = useState<string[]>([]);
  const [at, setAt] = useState(0);
  const next = useRef(1);
  const view = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => { if (view.current) view.current.scrollTop = view.current.scrollHeight; }, [log]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!cmd) return;
    setText('');
    setPast((p) => [...p, cmd]);
    setAt(0);
    if (cmd === 'clear') return setLog([]);
    const out = (cmd in commands) ? commands[cmd].run() : (cmd in hidden) ? hidden[cmd]() : [`${cmd}: command not found. Type help to see what works.`];
    setLog((l) => [...l, { id: next.current++, cmd, out }]);
  };

  const key = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const i = Math.max(0, Math.min(past.length, at + (e.key === 'ArrowUp' ? 1 : -1)));
      setAt(i);
      setText(i ? past[past.length - i] : '');
    } else if (e.key === 'Tab' && text) {
      const hit = Object.keys(commands).find((k) => k.startsWith(text.toLowerCase()));
      if (hit && hit !== text) { e.preventDefault(); setText(hit); }
    }
  };

  return (
    <div className="p-5 sm:p-8">
      <div ref={view} className="h-[330px] overflow-y-auto rounded-xl border border-line bg-bg p-4 font-mono text-sm leading-relaxed sm:p-5" onClick={() => !getSelection()?.toString() && input.current?.focus({ preventScroll: true })}>
        <div role="log" aria-live="polite">
          {log.map((e) => (
            <div key={e.id} className="mb-4">
              <p><span className="text-violet">paul@nairobi</span> <span className="text-blue">~</span> {e.cmd}</p>
              {e.out.map((line, i) => <p key={i} className="min-h-[1.4em] whitespace-pre-wrap text-muted [overflow-wrap:anywhere]">{line}</p>)}
            </div>
          ))}
        </div>
        <form className="flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); run(text); }}>
          <label htmlFor="cmd" className="shrink-0"><span className="text-violet">paul@nairobi</span> <span className="text-blue">~</span><span className="sr-only"> Type a command</span></label>
          <input ref={input} id="cmd" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={key} placeholder="type help" autoComplete="off" autoCapitalize="off" spellCheck={false} className="min-h-[32px] w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted/60 sm:text-sm" />
        </form>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {['help', 'skills', 'ai', 'projects', 'experience', 'certs', 'contact', 'clear'].map((k) => (
          <button key={k} type="button" onClick={() => run(k)} className="min-h-[40px] rounded-full border border-line px-4 font-mono text-sm text-muted transition-colors hover:border-blue hover:text-text">{k}</button>
        ))}
      </div>
    </div>
  );
};

export default Terminal;
