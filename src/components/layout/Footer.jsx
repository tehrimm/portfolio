import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { TechText } from '../ui/TechText';
import { PROFILE } from '../../data/profile';

export function Footer({ theme, showTechText = true }) {
  return (
    <footer className="relative z-10 mt-16 border-t border-white/[0.08] bg-[#07070b]/80">
      {showTechText && <TechText theme={theme} />}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-display text-xl font-bold text-white">
            {PROFILE.monogram}
            <span style={{ color: theme.secondary }}>.</span> {PROFILE.name}
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            © {new Date().getFullYear()} · Crafted with React & Tailwind CSS in{' '}
            {PROFILE.location}.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="border-glow w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.12] flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="border-glow w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.12] flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="border-glow w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.12] flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.14] flex items-center justify-center text-white transition-transform hover:-translate-y-0.5"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
