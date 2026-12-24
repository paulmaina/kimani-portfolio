// A tiny model of a Kubernetes Deployment with a Horizontal Pod Autoscaler.
// The limits match k8s/hpa-backend.yaml in github.com/paulmaina/devops-playground.
export const MIN = 2;
export const MAX = 5;
export const TARGET_CPU = 70;
const IDLE_LOAD = 62; // share of one pod's CPU that normal traffic needs
const BUSY_LOAD = 310;

export type Status = 'Starting' | 'Running' | 'Stopping';
export interface Pod { id: number; name: string; version: number; status: Status; age: number; slot: number }
export interface Cluster {
  pods: Pod[];
  version: number;
  desired: number;
  busy: number; // ticks of heavy traffic left
  seq: number;
  log: { id: number; text: string }[];
  logSeq: number;
}
export type Action = { type: 'tick' } | { type: 'ship' } | { type: 'kill' } | { type: 'traffic' };

const letters = 'bcdfghjklmnpqrstvwxz2456789';
const podName = (seq: number) => {
  let n = seq * 7919 + 104729;
  let out = '';
  for (let i = 0; i < 5; i++) { out += letters[n % letters.length]; n = Math.floor(n / 3) + seq * 31 + i; }
  return `web-${out}`;
};

const say = (c: Cluster, text: string): Cluster => ({
  ...c, logSeq: c.logSeq + 1, log: [{ id: c.logSeq, text }, ...c.log].slice(0, 7),
});

const freeSlot = (pods: Pod[]) => [0, 1, 2, 3, 4].find((s) => !pods.some((p) => p.slot === s));

const start = (c: Cluster, why: string): Cluster => {
  const slot = freeSlot(c.pods);
  if (slot === undefined) return c;
  const pod: Pod = { id: c.seq, name: podName(c.seq), version: c.version, status: 'Starting', age: 0, slot };
  return say({ ...c, seq: c.seq + 1, pods: [...c.pods, pod] }, `${why} Starting ${pod.name}.`);
};

const stop = (c: Cluster, id: number): Cluster => ({
  ...c, pods: c.pods.map((p) => (p.id === id ? { ...p, status: 'Stopping', age: 0 } : p)),
});

const pod = (seq: number, slot: number): Pod => ({ id: seq, name: podName(seq), version: 12, status: 'Running', age: 9, slot });
export const initial: Cluster = {
  pods: [pod(1, 0), pod(2, 1)], version: 12, desired: MIN, busy: 0, seq: 3, logSeq: 1,
  log: [{ id: 0, text: 'Version 12 is live on 2 pods.' }],
};

export const running = (c: Cluster) => c.pods.filter((p) => p.status === 'Running').length;
export const cpu = (c: Cluster) => {
  const up = running(c);
  return up ? Math.min(100, Math.round((c.busy ? BUSY_LOAD : IDLE_LOAD) / up)) : 0;
};
export const settled = (c: Cluster) =>
  !c.busy && c.desired === MIN && c.pods.length === MIN && c.pods.every((p) => p.status === 'Running' && p.version === c.version);

export function reduce(c: Cluster, a: Action): Cluster {
  if (a.type === 'ship') return say({ ...c, version: c.version + 1 }, `You shipped version ${c.version + 1}. Rolling it out.`);
  if (a.type === 'traffic') return say({ ...c, busy: 16 }, 'You sent a rush of traffic.');
  if (a.type === 'kill') {
    const victim = c.pods.find((p) => p.status === 'Running');
    return victim ? say(stop(c, victim.id), `You killed ${victim.name}.`) : c;
  }

  // tick: age everything, then move one step towards the desired state
  let n: Cluster = { ...c, pods: c.pods.map((p) => ({ ...p, age: p.age + 1 })).filter((p) => !(p.status === 'Stopping' && p.age > 1)) };
  for (const p of n.pods) {
    if (p.status === 'Starting' && p.age > 1) {
      n = say({ ...n, pods: n.pods.map((q) => (q.id === p.id ? { ...q, status: 'Running' } : q)) }, `${p.name} is ready and taking requests.`);
    }
  }

  if (n.busy) {
    n = { ...n, busy: n.busy - 1 };
    const up = running(n);
    const load = up ? BUSY_LOAD / up : 0;
    const want = Math.min(MAX, Math.ceil((up * load) / TARGET_CPU));
    if (up && load > TARGET_CPU && want > n.desired) n = say({ ...n, desired: want }, `CPU is above ${TARGET_CPU}%. Scaling to ${want} pods.`);
    if (!n.busy) n = say({ ...n, desired: MIN }, `Traffic is back to normal. Scaling down to ${MIN} pods.`);
  }

  const live = n.pods.filter((p) => p.status !== 'Stopping');
  const old = live.filter((p) => p.version < n.version);
  const starting = live.some((p) => p.status === 'Starting');
  if (live.length < n.desired) return start(n, n.busy ? 'Adding capacity.' : 'One pod short.');
  if (old.length) {
    if (starting) return n;
    if (live.length === n.desired && freeSlot(n.pods) !== undefined) return start(n, `Rolling out version ${n.version}.`);
    return say(stop(n, old[0].id), `Retiring ${old[0].name} on version ${old[0].version}.`);
  }
  if (live.length > n.desired) return stop(n, live[live.length - 1].id);
  return n;
}
