import { useEffect, useRef, useState } from 'react';
import { HiLocationMarker, HiMail, HiPaperAirplane, HiPhone } from 'react-icons/hi';
import { links } from '../content';
import Socials from './Socials';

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
  const [copied, setCopied] = useState(false);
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

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Copying can be blocked; the address is on screen as a link either way
    }
  };

  return (
    <section id="contact" className="section">
      <div className="page">
        <div className="split mb-16 items-end">
          <h2 className="h2">Get In Touch</h2>
          <p className="max-w-[52ch] text-lg text-muted">Ready to streamline your infrastructure and ship faster? Let’s bring your next big idea to life - together.</p>
        </div>
        <div className="split !gap-y-14">
          <div>
            <h3 className="text-2xl font-medium">Initialize Contact</h3>
            <ul className="mt-6 space-y-5">
              <li className="flex items-center gap-4">
                <HiMail className="h-6 w-6 shrink-0 text-hue hue2" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-medium">Email</p>
                  <p className="flex flex-wrap items-center gap-x-3">
                    <a className="text-muted [overflow-wrap:anywhere] hover:text-text" href={`mailto:${links.email}`}>{links.email}</a>
                    <button type="button" onClick={copy} className="min-h-[36px] text-sm font-medium text-accent hover:underline" aria-live="polite">{copied ? 'Copied' : 'Copy'}</button>
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <HiPhone className="h-6 w-6 shrink-0 text-hue hue3" aria-hidden="true" />
                <div><p className="font-medium">Phone</p><a className="text-muted hover:text-text" href={`tel:${links.phone}`}>{links.phone}</a></div>
              </li>
              <li className="flex items-center gap-4">
                <HiLocationMarker className="h-6 w-6 shrink-0 text-hue hue4" aria-hidden="true" />
                <div><p className="font-medium">Location</p><p className="text-muted">Nairobi, Kenya</p></div>
              </li>
            </ul>
            <h4 className="mb-2 mt-10 font-medium">Follow Me 😊</h4>
            <div className="-ml-3"><Socials /></div>
          </div>

          <form onSubmit={send} className="space-y-7">
            <h3 className="text-2xl font-medium">Send a Message</h3>
            <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
              <label className="block text-muted">Name
                <input className="input" name="name" autoComplete="name" value={form.name} onChange={change} required />
              </label>
              <label className="block text-muted">Email
                <input className="input" type="email" name="email" autoComplete="email" value={form.email} onChange={change} required />
              </label>
            </div>
            <label className="block text-muted">Subject
              <input className="input" name="subject" value={form.subject} onChange={change} required />
            </label>
            <label className="block text-muted">Message
              <textarea className="input" name="message" rows={4} value={form.message} onChange={change} required />
            </label>
            <div className="hidden" aria-hidden="true">
              <label>Company<input name="company" value={form.company} onChange={change} autoComplete="off" tabIndex={-1} /></label>
            </div>
            {siteKey && <div ref={captcha} />}
            <button type="submit" disabled={state === 'sending'} className="btn btn-main px-8 disabled:opacity-70">
              <HiPaperAirplane className="h-5 w-5 rotate-90" aria-hidden="true" /> {state === 'sending' ? 'Sending' : 'Send Message'}
            </button>
            <p role="status" className={state === 'failed' || state === 'sent' ? 'font-medium' : 'hidden'}>
              {state === 'sent' && 'Thank you for your message! I will get back to you soon 😊'}
              {state === 'failed' && <>{problem} You can also write to {links.email}.</>}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
