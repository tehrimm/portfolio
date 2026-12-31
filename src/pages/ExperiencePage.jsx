import { Briefcase, Calendar, GraduationCap, Award } from 'lucide-react';
import { CertificateCardSwap } from '../components/ui/CertificateCardSwap';
import { EXPERIENCE, EDUCATION, ACHIEVEMENTS, CERTIFICATIONS } from '../data/profile';

export function ExperiencePage({ theme }) {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 animate-fade-in space-y-16">
      <div>
        <p
          className="font-mono text-xs uppercase tracking-[0.2em] mb-2"
          style={{ color: theme.secondary }}
        >
          Journey & Milestones
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-3">
          Experience & Education
        </h1>
        <p className="text-zinc-400 max-w-2xl">
          Internships, design competitions, academic milestones, and national honors shaping my engineering path.
        </p>
      </div>

      {/* Experience Timeline */}
      <div>
        <h2 className="font-display text-2xl font-bold text-white mb-6 flex items-center gap-2.5">
          <Briefcase className="w-5 h-5" style={{ color: theme.secondary }} />{' '}
          Experience
        </h2>
        <div className="space-y-6 border-l border-white/15 pl-6 ml-2">
          {EXPERIENCE.map((item, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-6"
            >
              <span
                className="w-3 h-3 rounded-full absolute -left-[31px] top-7 border-2 border-[#07070b]"
                style={{ backgroundColor: theme.secondary }}
              />
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="font-display text-lg font-bold text-white">
                  {item.role}
                </h3>
                <span className="font-mono text-xs text-zinc-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {item.date}
                </span>
              </div>
              <p
                className="text-sm font-medium mb-3"
                style={{ color: theme.secondary }}
              >
                {item.org} ·{' '}
                <span className="text-zinc-400 font-normal">
                  {item.location}
                </span>
              </p>
              <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                {item.desc}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education Timeline */}
      <div>
        <h2 className="font-display text-2xl font-bold text-white mb-6 flex items-center gap-2.5">
          <GraduationCap
            className="w-5 h-5"
            style={{ color: theme.secondary }}
          />{' '}
          Education
        </h2>
        <div className="space-y-6 border-l border-white/15 pl-6 ml-2">
          {EDUCATION.map((item, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-6"
            >
              <span
                className="w-3 h-3 rounded-full absolute -left-[31px] top-7 border-2 border-[#07070b]"
                style={{ backgroundColor: theme.primary }}
              />
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="font-display text-lg font-bold text-white">
                  {item.role}
                </h3>
                <span className="font-mono text-xs text-zinc-400">
                  {item.date}
                </span>
              </div>
              <p
                className="text-sm font-medium mb-3"
                style={{ color: theme.secondary }}
              >
                {item.org} ·{' '}
                <span className="text-zinc-400 font-normal">
                  {item.location}
                </span>
              </p>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div>
        <h2 className="font-display text-2xl font-bold text-white mb-6 flex items-center gap-2.5">
          <Award className="w-5 h-5" style={{ color: theme.secondary }} />{' '}
          Honors & Achievements
        </h2>
        <div className="grid sm:grid-cols-2 gap-5">
          {ACHIEVEMENTS.map((a, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
            >
              <span
                className="font-mono text-xs"
                style={{ color: theme.secondary }}
              >
                {a.year}
              </span>
              <h3 className="font-display text-lg font-bold text-white mt-1 mb-1">
                {a.title}
              </h3>
              <p className="text-xs font-medium text-zinc-400 mb-2">{a.org}</p>
              <p className="text-sm text-zinc-300">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <CertificateCardSwap certificates={CERTIFICATIONS} theme={theme} />
    </section>
  );
}
