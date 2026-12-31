import { useState } from 'react';

export function TiltedGalleryCard({ item, orientation = 'portrait' }) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0, pointerX: 50, pointerY: 50 });
  const isLandscape = orientation === 'landscape';

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const pointerX = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const pointerY = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));

    setTilt({
      x: (0.5 - pointerY) * 10,
      y: (pointerX - 0.5) * 12,
      pointerX: pointerX * 100,
      pointerY: pointerY * 100,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0, pointerX: 50, pointerY: 50 });
  };

  return (
    <article
      className={`tilted-gallery-item${isLandscape ? ' tilted-gallery-item--landscape' : ''}`}
      role="listitem"
    >
      <button
        type="button"
        className={`tilted-gallery-card${isLandscape ? ' tilted-gallery-card--landscape' : ''}${flipped ? ' tilted-gallery-card--flipped' : ''}`}
        style={{
          '--card-tilt-x': `${tilt.x}deg`,
          '--card-tilt-y': `${tilt.y}deg`,
          '--card-glare-x': `${tilt.pointerX}%`,
          '--card-glare-y': `${tilt.pointerY}%`,
        }}
        onClick={() => setFlipped((current) => !current)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label={`${item.label}: showing ${flipped ? 'lo-fi wireframe' : 'high-fidelity design'}. Activate to show ${flipped ? 'high-fidelity design' : 'lo-fi wireframe'}.`}
        aria-pressed={flipped}
      >
        <span className="tilted-gallery-card__floating-layer" aria-hidden="true" />
        <span className="tilted-gallery-card__surface">
          <span
            className="tilted-gallery-card__face tilted-gallery-card__face--front"
            aria-hidden={flipped}
          >
            <img
              src={item.hifi}
              alt=""
              className="tilted-gallery-card__image"
              loading="lazy"
              decoding="async"
            />
            <span className="tilted-gallery-card__badge">HI-FI DESIGN</span>
          </span>
          <span
            className="tilted-gallery-card__face tilted-gallery-card__face--back"
            aria-hidden={!flipped}
          >
            <img
              src={item.wireframe}
              alt=""
              className="tilted-gallery-card__image"
              loading="lazy"
              decoding="async"
            />
            <span className="tilted-gallery-card__badge">LO-FI WIREFRAME</span>
          </span>
        </span>
        <span className="tilted-gallery-card__glare" aria-hidden="true" />
        <span className="tilted-gallery-card__sheen" aria-hidden="true" />
        <span className="tilted-gallery-card__flip-hint" aria-hidden="true">
          {flipped ? 'Tap to view hi-fi' : 'Tap to view wireframe'}
        </span>
      </button>
      <div className="tilted-gallery-item__caption">
        <h3 className="font-display font-semibold text-white">{item.label}</h3>
        <p className="text-xs leading-relaxed text-zinc-400">{item.desc}</p>
      </div>
    </article>
  );
}
