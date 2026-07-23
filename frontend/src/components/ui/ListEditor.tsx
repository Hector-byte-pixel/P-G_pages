import { Plus, X, GripVertical } from 'lucide-react'

interface ListEditorProps {
  items: string[]
  onChange: (items: string[]) => void
  placeholder?: string
  maxItems?: number
  label?: string
}

export function ListEditor({ items, onChange, placeholder = 'Nuevo elemento', maxItems = 20, label }: ListEditorProps) {
  const handleChange = (index: number, value: string) => {
    const updated = [...items]
    updated[index] = value
    onChange(updated)
  }

  const handleRemove = (index: number) => {
    onChange(items.filter((_, i) => i !== index))
  }

  const handleAdd = () => {
    if (items.length >= maxItems) return
    onChange([...items, ''])
  }

  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-medium text-surface-700">{label}</label>}
      <div className="bg-surface-50 rounded-xl border-2 border-surface-200 p-3 space-y-2">
        {items.length === 0 && (
          <p className="text-xs text-surface-400 text-center py-3">
            No hay elementos. Haz clic en "Añadir" para agregar uno.
          </p>
        )}
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2 animate-scale-in">
            <div className="text-surface-300 shrink-0 cursor-grab">
              <GripVertical size={14} />
            </div>
            <span className="text-xs text-surface-400 font-mono w-5 shrink-0">{i + 1}.</span>
            <input
              type="text"
              value={item}
              onChange={(e) => handleChange(i, e.target.value)}
              placeholder={placeholder}
              className="input-premium flex-1 !py-2 !text-sm"
            />
            <button
              type="button"
              onClick={() => handleRemove(i)}
              className="p-1.5 text-surface-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all shrink-0"
              title="Eliminar"
            >
              <X size={14} />
            </button>
          </div>
        ))}
        {items.length < maxItems && (
          <button
            type="button"
            onClick={handleAdd}
            className="w-full flex items-center justify-center gap-1.5 py-2 text-sm text-brand-600 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-all font-medium"
          >
            <Plus size={14} />
            Añadir elemento
          </button>
        )}
        {items.length >= maxItems && (
          <p className="text-xs text-surface-400 text-center py-1">Límite de {maxItems} elementos alcanzado</p>
        )}
      </div>
    </div>
  )
}
