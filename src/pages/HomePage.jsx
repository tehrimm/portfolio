import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronRight,
  FileText,
  Cpu,
  Terminal,
  Award,
  Check,
  Copy,
} from 'lucide-react';
import { LanyardBadge } from '../components/ui/LanyardBadge';
import TechTextEffect from '../components/ui/TechTextEffect';
import { FlexCarousel } from '../components/projects/FlexCarousel';
import { ProjectCard } from '../components/projects/ProjectCard';
import { RedStringOfFate } from '../components/ui/RedStringOfFate';
import { FoldSend } from '../components/ui/FoldSend';
import { MarbledInkType } from '../components/ui/MarbledInkType';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projects';
import { PROFILE, SKILLS } from '../data/profile';

const HERO_PHRASES = [
  { prefix: 'Building ', highlight: 'thoughtful', suffix: ' software for real-world impact.' },
  { prefix: 'Designing ', highlight: 'intuitive', suffix: ' experiences people love to use.' },
  { prefix: 'Turning ', highlight: 'bold', suffix: ' ideas into useful digital products.' },
];

export function HomePage({
  theme,
  onNavigate,
  onOpenResume,
  copiedEmail,
  onCopyEmail,
}) {
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const phrase = HERO_PHRASES[phraseIndex];
  const fullPhrase = `${phrase.prefix}${phrase.highlight}${phrase.suffix}`;

  useEffect(() => {
    const isComplete = typedText === fullPhrase;
    const isEmpty = typedText.length === 0;
    const delay = isDeleting ? (isEmpty ? 400 : 35) : isComplete ? 1400 : 65;
    const timeout = window.setTimeout(() => {
      if (!isDeleting) {
        if (isComplete) {
          setIsDeleting(true);
          return;
        }
        setTypedText(fullPhrase.slice(0, typedText.length + 1));
        return;
      }

      if (isEmpty) {
        setIsDeleting(false);
        setPhraseIndex((index) => (index + 1) % HERO_PHRASES.length);
        return;
      }
      setTypedText((current) => current.slice(0, -1));
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [fullPhrase, isDeleting, typedText]);

  const featuredProjects = useMemo(
    () => PROJECTS.filter((p) => p.featured),
    []
  );

  const filteredProjects = useMemo(
    () =>
      PROJECTS.filter(
        (p) => categoryFilter === 'All' || p.category === categoryFilter
      ),
    [categoryFilter]
  );
  const visiblePrefix = typedText.slice(0, phrase.prefix.length);
  const highlightStart = phrase.prefix.length;
  const highlightEnd = highlightStart + phrase.highlight.length;
  const visibleHighlight = typedText.slice(highlightStart, highlightEnd);
  const visibleSuffix = typedText.slice(highlightEnd);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 lg:pt-8 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Typography Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md text-xs text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for Opportunities · Islamabad, PK
            </div>

            <h1
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05]"
              aria-label={fullPhrase}
            >
              <span aria-hidden="true">
                {visiblePrefix}
                <span
                  className="select-none text-transparent bg-clip-text"
                  style={{
                    backgroundImage: `linear-gradient(120deg, ${theme.secondary}, ${theme.primary}, ${theme.accent})`,
                  }}
                >
                  {visibleHighlight}
                </span>
                {visibleSuffix}
                <span
                  className="ml-1 inline-block h-[0.78em] w-[0.065em] animate-pulse bg-current align-[-0.08em]"
                  aria-hidden="true"
                />
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Hi, I&apos;m <strong className="text-white">{PROFILE.name}</strong> — a software engineer and UI/UX designer focused on thoughtful digital products, on-device AI, and human-centered design.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-display font-semibold text-sm text-white transition-all duration-300 hover:scale-[1.03] shadow-lg"
                style={{
                  backgroundColor: theme.primary,
                  boxShadow: `0 12px 32px -10px ${theme.glow}`,
                }}
              >
                Explore My Work
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-display font-semibold text-sm text-white border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] backdrop-blur-md transition-all"
              >
                Get in Touch
              </button>
            </div>

            {/* Quick metrics row */}
            <div
              className="flex flex-wrap items-start gap-x-8 gap-y-4 max-w-md mx-auto lg:mx-0 pt-6 border-t border-white/10"
            >
              <div>
                <p className="font-display text-2xl font-bold text-white">1</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Project Case Study
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white">2nd Place</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  National SE · 2022
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white">2026</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  BS Software Eng.
                </p>
              </div>
            </div>
          </div>

          {/* Right Lanyard Photo Badge Column */}
          <div className="lg:col-span-5 flex justify-center">
            <LanyardBadge theme={theme} />
          </div>
        </div>
      </section>

      {/* Featured Projects Flex Carousel */}
      <section className="py-14 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="w-full md:w-[32rem]">
            <p
              className="font-mono text-xs uppercase tracking-[0.2em] mb-2"
              style={{ color: theme.secondary }}
            >
              Selected Showcase
            </p>
            <h2 className="w-full h-14 sm:h-16 font-display text-3xl sm:text-4xl font-bold text-white">
              <TechTextEffect
                text="Featured Projects"
                fontWeight={700}
                accentColor={theme.secondary}
                align="left"
                className="-translate-x-[5%]"
              />
            </h2>
          </div>
          <p className="text-xs font-mono text-zinc-500">
            Hover to pause · Click any card for full case study
          </p>
        </div>
        <FlexCarousel
          projects={featuredProjects}
          onSelectProject={(id) => onNavigate('project', id)}
          theme={theme}
        />
      </section>

      {/* Browse All Projects Grid + Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="w-full md:w-[32rem]">
            <p
              className="font-mono text-xs uppercase tracking-[0.2em] mb-2"
              style={{ color: theme.secondary }}
            >
              Project Archive
            </p>
            <h2 className="w-full h-14 sm:h-16 font-display text-3xl sm:text-4xl font-bold text-white">
              <TechTextEffect
                text="Explore by Discipline"
                fontWeight={700}
                accentColor={theme.secondary}
                align="left"
                className="-translate-x-[5%]"
              />
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    active
                      ? 'text-white border-transparent'
                      : 'text-zinc-400 border-white/10 bg-white/[0.02] hover:text-white'
                  }`}
                  style={active ? { backgroundColor: theme.primary } : undefined}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              theme={theme}
              onSelect={(id) => onNavigate('project', id)}
            />
          ))}
        </div>
      </section>

      {/* About Snapshot + Bento Skills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-md p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p
              className="font-mono text-xs uppercase tracking-[0.2em]"
              style={{ color: theme.secondary }}
            >
              About Me
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              Engineering precision meets visual craft.
            </h2>
            <p className="text-zinc-400 leading-relaxed text-sm sm:text-base">
              I enjoy turning complex technical challenges—like running real-time TensorFlow Lite inference inside Flutter or architecting MVC databases—into calm, intuitive digital experiences.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white border border-white/15 bg-white/[0.05] hover:bg-white/[0.1]"
              >
                More About Me <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white"
                style={{ backgroundColor: theme.primary }}
              >
                <FileText className="w-4 h-4" /> Resume
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
              <Cpu className="w-5 h-5 mb-3" style={{ color: theme.secondary }} />
              <h3 className="font-display font-semibold text-white mb-2">
                Languages
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {SKILLS.Languages.map((s) => (
                  <span
                    key={s}
                    className="text-xs font-mono px-2 py-1 rounded bg-white/5 text-zinc-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
              <Terminal
                className="w-5 h-5 mb-3"
                style={{ color: theme.secondary }}
              />
              <h3 className="font-display font-semibold text-white mb-2">
                Frameworks
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {SKILLS['Frameworks & Tools'].slice(0, 6).map((s) => (
                  <span
                    key={s}
                    className="text-xs font-mono px-2 py-1 rounded bg-white/5 text-zinc-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="sm:col-span-2 rounded-2xl border border-white/10 bg-black/30 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <Award
                  className="w-5 h-5 mb-2"
                  style={{ color: theme.secondary }}
                />
                <h3 className="font-display font-semibold text-white">
                  Certifications & Honors
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Google UX Design · Google Project Management · Runner-up, All Pakistan National Software Engineering Competition (2022)
                </p>
              </div>
              <button
                onClick={() => onNavigate('experience')}
                className="text-xs font-mono flex items-center gap-1 hover:underline"
                style={{ color: theme.secondary }}
              >
                View Timeline <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Red String of Fate Contact Section */}
      <section className="relative mt-8 overflow-hidden py-24 lg:flex lg:h-[calc(100svh-6rem)] lg:aspect-auto lg:items-center">
        <RedStringOfFate variant="home" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="rounded-3xl border border-[#ff2a4b]/25 bg-[#0c0c12]/55 backdrop-blur-xl p-8 sm:p-12 shadow-[0_0_60px_-20px_rgba(255,42,75,0.3)]">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff2a4b] mb-3">
            
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mb-4">
              <MarbledInkType
                theme={theme}
                lines={["Let's build something", 'memorable together.']}
                fontSize={68}
                viewBoxHeight={168}
                className="marbled-ink-type--cta block mx-auto"
              />
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto mb-8">
              Open to software engineering roles, UI/UX design collaborations, and creative digital projects.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <FoldSend
                label="Send a Message"
                onSend={() => onNavigate('contact')}
              />
              <button
                onClick={onCopyEmail}
                className="inline-flex items-center gap-2 h-14 px-6 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-sm font-mono text-zinc-200 w-full sm:w-auto justify-center"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" /> Email Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" /> Copy Email
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
