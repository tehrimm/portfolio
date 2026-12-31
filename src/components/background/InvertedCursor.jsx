import { useState, useEffect } from 'react';

export function InvertedCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    const touchDevice =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0);
    setIsTouch(touchDevice);
    if (touchDevice) return;

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target;
      const isInteractive = target.closest(
        'a, button, input, textarea, [data-cursor="expand"]'
      );
      setHovering(Boolean(isInteractive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (isTouch) return null;

  const cursorSize = hovering ? 84 : 34;

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-white mix-blend-difference transition-transform duration-150 ease-out will-change-transform hidden md:block"
      style={{
        width: cursorSize,
        height: cursorSize,
        opacity: visible ? 1 : 0,
        transform: `translate(${pos.x - cursorSize / 2}px, ${pos.y - cursorSize / 2}px)`,
      }}
    />
  );
}
