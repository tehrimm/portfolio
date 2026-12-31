import { Download, ExternalLink, Github, Linkedin, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';

const HIGHLIGHT_SKILLS = [
  'Python',
  'FastAPI',
  'Flutter',
  'Firebase',
  'SQL',
  'REST APIs',
  'Linux',
  'Git',
  'IAM / RBAC',
  'Postman',
];

export function ResumeModal({ isOpen, onClose, theme }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md animate-fade-in sm:p-5"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-title"
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0e0e15] shadow-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Close resume preview"
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-white/5 text-zinc-300 transition-colors hover:bg-white/15"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="px-5 py-6 sm:px-8 sm:py-8">
          <p
            className="mb-1 font-mono text-[10px] uppercase tracking-[0.18em]"
            style={{ color: theme.secondary }}
          >
            Resume at a glance
          </p>
          <h2
            id="resume-title"
            className="pr-12 font-display text-2xl font-bold text-white sm:text-3xl"
          >
            {PROFILE.name}
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Software Engineering Graduate · Technical Support &amp;
            Troubleshooting
          </p>

          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-zinc-400">
            <span>{PROFILE.location}</span>
            <a className="hover:text-white" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
            <a
              className="inline-flex items-center gap-1 hover:text-white"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin className="h-3.5 w-3.5" /> LinkedIn
            </a>
            <a
              className="inline-flex items-center gap-1 hover:text-white"
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </a>
          </div>

          <p className="mt-6 max-w-2xl text-sm leading-6 text-zinc-300">
            Software Engineering graduate with hands-on experience in
            application development, debugging, REST APIs, database integration,
            and cloud deployment. Interested in solving technical issues and
            building reliable, user-focused software.
          </p>

          <div className="mt-6">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
              Selected skills
            </h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {HIGHLIGHT_SKILLS.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <section className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                Experience
              </h3>
              <p className="mt-2 text-sm font-semibold text-white">
                Software Engineering Intern
              </p>
              <p className="mt-1 text-sm text-zinc-400">
                CognoRise Info Tech · Jul–Aug 2024
              </p>
              <p className="mt-2 text-xs leading-5 text-zinc-500">
                Built modular Python applications, debugged issues, and
                collaborated in an Agile workflow.
              </p>
            </section>
            <section className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                Education
              </h3>
              <p className="mt-2 text-sm font-semibold text-white">
                BS Software Engineering
              </p>
              <p className="mt-1 text-sm text-zinc-400">
                Air University · 2022–2026
              </p>
              <p className="mt-2 text-xs leading-5 text-zinc-500">
                Islamabad, Pakistan
              </p>
            </section>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500">
            <span className="font-mono uppercase tracking-[0.12em]">
              Featured project
            </span>
            <span className="text-zinc-300">Hidden Pantry</span>
            <span>
              Flutter · FastAPI · Firebase · TensorFlow Lite
            </span>
          </div>
        </div>

        <footer className="flex flex-wrap gap-3 border-t border-white/10 bg-white/[0.02] px-5 py-4 sm:px-8">
          <a
            href={PROFILE.resume}
            download="Tehrim-Maqbool-CV.pdf"
            className="border-glow inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
            style={{ backgroundColor: theme.primary }}
          >
            <Download className="h-4 w-4" /> Download CV
          </a>
          <a
            href={PROFILE.resume}
            target="_blank"
            rel="noreferrer"
            className="border-glow inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white transition-colors hover:bg-white/10"
          >
            <ExternalLink className="h-4 w-4" /> View Full PDF
          </a>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white transition-colors hover:bg-white/10"
          >
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
