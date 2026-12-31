import { useRef } from 'react';
import './MarbledInkType.css';

export function MarbledInkType({
  children,
  theme,
  lines = [children],
  fontSize = 92,
  viewBoxHeight = 144,
  className = '',
}) {
  const turbulenceRef = useRef(null);
  const displacementRef = useRef(null);
  const lineGap = fontSize * 1.1;
  const contentHeight = fontSize + lineGap * (lines.length - 1);
  const firstLineY =
    lines.length === 1
      ? viewBoxHeight * 0.75
      : (viewBoxHeight - contentHeight) / 2 + fontSize * 0.82;

  const stir = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const movement = Math.min(1, Math.hypot(event.movementX, event.movementY) / 24);

    turbulenceRef.current?.setAttribute(
      'baseFrequency',
      `${0.002 + x * 0.005} ${0.01 + y * 0.014}`,
    );
    displacementRef.current?.setAttribute('scale', `${52 + movement * 28}`);
  };

  const settle = () => {
    turbulenceRef.current?.setAttribute('baseFrequency', '0.002 0.01');
    displacementRef.current?.setAttribute('scale', '52');
  };

  return (
    <>
      <span className="sr-only">{lines.join(' ')}</span>
      <svg
        aria-hidden="true"
        focusable="false"
        className={`marbled-ink-type ${className}`}
        viewBox={`0 0 720 ${viewBoxHeight}`}
        onPointerMove={stir}
        onPointerLeave={settle}
      >
        <defs>
          <filter
            id="contact-marble-flow"
            x="-12%"
            y="-30%"
            width="124%"
            height="160%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              ref={turbulenceRef}
              type="turbulence"
              baseFrequency="0.002 0.01"
              numOctaves="1"
              seed="8"
              result="flow"
            />
            <feDisplacementMap
              ref={displacementRef}
              in="SourceGraphic"
              in2="flow"
              scale="52"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <mask id="contact-marble-letter-mask" maskUnits="userSpaceOnUse">
            <rect width="720" height={viewBoxHeight} fill="black" />
            <text
              x="360"
              fill="white"
              fontFamily="Space Grotesk, sans-serif"
              fontSize={fontSize}
              fontWeight="800"
              letterSpacing="-4"
              textAnchor="middle"
            >
              {lines.map((line, index) => (
                <tspan key={`${line}-${index}`} x="360" y={firstLineY + index * lineGap}>
                  {line}
                </tspan>
              ))}
            </text>
          </mask>
        </defs>
        <g filter="url(#contact-marble-flow)" mask="url(#contact-marble-letter-mask)">
          <rect width="720" height={viewBoxHeight} fill="#f8f7ff" />
          <rect
            width="720"
            height={viewBoxHeight}
            fill={theme.secondary}
            fillOpacity="0.16"
          />
          <path
            d="M-30 20C45 70 100 12 168 41S245 114 305 78C359 45 352 12 411 24S479 98 539 75C597 53 626-4 750 39"
            fill="none"
            stroke={theme.primary}
            strokeOpacity="0.56"
            strokeWidth="13"
          />
          <path
            d="M-34 34C46 82 101 26 169 55S245 127 306 92C360 60 355 27 412 39S481 111 541 89C601 66 630 10 748 53"
            fill="none"
            stroke={theme.secondary}
            strokeOpacity="0.94"
            strokeWidth="4"
          />
          <path
            d="M-40 112C35 62 100 137 163 103S242 42 300 65C359 89 399 142 462 109S568 38 621 61 695 115 758 80"
            fill="none"
            stroke={theme.wave1}
            strokeOpacity="0.62"
            strokeWidth="9"
          />
          <path
            d="M-32 124C42 78 102 151 165 117S244 57 301 79C360 103 400 155 464 123S570 53 622 76 696 129 752 95"
            fill="none"
            stroke={theme.accent}
            strokeOpacity="0.78"
            strokeWidth="3"
          />
          <path
            d="M105 145C150 120 159 56 216 55S297 119 346 103C398 87 420 41 469 45S538 109 582 98 648 53 716 77"
            fill="none"
            stroke={theme.secondary}
            strokeOpacity="0.68"
            strokeWidth="6"
          />
          <path
            d="M216 55C235 41 238 17 258 2M469 45C490 31 497 14 506-3M346 103C363 118 368 137 389 148"
            fill="none"
            stroke={theme.primary}
            strokeOpacity="0.58"
            strokeWidth="2.5"
          />
        </g>
        <text
          x="360"
          fill="none"
          stroke={theme.secondary}
          strokeOpacity="0.7"
          strokeWidth="1.2"
          fontFamily="Space Grotesk, sans-serif"
          fontSize={fontSize}
          fontWeight="800"
          letterSpacing="-4"
          textAnchor="middle"
        >
          {lines.map((line, index) => (
            <tspan key={`${line}-${index}`} x="360" y={firstLineY + index * lineGap}>
              {line}
            </tspan>
          ))}
        </text>
      </svg>
    </>
  );
}
