const logos = [
  { name: 'SRNE Solar', sub: 'Manufacturer' },
  { name: 'CE Certified', sub: 'European Union' },
  { name: 'RoHS Compliant', sub: 'Environmental' },
  { name: 'ISO 9001', sub: 'Quality' },
  { name: 'IEC 62109', sub: 'Safety' },
  { name: 'TÜV Rheinland', sub: 'Testing' },
  { name: 'G98/G99', sub: 'UK Grid' },
  { name: 'VDE-AR-N', sub: 'Germany Grid' },
]

export default function CertificationMarquee() {
  return (
    <div className="py-8 bg-surface-50 dark:bg-surface-900 overflow-hidden select-none">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...logos, ...logos].map((item, i) => (
          <div key={i} className="flex items-center gap-3 mx-10 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-surface-200 flex items-center justify-center">
              <span className="text-xs font-black text-surface-500 tracking-tighter">
                {item.name.slice(0, 4)}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-surface-700">{item.name}</span>
              <span className="text-[10px] text-surface-400 font-medium tracking-wide">{item.sub}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
