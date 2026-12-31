import { useEffect, useRef } from 'react';

export function GradientWaveBackground({ theme }) {
  const backgroundRef = useRef(null);
  const outerFolds = Array.from({ length: 10 }, (_, index) => index);
  const innerFolds = Array.from({ length: 7 }, (_, index) => index);

  useEffect(() => {
    const background = backgroundRef.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!background || reduceMotion.matches || !finePointer.matches) return undefined;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frameId = 0;

    const animatePointer = () => {
      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;
      background.style.setProperty('--pointer-x', `${currentX}px`);
      background.style.setProperty('--pointer-y', `${currentY}px`);
      background.style.setProperty('--parallax-x', `${(currentX / window.innerWidth) * 14}px`);
      background.style.setProperty('--parallax-y', `${(currentY / window.innerHeight) * 12}px`);

      if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
        frameId = window.requestAnimationFrame(animatePointer);
      } else {
        frameId = 0;
      }
    };

    const handlePointerMove = (event) => {
      targetX = event.clientX - window.innerWidth / 2;
      targetY = event.clientY - window.innerHeight / 2;
      if (!frameId) frameId = window.requestAnimationFrame(animatePointer);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={backgroundRef}
      className="gradient-atmosphere fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#07070b]"
      style={{
        '--atmosphere-one': theme.wave1,
        '--atmosphere-two': theme.wave2,
        '--atmosphere-three': theme.wave3,
        '--atmosphere-glint': theme.secondary,
        '--atmosphere-accent': theme.accent,
      }}
      aria-hidden="true"
    >
      <svg
        className="atmosphere-ridges"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMin slice"
        focusable="false"
      >
        <defs>
          <linearGradient id="fold-spectrum" x1="0%" y1="0%" x2="100%" y2="25%">
            <stop offset="0%" stopColor="var(--atmosphere-one)" stopOpacity="0.12" />
            <stop offset="40%" stopColor="var(--atmosphere-glint)" stopOpacity="0.82" />
            <stop offset="62%" stopColor="var(--atmosphere-two)" stopOpacity="0.95" />
            <stop offset="78%" stopColor="var(--atmosphere-three)" stopOpacity="0.74" />
            <stop offset="100%" stopColor="var(--atmosphere-accent)" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="fold-fade" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#08070c" stopOpacity="0" />
            <stop offset="48%" stopColor="#08070c" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#08070c" stopOpacity="1" />
          </linearGradient>
          <radialGradient id="fold-haze" cx="54%" cy="28%" r="52%">
            <stop offset="0%" stopColor="var(--atmosphere-glint)" stopOpacity="0.24" />
            <stop offset="45%" stopColor="var(--atmosphere-one)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#08070c" stopOpacity="0" />
          </radialGradient>
          <filter id="fold-glow" x="-30%" y="-100%" width="160%" height="300%">
            <feGaussianBlur stdDeviation="13" />
          </filter>
          <filter id="fold-soft-glow" x="-30%" y="-100%" width="160%" height="300%">
            <feGaussianBlur stdDeviation="30" />
          </filter>
        </defs>

        <rect width="1440" height="900" fill="url(#fold-haze)" />
        <g className="ridge-layer ridge-layer--outer">
          {outerFolds.map((fold) => (
            <path
              key={`outer-${fold}`}
              className={fold === 4 ? 'ridge-lightning' : undefined}
              d="M-190 -110C165 -90 380 -5 570 111C713 198 777 339 872 361C940 377 926 314 869 249C740 102 580 -7 355 -150"
              transform={`translate(0 ${fold * 19 - 72})`}
              fill="none"
              stroke="url(#fold-spectrum)"
              strokeWidth="2.6"
              opacity={0.24 + (fold % 3) * 0.035}
            />
          ))}
          <path
            d="M-190 -110C165 -90 380 -5 570 111C713 198 777 339 872 361C940 377 926 314 869 249C740 102 580 -7 355 -150"
            fill="none"
            stroke="url(#fold-spectrum)"
            strokeWidth="42"
            opacity="0.34"
            filter="url(#fold-soft-glow)"
          />
        </g>
        <g className="ridge-layer ridge-layer--inner">
          {innerFolds.map((fold) => (
            <path
              key={`inner-${fold}`}
              d="M390 -170C638 -100 792 1 929 133C1038 238 1116 319 1191 319C1255 319 1249 275 1200 237C1092 153 1010 43 899 -132"
              transform={`translate(0 ${fold * 18 - 45})`}
              fill="none"
              stroke="url(#fold-spectrum)"
              strokeWidth="2.4"
              opacity={0.22 + (fold % 2) * 0.05}
            />
          ))}
          <path
            d="M390 -170C638 -100 792 1 929 133C1038 238 1116 319 1191 319C1255 319 1249 275 1200 237C1092 153 1010 43 899 -132"
            fill="none"
            stroke="url(#fold-spectrum)"
            strokeWidth="34"
            opacity="0.29"
            filter="url(#fold-glow)"
          />
        </g>
        <path
          d="M-190 -110C165 -90 380 -5 570 111C713 198 777 339 872 361C940 377 926 314 869 249C740 102 580 -7 355 -150"
          fill="none"
          stroke="url(#fold-spectrum)"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.96"
          className="ridge-highlight"
        />
        <rect width="1440" height="900" fill="url(#fold-fade)" />
        <ellipse
          className="fold-cursor-light"
          cx="720"
          cy="240"
          rx="390"
          ry="160"
          fill="var(--atmosphere-glint)"
          opacity="0.08"
        />
      </svg>

      <div className="atmosphere-cursor-glow" />
      <div className="atmosphere-grain" />
      <div className="atmosphere-vignette" />
    </div>
  );
}
