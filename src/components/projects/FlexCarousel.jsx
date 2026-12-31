import { ArrowUpRight } from 'lucide-react';

export function FlexCarousel({ projects, onSelectProject, theme }) {
  const duplicated = [...projects, ...projects];

  return (
    <div className="relative w-full overflow-hidden py-6 group">
      {/* Liquid-glass fading edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 z-10 bg-gradient-to-r from-[#07070b] via-[#07070b]/80 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 z-10 bg-gradient-to-l from-[#07070b] via-[#07070b]/80 to-transparent" />

      <div className="flex gap-6 w-max animate-marquee-slow group-hover:[animation-play-state:paused]">
        {duplicated.map((project, idx) => {
          const Icon = project.icon;
          return (
            <button
              key={`${project.id}-${idx}`}
              onClick={() => onSelectProject(project.id)}
              data-cursor="expand"
              className="project-card w-[300px] sm:w-[360px] text-left rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-4 transition-all duration-300 hover:-translate-y-2 hover:border-white/25 hover:bg-white/[0.06] flex-shrink-0"
            >
              <div
                className="project-card-art relative mb-4 flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-white/10 p-5"
                style={{
                  '--project-primary': theme.primary,
                  '--project-secondary': theme.secondary,
                  '--project-accent': theme.accent,
                }}
              >
                {project.image && (
                  <img
                    className="project-card-art__image"
                    src={project.image}
                    alt=""
                  />
                )}
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-black/40 backdrop-blur-md text-white/90 border border-white/10">
                    {project.category}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-end justify-between">
                  <div className="w-12 h-12 rounded-xl bg-black/30 backdrop-blur-md border border-white/15 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-mono text-xs text-white/70">{project.year}</span>
                </div>
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-1 flex items-center justify-between gap-2">
                <span className="truncate">{project.title}</span>
                {project.badge && (
                  <span
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-white/10 whitespace-nowrap"
                    style={{ color: theme.secondary, backgroundColor: `${theme.primary}1a` }}
                  >
                    {project.badge}
                  </span>
                )}
              </h3>
              <p className="text-sm text-zinc-400 line-clamp-2">{project.tagline}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
