import { useEffect, useRef } from 'react';

export function GradientWaveBackground({ theme }) {
  const backgroundRef = useRef(null);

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
        preserveAspectRatio="none"
        focusable="false"
      >
        <defs>
          <linearGradient id="wall-spectrum" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--atmosphere-one)" stopOpacity="0.08" />
            <stop offset="35%" stopColor="var(--atmosphere-glint)" stopOpacity="0.14" />
            <stop offset="70%" stopColor="var(--atmosphere-three)" stopOpacity="0.11" />
            <stop offset="100%" stopColor="var(--atmosphere-two)" stopOpacity="0.07" />
          </linearGradient>
          <linearGradient id="ridge-spectrum" x1="0%" y1="20%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="var(--atmosphere-one)" />
            <stop offset="24%" stopColor="var(--atmosphere-glint)" />
            <stop offset="53%" stopColor="var(--atmosphere-two)" />
            <stop offset="78%" stopColor="var(--atmosphere-three)" />
            <stop offset="100%" stopColor="var(--atmosphere-accent)" />
          </linearGradient>
          <linearGradient id="ridge-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#03030a" stopOpacity="0.08" />
            <stop offset="48%" stopColor="#020208" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#07070b" stopOpacity="0.02" />
          </linearGradient>
          <filter id="ridge-halo" x="-20%" y="-100%" width="140%" height="300%">
            <feGaussianBlur stdDeviation="11" />
          </filter>
          <filter id="ridge-softness" x="-10%" y="-20%" width="120%" height="140%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
        </defs>

        <rect width="1440" height="900" fill="url(#wall-spectrum)" />

        <g className="ridge-layer ridge-layer--one">
          <path
            d="M-110 255C61 183 126 86 274 111C400 132 443 264 587 245C725 226 742 93 883 76C1039 57 1085 227 1229 246C1361 263 1437 172 1550 150L1550 292C1407 318 1352 364 1215 337C1061 306 1016 164 884 174C758 183 728 312 583 330C418 351 372 207 255 213C123 219 71 328-110 389Z"
            fill="url(#ridge-shadow)"
            filter="url(#ridge-softness)"
          />
          <path
            d="M-110 255C61 183 126 86 274 111C400 132 443 264 587 245C725 226 742 93 883 76C1039 57 1085 227 1229 246C1361 263 1437 172 1550 150"
            fill="none"
            stroke="url(#ridge-spectrum)"
            strokeWidth="28"
            strokeLinecap="round"
            opacity="0.22"
            filter="url(#ridge-halo)"
          />
          <path
            d="M-110 255C61 183 126 86 274 111C400 132 443 264 587 245C725 226 742 93 883 76C1039 57 1085 227 1229 246C1361 263 1437 172 1550 150"
            fill="none"
            stroke="url(#ridge-spectrum)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.72"
          />
        </g>

        <g className="ridge-layer ridge-layer--two">
          <path
            d="M-120 525C56 460 153 353 294 380C434 407 456 545 600 539C751 532 799 386 929 392C1065 398 1101 539 1247 562C1370 581 1467 498 1554 478"
            fill="none"
            stroke="url(#ridge-spectrum)"
            strokeWidth="38"
            strokeLinecap="round"
            opacity="0.14"
            filter="url(#ridge-halo)"
          />
          <path
            d="M-120 525C56 460 153 353 294 380C434 407 456 545 600 539C751 532 799 386 929 392C1065 398 1101 539 1247 562C1370 581 1467 498 1554 478"
            fill="none"
            stroke="url(#ridge-shadow)"
            strokeWidth="16"
            strokeLinecap="round"
            opacity="0.62"
          />
          <path
            d="M-120 525C56 460 153 353 294 380C434 407 456 545 600 539C751 532 799 386 929 392C1065 398 1101 539 1247 562C1370 581 1467 498 1554 478"
            fill="none"
            stroke="url(#ridge-spectrum)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.6"
          />
        </g>

        <g className="ridge-layer ridge-layer--three">
          <path
            d="M-100 756C65 665 159 699 292 751C417 800 525 745 648 651C785 545 894 577 1007 673C1113 762 1235 790 1360 715C1439 667 1498 649 1550 665"
            fill="none"
            stroke="url(#ridge-spectrum)"
            strokeWidth="32"
            strokeLinecap="round"
            opacity="0.19"
            filter="url(#ridge-halo)"
          />
          <path
            d="M-100 756C65 665 159 699 292 751C417 800 525 745 648 651C785 545 894 577 1007 673C1113 762 1235 790 1360 715C1439 667 1498 649 1550 665"
            fill="none"
            stroke="url(#ridge-shadow)"
            strokeWidth="21"
            strokeLinecap="round"
            opacity="0.58"
          />
          <path
            d="M-100 756C65 665 159 699 292 751C417 800 525 745 648 651C785 545 894 577 1007 673C1113 762 1235 790 1360 715C1439 667 1498 649 1550 665"
            fill="none"
            stroke="url(#ridge-spectrum)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>

        <g className="ridge-layer ridge-layer--four">
          <path
            d="M-105 92C75 125 165 228 312 230C465 232 531 106 673 105C810 104 873 223 1012 235C1162 248 1285 144 1550 240"
            fill="none"
            stroke="url(#ridge-spectrum)"
            strokeWidth="15"
            strokeLinecap="round"
            opacity="0.14"
            filter="url(#ridge-halo)"
          />
          <path
            d="M-105 92C75 125 165 228 312 230C465 232 531 106 673 105C810 104 873 223 1012 235C1162 248 1285 144 1550 240"
            fill="none"
            stroke="url(#ridge-spectrum)"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.52"
          />
        </g>
      </svg>

      <div className="atmosphere-cursor-glow" />
      <div className="atmosphere-grain" />
      <div className="atmosphere-vignette" />
    </div>
  );
}
