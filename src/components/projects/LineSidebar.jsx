import { useState } from 'react';

export function LineSidebar({ sections, activeId, onNavigate, theme }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <nav className="case-study-map sticky top-20 z-40 -mx-4 w-[calc(100%+2rem)] self-start border-b border-white/10 bg-[#07070b]/85 px-4 py-2 backdrop-blur-xl sm:-mx-6 sm:w-[calc(100%+3rem)] sm:px-6 lg:top-28 lg:mx-0 lg:max-h-[calc(100vh-8rem)] lg:w-56 lg:flex-shrink-0 lg:overflow-y-auto lg:border-0 lg:bg-transparent lg:px-0 lg:py-0 lg:pr-6 lg:backdrop-blur-none lg:[scrollbar-width:none] lg:[&::-webkit-scrollbar]:hidden">
      <p className="mb-3 hidden pl-4 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 lg:block">
        Case Study Map
      </p>
      <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
        {sections.map((section, idx) => {
          const isActive = activeId === section.id;
          const dist = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx);
          const lineWidth = isActive ? 32 : dist === 0 ? 28 : dist === 1 ? 18 : 10;

          return (
            <button
              key={section.id}
              onClick={() => onNavigate(section.id)}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              aria-current={isActive ? 'location' : undefined}
              className={`group flex shrink-0 items-center gap-2.5 rounded-full border px-3 py-2 text-left transition-all duration-200 lg:w-full lg:rounded-none lg:border-0 lg:px-0 lg:py-1.5 ${
                isActive
                  ? 'border-white/10 bg-white/[0.07] lg:bg-transparent'
                  : 'border-transparent bg-transparent'
              }`}
            >
              <span
                className="h-[2px] flex-shrink-0 rounded-full transition-all duration-200"
                style={{
                  width: `${lineWidth}px`,
                  backgroundColor: isActive
                    ? theme.secondary
                    : dist === 0
                    ? '#ffffff'
                    : 'rgba(255,255,255,0.2)',
                }}
              />
              <span
                className={`whitespace-nowrap text-xs transition-colors duration-200 ${
                  isActive
                    ? 'font-semibold text-white'
                    : dist === 0
                    ? 'text-zinc-200'
                    : 'text-zinc-400 lg:text-zinc-500'
                }`}
              >
                {section.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
