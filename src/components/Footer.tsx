import { FaHeart } from 'react-icons/fa';
import { HiCode } from 'react-icons/hi';
import { competencies, nav } from '../content';
import Socials from './Socials';

const Footer = () => (
  <footer className="border-t border-line pt-14">
    <div className="page grid gap-10 sm:grid-cols-2 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.4fr)]">
      <div className="sm:col-span-2 md:col-span-1">
        <p className="flex items-center gap-2 text-lg font-semibold"><HiCode className="h-6 w-6 text-blue" aria-hidden="true" /> Paul Kimani</p>
        <p className="mb-5 mt-3 max-w-[34ch] text-muted">DevOps Engineer passionate about making ‘it works on my machine’ work everywhere.</p>
        <Socials />
      </div>
      <div>
        <h3 className="h-item">Quick Links</h3>
        <ul className="mt-2">{nav.map((n) => <li key={n.id}><a className="inline-flex min-h-[38px] items-center text-muted hover:text-text" href={`#${n.id}`}>{n.label}</a></li>)}</ul>
      </div>
      <div>
        <h3 className="h-item">Competencies</h3>
        <ul className="mt-2 text-muted">{competencies.map((c) => <li key={c} className="flex min-h-[38px] items-center">{c}</li>)}</ul>
      </div>
    </div>
    <div className="page mt-12">
      <p className="flex items-center justify-center gap-1.5 border-t border-line py-6 text-[0.9375rem] text-muted">
        © {new Date().getFullYear()} Made with <span className="heart" role="img" aria-label="love"><FaHeart /><FaHeart /><FaHeart /></span> by Paul Kimani
      </p>
    </div>
  </footer>
);

export default Footer;
