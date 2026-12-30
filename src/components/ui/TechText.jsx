import { TECH_MARQUEE } from '../../data/profile';

export function TechText({ theme }) {
  const items = [...TECH_MARQUEE, ...TECH_MARQUEE, ...TECH_MARQUEE];

  return (
    <div className="w-full overflow-hidden border-y border-white/10 bg-black/30 py-5 select-none">
      <div className="flex items-center gap-10 w-max animate-marquee-fast">
        {items.map((tech, idx) => (
          <div key={`${tech}-${idx}`} className="flex items-center gap-10">
            <span className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white/80 hover:text-white transition-colors">
              {tech}
            </span>
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: theme.secondary }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
