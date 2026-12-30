import { useRef, useState } from 'react';
import { MapPin, QrCode } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function LanyardBadge({ theme }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 16, ry: x * 18 });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div className="relative flex flex-col items-center select-none pt-0">
      {/* Anchor ring */}
      <div className="w-3 h-3 rounded-full bg-zinc-400 shadow-inner z-20 -mb-1" />

      {/* Swinging Lanyard Assembly */}
      <div className="origin-top animate-lanyard-swing flex flex-col items-center">
        {/* Woven Lanyard Strap */}
        <div
          className="w-7 h-24 sm:h-28 relative overflow-hidden shadow-lg"
          style={{
            background: `linear-gradient(180deg, ${theme.primary} 0%, ${theme.secondary} 60%, #18181b 100%)`,
          }}
        >
          <div className="absolute inset-0 opacity-25 flex flex-col items-center justify-around py-2 text-[7px] font-mono tracking-[0.25em] text-white uppercase [writing-mode:vertical-rl]">
            <span>TEHRIM</span>
            <span>DEV·UX</span>
          </div>
          <div className="absolute inset-y-0 left-1 w-[1px] bg-white/30" />
          <div className="absolute inset-y-0 right-1 w-[1px] bg-white/30" />
        </div>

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
          className="w-[260px] sm:w-[285px] -mt-1 rounded-2xl p-[1px] transition-transform duration-200 ease-out cursor-pointer"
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
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: theme.secondary }}
                />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  Access Pass
                </span>
              </div>
              <span className="font-mono text-[10px] text-zinc-500">
                {PROFILE.idCode}
              </span>
            </div>

            {/* Stylized Avatar / Monogram */}
            <div
              className="relative h-40 rounded-xl mb-4 flex items-center justify-center overflow-hidden border border-white/10"
              style={{
                background: `radial-gradient(circle at 30% 25%, ${theme.primary}55, transparent 60%), radial-gradient(circle at 80% 80%, ${theme.accent}40, transparent 55%), #14141d`,
              }}
            >
              <div className="w-24 h-24 rounded-full border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center shadow-2xl">
                <span className="font-display text-4xl font-bold tracking-tight text-white">
                  {PROFILE.monogram}
                  <span style={{ color: theme.secondary }}>.</span>
                </span>
              </div>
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
                <span>{PROFILE.university} · Islamabad, PK</span>
              </div>
            </div>

            {/* Divider + QR footer */}
            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">
                  Batch {PROFILE.batch}
                </p>
                <p className="font-mono text-[10px] text-zinc-300">{PROFILE.degree}</p>
              </div>
              <div className="p-1.5 rounded-lg bg-white text-black shadow-sm">
                <QrCode className="w-7 h-7" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
