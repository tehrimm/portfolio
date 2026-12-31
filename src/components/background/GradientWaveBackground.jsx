import { useEffect, useRef } from 'react';

const LIGHT_PARTICLES = [
  { left: '12%', top: '18%', delay: '-2s' },
  { left: '26%', top: '72%', delay: '-8s' },
  { left: '39%', top: '34%', delay: '-5s' },
  { left: '54%', top: '82%', delay: '-11s' },
  { left: '68%', top: '21%', delay: '-4s' },
  { left: '77%', top: '57%', delay: '-9s' },
  { left: '89%', top: '32%', delay: '-6s' },
  { left: '93%', top: '78%', delay: '-1s' },
];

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
      <div className="atmosphere-wash atmosphere-wash--one" />
      <div className="atmosphere-wash atmosphere-wash--two" />
      <div className="atmosphere-wash atmosphere-wash--three" />
      <div className="atmosphere-wash atmosphere-wash--four" />
      <div className="atmosphere-rays" />

      <svg
        className="atmosphere-dapple"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        focusable="false"
      >
        <defs>
          <filter id="dapple-soft-edge" x="-25%" y="-25%" width="150%" height="150%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.018 0.026"
              numOctaves="2"
              seed="8"
              result="leaf-noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="leaf-noise"
              scale="22"
              xChannelSelector="R"
              yChannelSelector="G"
              result="soft-shape"
            />
            <feGaussianBlur in="soft-shape" stdDeviation="5" />
          </filter>
          <radialGradient id="dapple-light">
            <stop offset="0%" stopColor="var(--atmosphere-glint)" stopOpacity="0.6" />
            <stop offset="48%" stopColor="var(--atmosphere-two)" stopOpacity="0.38" />
            <stop offset="100%" stopColor="var(--atmosphere-one)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="dapple-cool">
            <stop offset="0%" stopColor="var(--atmosphere-accent)" stopOpacity="0.44" />
            <stop offset="55%" stopColor="var(--atmosphere-three)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="var(--atmosphere-one)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="dapple-shadow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#020207" stopOpacity="0.05" />
            <stop offset="55%" stopColor="#020207" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#020207" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        <g className="dapple-float dapple-float--one" filter="url(#dapple-soft-edge)">
          <path
            d="M66 141C118 87 188 104 212 143C244 192 208 234 164 242C112 251 69 227 53 196C42 175 47 161 66 141Z"
            fill="url(#dapple-light)"
          />
          <path
            d="M257 71C306 53 363 74 378 111C391 145 355 179 315 171C275 164 233 137 233 109C233 92 240 80 257 71Z"
            fill="url(#dapple-cool)"
          />
          <path
            d="M92 271C128 244 178 252 195 280C212 309 182 335 150 337C115 339 80 322 75 300C71 288 80 280 92 271Z"
            fill="url(#dapple-shadow)"
          />
        </g>

        <g className="dapple-float dapple-float--two" filter="url(#dapple-soft-edge)">
          <path
            d="M793 104C829 66 889 70 920 101C945 127 925 164 889 174C851 185 797 165 782 140C772 124 780 115 793 104Z"
            fill="url(#dapple-cool)"
          />
          <path
            d="M1034 178C1080 128 1146 131 1175 164C1201 194 1174 231 1138 243C1092 258 1043 237 1024 211C1014 197 1022 188 1034 178Z"
            fill="url(#dapple-light)"
          />
          <path
            d="M889 256C921 226 972 227 989 252C1007 279 981 308 949 311C917 315 881 296 878 277C875 268 880 262 889 256Z"
            fill="url(#dapple-shadow)"
          />
        </g>

        <g className="dapple-float dapple-float--three" filter="url(#dapple-soft-edge)">
          <path
            d="M314 473C357 426 424 431 449 464C470 493 444 530 406 541C365 554 316 535 298 508C286 491 299 483 314 473Z"
            fill="url(#dapple-cool)"
          />
          <path
            d="M536 571C575 526 642 521 673 551C703 581 677 621 637 632C592 645 542 622 525 599C513 583 523 577 536 571Z"
            fill="url(#dapple-light)"
          />
          <path
            d="M357 606C389 580 435 584 451 610C467 636 441 660 410 662C378 664 346 649 341 630C338 619 345 613 357 606Z"
            fill="url(#dapple-shadow)"
          />
        </g>

        <g className="dapple-float dapple-float--four" filter="url(#dapple-soft-edge)">
          <path
            d="M1123 485C1161 449 1221 453 1244 482C1266 510 1241 542 1206 550C1168 559 1123 541 1108 517C1099 503 1109 495 1123 485Z"
            fill="url(#dapple-light)"
          />
          <path
            d="M1285 631C1323 591 1384 598 1403 630C1421 660 1392 691 1355 697C1315 704 1274 680 1265 656C1260 643 1272 638 1285 631Z"
            fill="url(#dapple-cool)"
          />
          <path
            d="M1080 686C1114 655 1163 661 1178 687C1193 713 1168 739 1137 740C1105 741 1075 723 1070 704C1067 695 1072 691 1080 686Z"
            fill="url(#dapple-shadow)"
          />
        </g>
      </svg>

      <div className="atmosphere-cursor-glow" />
      <div className="atmosphere-grain" />
      {LIGHT_PARTICLES.map((particle) => (
        <span
          key={`${particle.left}-${particle.top}`}
          className="atmosphere-particle"
          style={{
            left: particle.left,
            top: particle.top,
            animationDelay: particle.delay,
          }}
        />
      ))}
      <div className="atmosphere-vignette" />
    </div>
  );
}
