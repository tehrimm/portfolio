import { X, Download, ExternalLink } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function ResumeModal({ isOpen, onClose, theme }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0e0e15] p-5 sm:p-8 shadow-2xl">
        <button
          onClick={onClose}
          aria-label="Close resume preview"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-300"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-5 pr-10 pb-5 border-b border-white/10">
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
            Software Engineering Graduate | Technical Support &amp; Troubleshooting
          </p>
        </div>

        <iframe
          title={`${PROFILE.name} CV`}
          src={PROFILE.resume}
          className="h-[62vh] min-h-[320px] w-full rounded-xl border border-white/10 bg-white"
        />

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={PROFILE.resume}
            download="Tehrim-Maqbool-CV.pdf"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm text-white transition-transform hover:scale-[1.02]"
            style={{ backgroundColor: theme.primary }}
          >
            <Download className="w-4 h-4" /> Download CV
          </a>
          <a
            href={PROFILE.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-sm text-white"
          >
            <ExternalLink className="w-4 h-4" /> Open PDF
          </a>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-sm text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
