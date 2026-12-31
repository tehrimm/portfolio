import { ArrowUpRight, FileText, ShieldCheck } from 'lucide-react';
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
            I&apos;m a software engineer and UI/UX designer based in Islamabad, focused on building reliable software systems and memorable, human-centered interfaces.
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
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Certifications
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Course certificates, pinned into a scrollable stack.
            </p>
          </div>
          <span
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: theme.secondary }}
          >
            {String(CERTIFICATIONS.length).padStart(2, '0')} certificates
          </span>
        </div>
        <div className="relative pb-[70vh]">
          {CERTIFICATIONS.map((cert, index) => (
            <article
              key={cert.file}
              className="sticky mb-[8vh]"
              style={{
                top: `${88 + index * 7}px`,
                zIndex: index + 1,
              }}
            >
              <div
                className="relative isolate flex min-h-[290px] flex-col justify-between overflow-hidden rounded-3xl border p-6 shadow-2xl backdrop-blur-2xl sm:min-h-[320px] sm:p-8"
                style={{
                  borderColor: `${theme.primary}55`,
                  background: `linear-gradient(135deg, ${theme.primary}20, rgba(12, 12, 18, 0.97) 52%, ${theme.accent}12)`,
                  boxShadow: `0 24px 70px -32px ${theme.glow}`,
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundColor: '#07070b',
                    opacity: 0.25 - (index / CERTIFICATIONS.length) * 0.16,
                  }}
                />
                <div className="relative z-10">
                  <div className="mb-8 flex items-center justify-between gap-4">
                    <span
                      className="rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest"
                      style={{
                        borderColor: `${theme.secondary}55`,
                        color: theme.secondary,
                        backgroundColor: `${theme.primary}18`,
                      }}
                    >
                      {cert.category}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">
                      {String(index + 1).padStart(2, '0')} / {String(CERTIFICATIONS.length).padStart(2, '0')}
                    </span>
                  </div>
                  <div
                    className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: `${theme.primary}25`,
                      color: theme.secondary,
                    }}
                  >
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h3 className="max-w-3xl font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
                    {cert.name}
                  </h3>
                  <p className="mt-3 text-sm text-zinc-400">
                    Uploaded certificate · PDF
                  </p>
                </div>
                <a
                  href={`/certificates/${encodeURI(cert.file)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="relative z-10 mt-6 inline-flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/[0.1]"
                >
                  View certificate <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
