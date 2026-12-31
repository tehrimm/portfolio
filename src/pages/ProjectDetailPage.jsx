import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ExternalLink,
  Code2,
  FileText,
  ShoppingBag,
} from 'lucide-react';
import { LineSidebar } from '../components/projects/LineSidebar';
import { ProcessStepper } from '../components/projects/ProcessStepper';
import { TiltedGalleryCard } from '../components/projects/TiltedGalleryCard';
import { PROJECTS, CASE_STUDY_SECTIONS } from '../data/projects';

export function ProjectDetailPage({
  projectId,
  theme,
  onNavigate,
}) {
  const [activeSectionId, setActiveSectionId] = useState(
    CASE_STUDY_SECTIONS[0].id
  );
  const galleryTrackRef = useRef(null);
  const [galleryScrollState, setGalleryScrollState] = useState({
    canScrollBack: false,
    canScrollForward: false,
  });

  const activeProject = useMemo(
    () => PROJECTS.find((p) => p.id === projectId) || PROJECTS[0],
    [projectId]
  );
  const visibleSections = useMemo(
    () =>
      CASE_STUDY_SECTIONS.filter(
        (section) => section.id !== 'gallery' || activeProject.gallery.length > 0
      ),
    [activeProject]
  );

  const activeProjectIndex = PROJECTS.findIndex((p) => p.id === activeProject.id);
  const prevProject =
    PROJECTS[(activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(activeProjectIndex + 1) % PROJECTS.length];

  const HeroIcon = activeProject.icon;

  // Track active section while scrolling through the case study
  useEffect(() => {
    const handleScroll = () => {
      let current = CASE_STUDY_SECTIONS[0].id;
      for (const sec of visibleSections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) current = sec.id;
        }
      }
      setActiveSectionId(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [projectId, visibleSections]);

  useEffect(() => {
    const track = galleryTrackRef.current;
    if (!track) {
      setGalleryScrollState({ canScrollBack: false, canScrollForward: false });
      return undefined;
    }

    const updateScrollState = () => {
      setGalleryScrollState({
        canScrollBack: track.scrollLeft > 2,
        canScrollForward:
          track.scrollLeft + track.clientWidth < track.scrollWidth - 2,
      });
    };

    updateScrollState();
    track.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      track.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [activeProject.gallery.length, projectId]);

  const scrollGallery = (direction) => {
    const track = galleryTrackRef.current;
    if (!track) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 animate-fade-in">
      {/* Back link */}
      <button
        onClick={() => onNavigate('projects')}
        className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Projects
      </button>

      {/* Title & Hero Banner */}
      <div className="mb-12">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span
            className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider border border-white/10"
            style={{ color: theme.secondary, backgroundColor: `${theme.primary}1f` }}
          >
            {activeProject.category}
          </span>
          <span className="font-mono text-xs text-zinc-500">
            {activeProject.year}
          </span>
          {activeProject.badge && (
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-white/5 border border-white/10 text-zinc-300">
              {activeProject.badge}
            </span>
          )}
        </div>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
          {activeProject.title}
        </h1>
        <p className="text-base sm:text-lg text-zinc-400 max-w-3xl leading-relaxed">
          {activeProject.intro}
        </p>

        {/* Hero Visual Showcase */}
        <div
          className={`mt-8 h-64 sm:h-80 lg:h-96 rounded-3xl border border-white/10 ${
            activeProject.image
              ? 'bg-[#17131a]'
              : `bg-gradient-to-br ${activeProject.heroGradient}`
          } flex items-center justify-center relative overflow-hidden p-8`}
        >
          {activeProject.image ? (
            <>
              <img
                src={activeProject.image}
                alt={`${activeProject.title} mobile app interface showcase`}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
            </>
          ) : (
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-black/30 backdrop-blur-xl border border-white/20 flex items-center justify-center shadow-2xl">
              <HeroIcon className="w-12 h-12 sm:w-14 sm:h-14 text-white" />
            </div>
          )}
          <span className="absolute bottom-5 right-6 font-mono text-xs text-white/60">
            Case Study · {activeProject.year}
          </span>
        </div>
      </div>

      {/* Layout with Sticky Line Sidebar */}
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-12">
        <LineSidebar
          sections={visibleSections}
          activeId={activeSectionId}
          onNavigate={(id) => {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          theme={theme}
        />

        <div className="flex-1 space-y-16 min-w-0">
          <section id="overview" className="scroll-mt-36">
            <h2 className="font-display text-2xl font-bold text-white mb-3">
              Overview
            </h2>
            <p className="text-zinc-300 leading-relaxed">
              {activeProject.overview}
            </p>
          </section>

          <section id="problem" className="scroll-mt-36 grid sm:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <h3 className="font-display text-lg font-bold text-white mb-2">
                Problem Statement
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {activeProject.problem}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <h3 className="font-display text-lg font-bold text-white mb-3">
                Objectives
              </h3>
              <ul className="space-y-2 text-sm text-zinc-300">
                {activeProject.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                      style={{ backgroundColor: theme.secondary }}
                    />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="role" className="scroll-mt-36 space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-white mb-2">
                My Role & Responsibilities
              </h2>
              <p className="text-zinc-300 leading-relaxed">
                {activeProject.role}
              </p>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg font-mono text-xs border border-white/10 bg-white/[0.04] text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section id="features" className="scroll-mt-36">
            <h2 className="font-display text-2xl font-bold text-white mb-5">
              Main Features
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {activeProject.features.map((f, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
                >
                  <h3 className="font-display font-semibold text-white mb-1.5">
                    {f.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {activeProject.gallery.length > 0 && (
            <section id="gallery" className="scroll-mt-36">
              <h2 className="font-display text-2xl font-bold text-white mb-5">
                Showcase Gallery
              </h2>
              <div
                className="gallery-carousel"
                role="region"
                aria-roledescription="carousel"
                aria-label={`${activeProject.title} showcase gallery`}
              >
                <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                  <p className="max-w-xl text-sm text-zinc-400">
                    Hover to tilt; click or tap a card to flip between the hi-fi screen and its lo-fi wireframe.
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => scrollGallery(-1)}
                      disabled={!galleryScrollState.canScrollBack}
                      aria-label="Scroll gallery backward"
                      aria-controls={`gallery-track-${activeProject.id}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollGallery(1)}
                      disabled={!galleryScrollState.canScrollForward}
                      aria-label="Scroll gallery forward"
                      aria-controls={`gallery-track-${activeProject.id}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div
                  id={`gallery-track-${activeProject.id}`}
                  ref={galleryTrackRef}
                  className="gallery-carousel__track flex gap-5 overflow-x-auto pb-5"
                  role="list"
                  tabIndex={0}
                  aria-label="Project screens"
                >
                  {activeProject.gallery.map((item) => (
                    item.hifi && item.wireframe ? (
                      <TiltedGalleryCard
                        key={item.label}
                        item={item}
                        orientation={activeProject.galleryOrientation}
                      />
                    ) : (
                      <article
                        key={item.label}
                        className={`gallery-carousel__slide rounded-2xl border border-white/10 bg-gradient-to-br ${item.accent} flex h-44 flex-col justify-end p-5`}
                        role="listitem"
                      >
                        <p className="font-display font-semibold text-white">
                          {item.label}
                        </p>
                        <p className="text-xs text-white/75">{item.desc}</p>
                      </article>
                    )
                  ))}
                </div>
              </div>
            </section>
          )}

          <section id="process" className="scroll-mt-36">
            <h2 className="font-display text-2xl font-bold text-white mb-2">
              Development Process
            </h2>
            <p className="text-sm text-zinc-400 mb-5">
              Click each stage to explore the workflow.
            </p>
            <ProcessStepper steps={activeProject.process} theme={theme} />
          </section>

          <section id="challenges" className="scroll-mt-36">
            <h2 className="font-display text-2xl font-bold text-white mb-5">
              Challenges & Solutions
            </h2>
            <div className="space-y-4">
              {activeProject.challenges.map((c, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 grid sm:grid-cols-2 gap-4"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase text-rose-400 mb-1">
                      Challenge
                    </p>
                    <p className="text-sm text-zinc-200">{c.challenge}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase text-emerald-400 mb-1">
                      Solution
                    </p>
                    <p className="text-sm text-zinc-300">{c.solution}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="lessons" className="scroll-mt-36">
            <h2 className="font-display text-2xl font-bold text-white mb-4">
              Lessons Learned
            </h2>
            <ul className="space-y-3">
              {activeProject.lessons.map((lesson, i) => (
                <li
                  key={i}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-4 text-sm text-zinc-300 flex items-start gap-3"
                >
                  <Sparkles
                    className="w-4 h-4 mt-0.5 flex-shrink-0"
                    style={{ color: theme.secondary }}
                  />
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="resources" className="scroll-mt-36">
            <h2 className="font-display text-2xl font-bold text-white mb-4">
              Project Resources
            </h2>
            {activeProject.resources.status && (
              <p className="mb-4 max-w-3xl rounded-xl border border-amber-300/15 bg-amber-300/[0.04] p-4 text-sm leading-6 text-zinc-300">
                {activeProject.resources.status}
              </p>
            )}
            <div className="flex flex-wrap gap-3">
              {!activeProject.resources.live &&
                !activeProject.resources.source &&
                !activeProject.resources.documentation &&
                !activeProject.resources.playStore &&
                !activeProject.resources.status && (
                <p className="text-sm text-zinc-400">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              )}
              {activeProject.resources.live && (
                <a
                  href={activeProject.resources.live}
                  target="_blank"
                  rel="noreferrer"
                  className="border-glow inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white"
                  style={{ backgroundColor: theme.primary }}
                >
                  <ExternalLink className="w-4 h-4" /> Open Web App
                </a>
              )}
              {activeProject.resources.source && (
                <a
                  href={activeProject.resources.source}
                  target="_blank"
                  rel="noreferrer"
                  className="border-glow inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white border border-white/15 bg-white/[0.04] hover:bg-white/[0.1]"
                >
                  <Code2 className="w-4 h-4" /> View Source Code
                </a>
              )}
              {activeProject.resources.documentation && (
                <a
                  href={activeProject.resources.documentation}
                  target="_blank"
                  rel="noreferrer"
                  className="border-glow inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white border border-white/15 bg-white/[0.04] hover:bg-white/[0.1]"
                >
                  <FileText className="w-4 h-4" /> Read Documentation
                </a>
              )}
              {activeProject.resources.playStore && (
                <a
                  href={activeProject.resources.playStore}
                  target="_blank"
                  rel="noreferrer"
                  className="border-glow inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white border border-white/15 bg-white/[0.04] hover:bg-white/[0.1]"
                >
                  <ShoppingBag className="w-4 h-4" /> Google Play Listing
                </a>
              )}
            </div>
          </section>

          {/* Previous / Next Project Navigation */}
          <div className="pt-10 border-t border-white/10 grid sm:grid-cols-2 gap-4">
            <button
              onClick={() => onNavigate('project', prevProject.id)}
              className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-left transition-all"
            >
              <p className="font-mono text-[10px] uppercase text-zinc-500 flex items-center gap-1 mb-1">
                <ArrowLeft className="w-3 h-3" /> Previous Project
              </p>
              <p className="font-display font-bold text-white">
                {prevProject.title}
              </p>
            </button>
            <button
              onClick={() => onNavigate('project', nextProject.id)}
              className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-right transition-all"
            >
              <p className="font-mono text-[10px] uppercase text-zinc-500 flex items-center justify-end gap-1 mb-1">
                Next Project <ArrowRight className="w-3 h-3" />
              </p>
              <p className="font-display font-bold text-white">
                {nextProject.title}
              </p>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
