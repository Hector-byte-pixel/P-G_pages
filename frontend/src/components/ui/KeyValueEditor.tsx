import { Plus, X, GripVertical } from 'lucide-react'

interface KeyValueEditorProps {
  pairs: Record<string, string>
  onChange: (pairs: Record<string, string>) => void
  keyPlaceholder?: string
  valuePlaceholder?: string
  maxPairs?: number
  label?: string
}

export function KeyValueEditor({
  pairs,
  onChange,
  keyPlaceholder = 'Clave',
  valuePlaceholder = 'Valor',
  maxPairs = 30,
  label,
}: KeyValueEditorProps) {
  const entries = Object.entries(pairs)

  const handleKeyChange = (index: number, newKey: string) => {
    const updated = { ...pairs }
    const oldEntry = Object.entries(pairs)[index]
    if (oldEntry) {
      delete updated[oldEntry[0]]
      if (newKey.trim()) {
        updated[newKey.trim()] = oldEntry[1]
      }
    }
    onChange(updated)
  }

  const handleValueChange = (index: number, newValue: string) => {
    const updated = { ...pairs }
    const entry = Object.entries(pairs)[index]
    if (entry) {
      updated[entry[0]] = newValue
    }
    onChange(updated)
  }

  const handleRemove = (index: number) => {
    const updated = { ...pairs }
    const entry = Object.entries(pairs)[index]
    if (entry) {
      delete updated[entry[0]]
    }
    onChange(updated)
  }

  const handleAdd = () => {
    if (entries.length >= maxPairs) return
    const key = `nuevo_${Date.now()}`
    onChange({ ...pairs, [key]: '' })
  }

  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-medium text-surface-700">{label}</label>}
      <div className="bg-surface-50 rounded-xl border-2 border-surface-200 p-3 space-y-2">
        {entries.length === 0 && (
          <p className="text-xs text-surface-400 text-center py-3">
            No hay especificaciones. Haz clic en "Añadir" para agregar una.
          </p>
        )}
        <div className="hidden sm:grid sm:grid-cols-[auto_1fr_1fr_auto] gap-2 px-2 mb-1">
          <span className="w-5" />
          <span className="text-2xs font-semibold text-surface-400 uppercase tracking-wider">{keyPlaceholder}</span>
          <span className="text-2xs font-semibold text-surface-400 uppercase tracking-wider">{valuePlaceholder}</span>
          <span className="w-8" />
        </div>
        {entries.map(([key, value], i) => (
          <div key={i} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 animate-scale-in">
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-surface-300 shrink-0 cursor-grab">
                <GripVertical size={14} />
              </span>
              <span className="text-xs text-surface-400 font-mono w-4">{i + 1}.</span>
            </div>
            <input
              type="text"
              value={key.startsWith('nuevo_') ? '' : key}
              onChange={(e) => handleKeyChange(i, e.target.value)}
              placeholder={keyPlaceholder}
              className="input-premium flex-1 !py-2 !text-sm"
            />
            <input
              type="text"
              value={value}
              onChange={(e) => handleValueChange(i, e.target.value)}
              placeholder={valuePlaceholder}
              className="input-premium flex-1 !py-2 !text-sm"
            />
            <button
              type="button"
              onClick={() => handleRemove(i)}
              className="p-1.5 text-surface-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all shrink-0 self-end sm:self-center"
              title="Eliminar"
            >
              <X size={14} />
            </button>
          </div>
        ))}
        {entries.length < maxPairs && (
          <button
            type="button"
            onClick={handleAdd}
            className="w-full flex items-center justify-center gap-1.5 py-2 text-sm text-brand-600 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-all font-medium"
          >
            <Plus size={14} />
            Añadir especificación
          </button>
        )}
        {entries.length >= maxPairs && (
          <p className="text-xs text-surface-400 text-center py-1">Límite de {maxPairs} especificaciones alcanzado</p>
        )}
      </div>
    </div>
  )
}
