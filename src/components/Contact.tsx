import { useEffect, useRef, useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { links } from '../content';

interface HCaptcha {
  render: (el: HTMLElement, opts: { sitekey: string; callback: (token: string) => void; 'expired-callback': () => void }) => string;
  reset: (id: string) => void;
}
declare global {
  interface Window { hcaptcha?: HCaptcha }
}

const siteKey: string | undefined = import.meta.env.VITE_HCAPTCHA_SITEKEY;
const empty = { name: '', email: '', subject: '', message: '', company: '' }; // company is a hidden trap for bots

const Contact = () => {
  const [form, setForm] = useState(empty);
  const [token, setToken] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const [problem, setProblem] = useState('');
  const captcha = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);

  // hCaptcha loads only when a site key is configured
  useEffect(() => {
    if (!siteKey) return;
    if (!document.querySelector('script[data-hcaptcha]')) {
      const s = document.createElement('script');
      s.src = 'https://js.hcaptcha.com/1/api.js?render=explicit';
      s.async = true;
      s.dataset.hcaptcha = '';
      document.head.appendChild(s);
    }
    const timer = setInterval(() => {
      if (!window.hcaptcha || !captcha.current || widget.current !== null) return;
      widget.current = window.hcaptcha.render(captcha.current, {
        sitekey: siteKey, callback: setToken, 'expired-callback': () => setToken(''),
      });
      clearInterval(timer);
    }, 300);
    return () => clearInterval(timer);
  }, []);

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const fail = (text: string) => { setProblem(text); setState('failed'); };

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === 'sending') return;
    if (siteKey && !token) return fail('Tick the “I am human” box, then send again.');
    setState('sending');
    try {
      const res = await fetch('/api/submit-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, captchaToken: token }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok || !body?.ok) {
        // 4xx errors say what to fix; anything else is on our side
        fail(res.status >= 400 && res.status < 500 && body?.error ? `${body.error}.` : 'The message was not sent.');
      } else {
        setForm(empty);
        setState('sent');
      }
    } catch {
      fail('The message was not sent.');
    }
    setToken('');
    if (widget.current !== null) window.hcaptcha?.reset(widget.current);
  };

  const socials = [
    { label: 'GitHub', href: links.github, icon: FaGithub },
    { label: 'LinkedIn', href: links.linkedin, icon: FaLinkedin },
    { label: 'X', href: links.x, icon: FaXTwitter },
  ];

  return (
    <section id="contact" className="on-call bg-call py-16 text-call-ink sm:py-24">
      <div className="page grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 className="h2">Got something that keeps breaking?</h2>
          <p className="mt-5 max-w-[42ch] text-lg sm:text-xl">
            Tell me what you are running and what is going wrong, or what you would like to ship faster.
          </p>
          <address className="mt-8 space-y-1 text-lg not-italic">
            <a className="flex min-h-[44px] w-fit items-center break-all font-semibold underline decoration-2 underline-offset-4" href={`mailto:${links.email}`}>{links.email}</a>
            <a className="flex min-h-[44px] w-fit items-center font-semibold underline decoration-2 underline-offset-4" href={`tel:${links.phone}`}>+254 722 206 607</a>
            <p className="pt-2">Nairobi, Kenya (East Africa Time, UTC+3)</p>
          </address>
          <ul className="mt-6 flex flex-wrap gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="btn border-2 border-call-ink px-4">
                  <Icon className="h-5 w-5" aria-hidden="true" /> {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={send} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block font-semibold">Your name
              <input className="field-input mt-1.5 font-normal" name="name" autoComplete="name" value={form.name} onChange={change} required />
            </label>
            <label className="block font-semibold">Your email
              <input className="field-input mt-1.5 font-normal" type="email" name="email" autoComplete="email" value={form.email} onChange={change} required />
            </label>
          </div>
          <label className="block font-semibold">Subject
            <input className="field-input mt-1.5 font-normal" name="subject" value={form.subject} onChange={change} required />
          </label>
          <label className="block font-semibold">Message
            <textarea className="field-input mt-1.5 font-normal" name="message" rows={6} value={form.message} onChange={change} required />
          </label>
          <div className="hidden" aria-hidden="true">
            <label>Company<input name="company" value={form.company} onChange={change} autoComplete="off" tabIndex={-1} /></label>
          </div>
          {siteKey && <div ref={captcha} />}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <button type="submit" disabled={state === 'sending'} className="btn bg-[#08262a] px-7 text-white disabled:opacity-70">
              {state === 'sending' ? 'Sending' : 'Send message'}
            </button>
            <p role="status" className="font-semibold">
              {state === 'sent' && 'Message sent. I will reply by email.'}
              {state === 'failed' && <>{problem} You can also write to {links.email}.</>}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
