import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { developer } from '../../data/portfolioData';

function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="section-shell flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg text-white">{developer.name}</p>
          <p className="mt-1 text-sm text-slate-400">
            Frontend Developer focused on responsive interfaces and smooth user experiences.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a href={developer.github} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-3 text-slate-300 transition hover:text-white">
            <FiGithub />
          </a>
          <a href={developer.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-3 text-slate-300 transition hover:text-white">
            <FiLinkedin />
          </a>
          <a href={`mailto:${developer.email}`} className="rounded-full border border-white/10 p-3 text-slate-300 transition hover:text-white">
            <FiMail />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
