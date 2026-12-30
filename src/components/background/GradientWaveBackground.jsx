export function GradientWaveBackground({ theme }) {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#07070b]">
      {/* Animated gradient orbs / wave layers */}
      <div
        className="absolute -top-[25%] -left-[15%] w-[65vw] h-[65vw] rounded-full blur-[120px] opacity-30 transition-all duration-1000 animate-wave-slow"
        style={{ background: `radial-gradient(circle, ${theme.wave1} 0%, transparent 70%)` }}
      />
      <div
        className="absolute top-[15%] -right-[20%] w-[60vw] h-[60vw] rounded-full blur-[130px] opacity-25 transition-all duration-1000 animate-wave-reverse"
        style={{ background: `radial-gradient(circle, ${theme.wave2} 0%, transparent 70%)` }}
      />
      <div
        className="absolute -bottom-[30%] left-[20%] w-[70vw] h-[55vw] rounded-full blur-[140px] opacity-20 transition-all duration-1000 animate-wave-slow"
        style={{ background: `radial-gradient(circle, ${theme.wave3} 0%, transparent 70%)` }}
      />
      {/* Subtle architectural grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      {/* Soft vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07070b]/40 via-transparent to-[#07070b]/90" />
    </div>
  );
}
