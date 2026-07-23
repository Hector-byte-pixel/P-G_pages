import { useState, useEffect } from 'react'
import { Sun } from 'lucide-react'

export default function Preloader() {
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setExiting(true), 1200)
    return () => clearTimeout(timer)
  }, [])

  if (exiting) return null

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-surface-900 transition-opacity duration-500">
      <div className="relative flex flex-col items-center gap-6">
        {/* pulsing sun */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 bg-brand-400/20 rounded-full blur-xl animate-pulse-glow" />
          <div className="absolute inset-0 flex items-center justify-center animate-spin-slow">
            <Sun size={40} className="text-brand-400" />
          </div>
        </div>
        {/* loading bar */}
        <div className="w-32 h-1 bg-surface-800 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-brand-400 to-accent-400 rounded-full animate-loading-bar" />
        </div>
        <span className="text-xs text-surface-500 font-medium tracking-widest uppercase">Cargando</span>
      </div>
    </div>
  )
}
