import { useEffect } from 'react';

const GLOW_TARGET = 'button:not([disabled]), a.border-glow, [data-border-glow]';

export function BorderGlowEffect() {
  useEffect(() => {
    let activeTarget = null;

    const clearGlow = () => {
      if (activeTarget) {
        activeTarget.style.setProperty('--border-glow-opacity', '0');
        activeTarget = null;
      }
    };

    const handlePointerMove = (event) => {
      const target =
        event.target instanceof Element
          ? event.target.closest(GLOW_TARGET)
          : null;

      if (target !== activeTarget) clearGlow();
      activeTarget = target;
      if (!target) return;

      const rect = target.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const edgeDistance = Math.min(x, rect.width - x, y, rect.height - y);
      const intensity = Math.max(0, Math.min(1, 1 - edgeDistance / 72));

      target.style.setProperty('--border-glow-x', `${x}px`);
      target.style.setProperty('--border-glow-y', `${y}px`);
      target.style.setProperty('--border-glow-opacity', intensity.toFixed(2));
    };

    const handlePointerOut = (event) => {
      if (
        activeTarget &&
        !activeTarget.contains(event.relatedTarget)
      ) {
        clearGlow();
      }
    };

    document.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });
    document.addEventListener('pointerout', handlePointerOut);

    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerout', handlePointerOut);
      clearGlow();
    };
  }, []);

  return null;
}
