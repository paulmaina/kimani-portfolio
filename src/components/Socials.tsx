import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { links } from '../content';

const all = [
  { label: 'GitHub', href: links.github, icon: FaGithub },
  { label: 'LinkedIn', href: links.linkedin, icon: FaLinkedin },
  { label: 'X', href: links.x, icon: FaXTwitter },
  { label: 'Email', href: `mailto:${links.email}`, icon: FaEnvelope },
];

const Socials = () => (
  <ul className="flex gap-2.5">
    {all.map(({ label, href, icon: Icon }) => (
      <li key={label}>
        <a className="icon-btn" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label} title={label}>
          <Icon className="h-[18px] w-[18px]" />
        </a>
      </li>
    ))}
  </ul>
);

export default Socials;
