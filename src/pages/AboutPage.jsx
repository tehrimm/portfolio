import { FileText, ShieldCheck } from 'lucide-react';
import { LanyardBadge } from '../components/ui/LanyardBadge';
import { PROFILE, SKILLS, CERTIFICATIONS } from '../data/profile';

export function AboutPage({ theme, onOpenResume }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 animate-fade-in space-y-16">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p
            className="font-mono text-xs uppercase tracking-[0.2em]"
            style={{ color: theme.secondary }}
          >
            About {PROFILE.name}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
            Where clean architecture meets thoughtful design.
          </h1>
          <p className="text-zinc-300 leading-relaxed">
            I am a Software Engineering student at{' '}
            <strong>
              {PROFILE.university}, Islamabad
            </strong>{' '}
            ({PROFILE.batch}) driven by a dual passion for building resilient software systems and crafting memorable user interfaces.
          </p>
          <p className="text-zinc-400 leading-relaxed">
            Whether I am optimizing a quantized TensorFlow Lite model for live mobile camera streams, structuring an MVC database application in Java, or fine-tuning dark-mode ergonomics in Figma, I care deeply about clarity, speed, and human craft.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm text-white"
              style={{ backgroundColor: theme.primary }}
            >
              <FileText className="w-4 h-4" /> View / Download Resume
            </button>
          </div>
        </div>
        <div className="lg:col-span-5 flex justify-center">
          <LanyardBadge theme={theme} />
        </div>
      </div>

      {/* Visual Skills Matrix */}
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">
          Technical Skills & Design Toolkit
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {Object.entries(SKILLS).map(([group, items]) => (
            <div
              key={group}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
            >
              <h3 className="font-display text-lg font-semibold text-white mb-4">
                {group}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-mono px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-zinc-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">
          Certifications
        </h2>
        <div className="grid sm:grid-cols-2 gap-5">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.name}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex items-start gap-4"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  backgroundColor: `${theme.primary}25`,
                  color: theme.secondary,
                }}
              >
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-white">
                  {cert.name}
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  {cert.issuer} · {cert.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
