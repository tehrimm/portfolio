import { ArrowUpRight } from 'lucide-react';

export function ProjectCard({ project, onSelect, theme }) {
  const Icon = project.icon;

  return (
    <button
      onClick={() => onSelect(project.id)}
      data-cursor="expand"
      className="project-card group text-left rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:bg-white/[0.06] flex flex-col h-full"
    >
      <div
        className="project-card-art relative mb-4 flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-white/10 p-4"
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
          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-black/40 backdrop-blur-md text-white border border-white/10">
            {project.category}
          </span>
          <span className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white transition-transform group-hover:rotate-12">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
        <div className="flex items-end justify-between">
          <div className="w-11 h-11 rounded-xl bg-black/30 backdrop-blur-md border border-white/15 flex items-center justify-center">
            <Icon className="w-5 h-5 text-white" />
          </div>
          <span className="font-mono text-xs text-white/75">{project.year}</span>
        </div>
      </div>

      <div className="flex items-start justify-between gap-2 mb-1.5">
        <h3 className="font-display text-lg font-bold text-white group-hover:text-white">
          {project.title}
        </h3>
        {project.badge && (
          <span
            className="text-[9px] font-mono uppercase px-2 py-0.5 rounded-full border border-white/10 whitespace-nowrap"
            style={{ color: theme.secondary, backgroundColor: `${theme.primary}1a` }}
          >
            {project.badge}
          </span>
        )}
      </div>
      <p className="text-sm text-zinc-400 mb-4 flex-1">{project.tagline}</p>

      <div className="flex flex-wrap gap-1.5 mt-auto">
        {project.stack.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-zinc-300"
          >
            {tech}
          </span>
        ))}
        {project.stack.length > 3 && (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md text-zinc-500">
            +{project.stack.length - 3}
          </span>
        )}
      </div>
    </button>
  );
}
