import { X, Download } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function ResumeModal({ isOpen, onClose, theme }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0e0e15] p-6 sm:p-8 shadow-2xl">
        <button
          onClick={onClose}
          aria-label="Close resume preview"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-300"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-6 pb-5 border-b border-white/10">
          <p
            className="font-mono text-xs uppercase tracking-widest mb-1"
            style={{ color: theme.secondary }}
          >
            Curriculum Vitae
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {PROFILE.name}
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Software Engineer & UI/UX Designer · {PROFILE.university}, {PROFILE.location}
          </p>
        </div>

        <div className="space-y-5 text-sm text-zinc-300">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2">
              Education
            </h3>
            <p className="font-semibold text-white">
              BS Software Engineering — Air University (2022–2026)
            </p>
            <p className="text-zinc-400 text-xs mt-0.5">
              ICS Computer Science — F.G Post Graduate College (2020–2022) · Highest Achiever
            </p>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2">
              Experience
            </h3>
            <ul className="space-y-2">
              <li>
                <strong className="text-white">UI/UX Software Engineer Intern</strong> · Tangent Technologies (Jul–Sep 2025)
              </li>
              <li>
                <strong className="text-white">UI/UX Software Designer</strong> · MLSA x Ahdus Competition (Feb 2025)
              </li>
              <li>
                <strong className="text-white">Software Engineering Intern</strong> · CognoRise Info Tech (Jul–Aug 2024)
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2">
              Core Stack
            </h3>
            <p className="text-zinc-300">
              Flutter · Dart · Firebase · TensorFlow Lite · Python · Java · C++ · React · SQLite · MySQL · Figma
            </p>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2">
              Honors
            </h3>
            <p className="text-zinc-300">
              2nd Position Nationwide (All Pakistan National Software Engineering Competition 2022) · FBISE Highest Achiever in Computer Science (2022)
            </p>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap gap-3">
          <a
            href={`mailto:${PROFILE.email}?subject=Resume%20Request%20-%20Tehrim%20Maqbool`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm text-white transition-transform hover:scale-[1.02]"
            style={{ backgroundColor: theme.primary }}
          >
            <Download className="w-4 h-4" /> Request Full PDF
          </a>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-sm text-white"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
