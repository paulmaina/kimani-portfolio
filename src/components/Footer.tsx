import { links, nav } from '../content';

const Footer = () => (
  <footer className="bg-[#08262a] py-10 text-white">
    <div className="page flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
      <p>© {new Date().getFullYear()} Paul Kimani. Making “it works on my machine” work everywhere.</p>
      <ul className="flex flex-wrap gap-x-6">
        {nav.map((n) => (
          <li key={n.id}><a className="flex min-h-[44px] items-center underline-offset-4 hover:underline" href={`#${n.id}`}>{n.label}</a></li>
        ))}
        <li><a className="flex min-h-[44px] items-center underline-offset-4 hover:underline" href={links.github} target="_blank" rel="noreferrer">GitHub</a></li>
      </ul>
    </div>
  </footer>
);

export default Footer;
