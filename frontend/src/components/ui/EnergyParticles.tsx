const PARTICLE_COUNT = 36

export default function EnergyParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
        const left = Math.random() * 100
        const delay = Math.random() * 6
        const duration = 4 + Math.random() * 6
        const size = 2 + Math.random() * 3
        const opacity = 0.15 + Math.random() * 0.4
        return (
          <div
            key={i}
            className="absolute rounded-full bg-brand-400 animate-particle-float"
            style={{
              left: `${left}%`,
              bottom: `-${size}px`,
              width: `${size}px`,
              height: `${size}px`,
              opacity,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          />
        )
      })}
    </div>
  )
}
