export default function SolarPanelDecor({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none ml-12 scale-[1.3] ${className}`}>
      {/* glow aura behind image */}
      <div className="absolute -inset-8 bg-brand-400/8 rounded-[40%] blur-[60px] animate-sun-glow" />

      {/* main image card */}
      <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-surface-900/20 animate-float">
        <div className="absolute inset-0 bg-gradient-to-tr from-surface-900/30 via-transparent to-brand-400/10 z-10" />
        <img
          src="/api/uploads/07eac8e26273446fa2f92426fe63add2.png"
          alt="Sistema fotovoltaico"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </div>
  )
}
