import { useCallback, useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { PROFILE } from '../../data/profile';
import faceImage from '../../../face.jpeg';

export function LanyardBadge({ theme }) {
  const cardRef = useRef(null);
  const dragRef = useRef(null);
  const swingControls = useRef([]);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotation = useMotionValue(0);
  const prefersReducedMotion = useReducedMotion();
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const strapPath = `M 142.5 6 C ${142.5 + dragOffset.x * 0.08} 44, ${142.5 + dragOffset.x * 0.72} ${70 + dragOffset.y * 0.55}, ${142.5 + dragOffset.x} ${120 + dragOffset.y}`;

  const startIdleSwing = useCallback(() => {
    swingControls.current.forEach((control) => control.stop());
    if (prefersReducedMotion) {
      rotation.set(0);
      return;
    }

    const startRotation = rotation.get();
    swingControls.current = [
      animate(rotation, [startRotation, 2.5, -2.5, startRotation], {
        duration: 4.2,
        ease: 'easeInOut',
        times: [0, 0.25, 0.75, 1],
        repeat: Infinity,
      }),
    ];
  }, [prefersReducedMotion, rotation]);

  useEffect(() => {
    startIdleSwing();
    return () => {
      swingControls.current.forEach((control) => control.stop());
    };
  }, [startIdleSwing]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 16, ry: x * 18 });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  const handlePointerDown = (event) => {
    swingControls.current.forEach((control) => control.stop());
    swingControls.current = [];
    rotation.stop();
    x.stop();
    y.stop();
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: x.get(),
      originY: y.get(),
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const nextX = Math.min(120, Math.max(-120, drag.originX + event.clientX - drag.startX));
    const nextY = Math.min(120, Math.max(-80, drag.originY + event.clientY - drag.startY));
    x.set(nextX);
    y.set(nextY);
    setDragOffset({ x: nextX, y: nextY });
  };

  const handlePointerUp = (event) => {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    dragRef.current = null;
    let completed = 0;
    const resumeSwing = () => {
      completed += 1;
      if (completed === 3) startIdleSwing();
    };
    const syncStrap = () => setDragOffset({ x: x.get(), y: y.get() });
    animate(x, 0, {
      type: 'spring',
      stiffness: 120,
      damping: 14,
      onUpdate: syncStrap,
      onComplete: resumeSwing,
    });
    animate(y, 0, {
      type: 'spring',
      stiffness: 120,
      damping: 14,
      onUpdate: syncStrap,
      onComplete: resumeSwing,
    });
    animate(rotation, 0, {
      type: 'spring',
      stiffness: 120,
      damping: 14,
      onComplete: resumeSwing,
    });
  };

  return (
    <div className="relative flex w-[260px] flex-col items-center select-none pt-0 sm:w-[285px]">
      {/* Anchor ring */}
      <div className="w-3 h-3 rounded-full bg-zinc-400 shadow-inner z-20 -mb-1" />

      <svg
        className="pointer-events-none absolute left-0 top-0 z-0 h-[280px] w-full overflow-visible"
        viewBox="0 0 285 280"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={strapPath} fill="none" stroke="#08070c" strokeWidth="32" opacity="0.85" />
        <path
          d={strapPath}
          fill="none"
          stroke={theme.primary}
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          d={strapPath}
          fill="none"
          stroke={theme.secondary}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.75"
        />
      </svg>

      <div className="relative z-10 flex w-full flex-col items-center">
        <div className="h-28 w-7" />

        <motion.div
          className="flex touch-none flex-col items-center cursor-grab active:cursor-grabbing"
          style={{ x, y, rotate: rotation, transformOrigin: 'top center' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="group"
          aria-label="Drag the lanyard card"
        >
          {/* Metallic Clip */}
          <div className="w-9 h-7 -mt-1 rounded-md bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-600 shadow-md flex items-center justify-center z-10 border border-zinc-300/40">
            <div className="w-4 h-1.5 rounded-full bg-zinc-900/80" />
          </div>

          {/* Interactive 3D ID Card */}
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            data-cursor="expand"
            className="w-[260px] sm:w-[285px] -mt-1 rounded-2xl p-[1px] transition-transform duration-200 ease-out cursor-grab active:cursor-grabbing"
            style={{
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              background: `linear-gradient(145deg, rgba(255,255,255,0.28), rgba(255,255,255,0.04) 55%, ${theme.primary}90)`,
              boxShadow: `0 30px 60px -15px rgba(0,0,0,0.85), 0 0 40px -10px ${theme.glow}`,
            }}
          >
            <div className="rounded-2xl bg-[#0e0e14]/95 backdrop-blur-xl p-5 flex flex-col relative overflow-hidden">
              {/* Slot hole */}
              <div className="w-12 h-2 rounded-full bg-[#07070b] border border-white/10 mx-auto mb-4" />

              {/* Top Brand Row */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ backgroundColor: theme.secondary }}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    Access Pass
                  </span>
                </div>
              </div>

              <div
                className="relative h-40 rounded-xl mb-4 overflow-hidden border border-white/10"
                style={{
                  background: `radial-gradient(circle at 30% 25%, ${theme.primary}55, transparent 60%), radial-gradient(circle at 80% 80%, ${theme.accent}40, transparent 55%), #14141d`,
                }}
              >
                <img
                  src={faceImage}
                  alt={`${PROFILE.name} portrait`}
                  className="absolute inset-0 h-full w-full object-cover object-[center_55%] scale-[1.2]"
                />
                {/* Holographic sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000" />
              </div>

              {/* Name & Role */}
              <div className="space-y-1 mb-4">
                <h3 className="font-display text-xl font-bold text-white leading-tight">
                  {PROFILE.name}
                </h3>
                <p
                  className="text-xs font-medium tracking-wide"
                  style={{ color: theme.secondary }}
                >
                  {PROFILE.role}
                </p>
                <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 pt-1">
                  <MapPin className="w-3 h-3" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              {/* Divider + QR footer */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">
                    {PROFILE.classYear}
                  </p>
                  <p className="font-mono text-[10px] text-zinc-300">{PROFILE.degree}</p>
                </div>
                <div className="rounded-lg bg-white p-1.5 shadow-sm">
                  <QRCodeSVG
                    value={PROFILE.linkedin}
                    size={56}
                    level="M"
                    title="Scan to open Tehrim Maqbool's LinkedIn profile"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
