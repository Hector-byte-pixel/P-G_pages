import { Zap, Battery, Home } from 'lucide-react'

function Ray({ deg }: { deg: number }) {
  return (
    <div
      className="absolute left-1/2 -translate-x-1/2 bottom-1/2 w-0.5 bg-gradient-to-t from-brand-400/80 to-transparent animate-ray-pulse origin-bottom"
      style={{
        height: `${28 + (deg % 30)}px`,
        transform: `rotate(${deg}deg)`,
        animationDelay: `${deg * 8}ms`,
      }}
    />
  )
}

function SolarCell({ delay }: { delay: number }) {
  return (
    <div
      className="relative aspect-square bg-white/5 rounded-md overflow-hidden border border-white/5"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-brand-400/20 to-accent-400/10 animate-cell-shimmer" />
      <div className="absolute top-1/2 left-0 right-0 h-px bg-white/5" />
      <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white/5" />
      <div className="absolute inset-x-0 h-0.5 bg-brand-400/30 blur-[1px] animate-scan" />
    </div>
  )
}

export default function AnimatedHeroIllustration() {
  const rays = [0, 22, 45, 67, 90, 112, 135, 157, 180, 202, 225, 247, 270, 292, 315, 337]

  return (
    <div className="relative mx-auto w-[340px] h-[380px] flex items-center justify-center">
      {/* background aura */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-72 h-72 bg-brand-400/15 rounded-full blur-[90px] animate-pulse-glow" />
      </div>

      {/* main card */}
      <div className="relative w-72 h-[340px] bg-white/[0.04] backdrop-blur-3xl border border-white/[0.08] rounded-[2rem] shadow-[0_0_100px_-30px_rgba(245,192,0,0.12)] overflow-hidden">
        {/* inner grid texture */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* ── SUN ── */}
        <div className="absolute top-9 left-1/2 -translate-x-1/2">
          <div className="relative w-16 h-16">
            {/* rays */}
            {rays.map((deg) => <Ray key={deg} deg={deg} />)}
            {/* core */}
            <div className="absolute inset-0 rounded-full bg-brand-400/30 blur-sm animate-sun-glow" />
            <div className="absolute inset-1 rounded-full bg-gradient-to-br from-brand-300 via-brand-400 to-accent-400" />
            <div className="absolute inset-3 rounded-full bg-white/30 blur-[2px]" />
          </div>
        </div>

        {/* ── ENERGY FLOW DOTS (sun to panels) ── */}
        <div className="absolute top-[5.5rem] left-1/2 -translate-x-1/2 flex gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 bg-brand-400/60 rounded-full animate-energy-drop"
              style={{ animationDelay: `${i * 0.25}s` }}
            />
          ))}
        </div>

        {/* ── SOLAR PANELS ── */}
        <div className="absolute top-[7.5rem] left-8 right-8">
          <div className="grid grid-cols-3 gap-1.5">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <SolarCell key={i} delay={i * 0.15} />
            ))}
          </div>
        </div>

        {/* ── FLOW LINES ── */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 288 340"
          fill="none"
        >
          <path
            d="M144 120 L144 140 M120 120 L124 140 M168 120 L164 140"
            stroke="rgba(245,192,0,0.3)"
            strokeWidth="1"
            strokeDasharray="4 4"
            className="animate-dash-flow"
          />
          {/* panel to output lines */}
          <path d="M130 210 L120 240" stroke="rgba(245,192,0,0.2)" strokeWidth="1" className="animate-dash-flow" style={{ animationDelay: '0.5s' }} />
          <path d="M158 210 L168 240" stroke="rgba(245,192,0,0.2)" strokeWidth="1" className="animate-dash-flow" style={{ animationDelay: '0.7s' }} />
        </svg>

        {/* ── OUTPUT: battery + home ── */}
        <div className="absolute bottom-7 left-8 right-8 flex items-center justify-center gap-5">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-white/[0.06] rounded-2xl border border-white/[0.06]">
            <Battery size={18} className="text-accent-300" />
            <div className="text-xs font-semibold text-white/70">12.8 kWh</div>
          </div>
          <div className="flex items-center gap-2 px-4 py-2.5 bg-white/[0.06] rounded-2xl border border-white/[0.06]">
            <Home size={18} className="text-brand-300" />
            <div className="text-xs font-semibold text-white/70">Auto</div>
          </div>
        </div>
      </div>

      {/* floating badge - efficiency */}
      <div className="absolute -top-3 right-5 w-[72px] h-[72px] bg-white/[0.06] backdrop-blur-xl border border-white/[0.1] rounded-2xl flex flex-col items-center justify-center animate-float pointer-events-none">
        <Zap size={16} className="text-brand-400 mb-0.5" />
        <span className="text-sm font-black text-white tracking-tight">97.8</span>
        <span className="text-[9px] text-white/40 font-medium">% EFIC.</span>
      </div>

      {/* floating badge - warranty */}
      <div className="absolute bottom-1 left-2 w-[62px] h-[62px] bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-xl flex flex-col items-center justify-center animate-float-delayed pointer-events-none">
        <span className="text-sm font-black text-white tracking-tight">10</span>
        <span className="text-[9px] text-white/40 font-medium leading-tight text-center">AÑOS<br/>GARANTÍA</span>
      </div>
    </div>
  )
}
