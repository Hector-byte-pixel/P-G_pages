interface WaveDividerProps {
  flip?: boolean
  variant?: 'light-to-dark' | 'dark-to-light' | 'gradient'
}

export default function WaveDivider({ flip = false, variant = 'gradient' }: WaveDividerProps) {
  const height = 120
  const path = flip
    ? `M0,${height * 0.45} C280,${height * 0.05} 560,${height * 0.35} 840,${height * 0.2} C1120,${height * 0.05} 1400,${height * 0.4} 1680,${height * 0.15} C1820,${height * 0.25} 1920,${height * 0.1} 1920,${height * 0.1} L1920,${height} L0,${height} Z`
    : `M0,${height * 0.5} C240,${height * 0.85} 480,${height * 0.55} 720,${height * 0.65} C960,${height * 0.75} 1200,${height * 0.5} 1440,${height * 0.7} C1680,${height * 0.9} 1800,${height * 0.45} 1920,${height * 0.5} L1920,0 L0,0 Z`

  const uid = `${variant}-${flip ? 'flip' : 'norm'}`

  return (
    <div className="relative w-full pointer-events-none select-none -mt-px" style={{ height: `${height}px` }} aria-hidden>
      <svg
        viewBox={`0 0 1920 ${height}`}
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`wa-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0d303e" stopOpacity="0" />
            <stop offset="30%" stopColor="#0f172a" stopOpacity="0.6" />
            <stop offset="60%" stopColor="#1a365d" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="1" />
          </linearGradient>
          <linearGradient id={`wf-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f8fafc" stopOpacity="0" />
            <stop offset="25%" stopColor="#f1f5f9" stopOpacity="0.5" />
            <stop offset="60%" stopColor="#e2e8f0" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#f8fafc" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path d={path} fill={`url(#wa-${uid})`} />
      </svg>
    </div>
  )
}
