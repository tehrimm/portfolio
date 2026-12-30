import { useState } from 'react';

export function LineSidebar({ sections, activeId, onNavigate, theme }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <nav className="sticky top-28 hidden lg:flex flex-col gap-1 pr-6 w-56 flex-shrink-0">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-3 pl-4">
        Case Study Map
      </p>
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
            className="flex items-center gap-3 py-1.5 text-left group transition-all duration-200"
          >
            <span
              className="h-[2px] rounded-full transition-all duration-200"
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
              className={`text-xs transition-colors duration-200 ${
                isActive
                  ? 'text-white font-semibold'
                  : dist === 0
                  ? 'text-zinc-200'
                  : 'text-zinc-500'
              }`}
            >
              {section.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
