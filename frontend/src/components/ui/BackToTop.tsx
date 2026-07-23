import { useState, useEffect } from 'react'
import { ArrowUp, Sun } from 'lucide-react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <button
      onClick={scrollToTop}
      aria-label="Volver arriba"
      className={`fixed bottom-24 right-6 z-[9998] p-3 rounded-full bg-surface-800/90 backdrop-blur-xl border border-white/10 text-white shadow-lg hover:bg-surface-700 hover:shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 pointer-events-none'
      }`}
    >
      <ArrowUp size={20} />
    </button>
  )
}
