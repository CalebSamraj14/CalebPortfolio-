import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#050508] py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <p className="font-display text-lg font-bold tracking-wider text-white">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs font-mono-tech text-slate-400">
            &ldquo;Designed with curiosity. Built with code.&rdquo;
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs font-mono-tech text-slate-400 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-xl glass-panel text-slate-400 hover:text-white"
          >
            <GithubIcon size={16} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-xl glass-panel text-slate-400 hover:text-white"
          >
            <LinkedinIcon size={16} />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-xl glass-panel text-slate-400 hover:text-white"
          >
            <Mail size={16} />
          </a>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-400/30 text-blue-300 hover:bg-blue-500/25 transition-colors"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-6xl mt-8 pt-6 border-t border-white/5 text-center text-xs text-slate-500 font-mono-tech">
        © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
      </div>
    </footer>
  );
}
