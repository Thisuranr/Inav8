export default function HeroVisual() {
  return (
    <div
      data-testid="hero-visual-container"
      className="relative w-full aspect-[4/3] lg:aspect-square max-h-[520px] rounded-2xl overflow-hidden border border-white/[0.06] bg-[#0a0a0b]"
    >
      {/* Flat grid */}
      <div
        className="absolute inset-0 animate-grid-move"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Perspective grid */}
      <div
        className="absolute bottom-0 left-[-50%] w-[200%] h-[60%]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'bottom',
          maskImage: 'linear-gradient(to top, white 10%, transparent 70%)',
          WebkitMaskImage: 'linear-gradient(to top, white 10%, transparent 70%)',
        }}
      />

      {/* Central glow */}
      <div
        className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full animate-glow-pulse"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)',
        }}
      />

      {/* Aurora */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background: `
            radial-gradient(ellipse at 30% 40%, rgba(255,255,255,0.04) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 70%, rgba(200,200,210,0.03) 0%, transparent 40%)
          `,
        }}
      />

      {/* Floating particles */}
      <div className="absolute top-[25%] left-[18%] w-1.5 h-1.5 rounded-full bg-white/20 animate-float" />
      <div className="absolute top-[55%] right-[22%] w-2 h-2 rounded-full bg-white/10 animate-float-delayed" />
      <div className="absolute top-[40%] right-[45%] w-1 h-1 rounded-full bg-white/15 animate-float-slow" />
      <div className="absolute bottom-[30%] left-[40%] w-1.5 h-1.5 rounded-full bg-white/10 animate-float-delayed" />

      {/* Corner brackets */}
      <div className="absolute top-5 left-5">
        <div className="w-8 h-[1px] bg-gradient-to-r from-white/20 to-transparent" />
        <div className="w-[1px] h-8 bg-gradient-to-b from-white/20 to-transparent" />
      </div>
      <div className="absolute top-5 right-5">
        <div className="w-8 h-[1px] bg-gradient-to-l from-white/20 to-transparent ml-auto" />
        <div className="w-[1px] h-8 bg-gradient-to-b from-white/20 to-transparent ml-auto" />
      </div>
      <div className="absolute bottom-5 left-5">
        <div className="w-[1px] h-8 bg-gradient-to-t from-white/20 to-transparent" />
        <div className="w-8 h-[1px] bg-gradient-to-r from-white/20 to-transparent" />
      </div>
      <div className="absolute bottom-5 right-5">
        <div className="w-[1px] h-8 bg-gradient-to-t from-white/20 to-transparent ml-auto" />
        <div className="w-8 h-[1px] bg-gradient-to-l from-white/20 to-transparent ml-auto" />
      </div>

      {/* Center label */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[10px] font-mono tracking-[0.3em] text-white/10 uppercase select-none">
          3D Hero Space
        </span>
      </div>
    </div>
  );
}
