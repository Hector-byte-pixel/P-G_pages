import { ChevronDown } from 'lucide-react'

export default function ScrollIndicator() {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce pointer-events-none z-10" aria-hidden>
      <span className="text-[10px] font-medium text-white/30 tracking-widest uppercase">Scroll</span>
      <ChevronDown size={14} className="text-white/25" />
    </div>
  )
}
