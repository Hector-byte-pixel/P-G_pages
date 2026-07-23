import { useState, useEffect } from 'react'
import { Plus, Edit3, Trash2, Save, X, Layers } from 'lucide-react'
import { categoryService } from '../../services/api'
import { Button } from '../../components/ui/Button'
import { Input, Textarea } from '../../components/ui/Input'
import { Badge, PageHeader, EmptyState } from '../../components/ui/Badge'
import { Card, SkeletonCard } from '../../components/ui/Card'

export default function AdminCategories() {
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<any>(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', name_en: '', description: '', order: 0, is_active: true })

  const load = () => {
    setLoading(true)
    categoryService.getAll().then((r) => setCategories(r.data)).catch(() => {}).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editing) {
        await categoryService.update(editing.id, form)
      } else {
        await categoryService.create(form)
      }
      setShowForm(false)
      setEditing(null)
      setForm({ name: '', name_en: '', description: '', order: 0, is_active: true })
      load()
    } catch {}
  }

  const handleEdit = (cat: any) => {
    setEditing(cat)
    setForm({ name: cat.name, name_en: cat.name_en || '', description: cat.description || '', order: cat.order, is_active: cat.is_active })
    setShowForm(true)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Eliminar esta categoría?')) return
    try { await categoryService.delete(id); load() } catch {}
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Categorías" subtitle={`${categories.length} categorías`}>
        <Button
          variant="primary"
          size="sm"
          icon={<Plus size={16} />}
          onClick={() => { setEditing(null); setForm({ name: '', name_en: '', description: '', order: 0, is_active: true }); setShowForm(true) }}
        >
          Nueva Categoría
        </Button>
      </PageHeader>

      {showForm && (
        <form onSubmit={handleSubmit}>
          <Card variant="premium" hover={false} className="space-y-4">
            <h3 className="font-semibold text-surface-900 dark:text-surface-100">{editing ? 'Editar Categoría' : 'Nueva Categoría'}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Nombre *" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <Input label="Nombre (EN)" value={form.name_en} onChange={(e) => setForm({ ...form, name_en: e.target.value })} />
            </div>
            <Textarea label="Descripción" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <div className="flex items-center gap-3">
              <Button type="submit" variant="primary" size="sm" icon={<Save size={16} />}>Guardar</Button>
              <Button type="button" variant="secondary" size="sm" icon={<X size={16} />} onClick={() => { setShowForm(false); setEditing(null) }}>Cancelar</Button>
            </div>
          </Card>
        </form>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => <SkeletonCard key={i} />)}
        </div>
      ) : categories.length === 0 ? (
        <EmptyState
          icon={<Layers size={48} />}
          title="No hay categorías"
          description="Crea una nueva categoría para empezar a organizar tus soluciones."
          action={<Button variant="primary" size="sm" icon={<Plus size={16} />} onClick={() => { setEditing(null); setForm({ name: '', name_en: '', description: '', order: 0, is_active: true }); setShowForm(true) }}>Nueva Categoría</Button>}
        />
      ) : (
        <div className="card-premium overflow-hidden">
          <table className="w-full">
            <thead className="bg-surface-50 dark:bg-surface-800 border-b border-surface-100 dark:border-surface-700">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400">Nombre</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400 hidden sm:table-cell">Slug</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400 hidden md:table-cell">Estado</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100 dark:divide-surface-700">
              {categories.map((c: any) => (
                <tr key={c.id} className="hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
                  <td className="py-3 px-4 font-medium text-surface-900 dark:text-surface-100 text-sm">{c.name}</td>
                  <td className="py-3 px-4 text-sm text-surface-500 dark:text-surface-400 hidden sm:table-cell">{c.slug}</td>
                  <td className="py-3 px-4 hidden md:table-cell">
                    <Badge variant={c.is_active ? 'success' : 'default'}>
                      {c.is_active ? 'Activo' : 'Inactivo'}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="sm" icon={<Edit3 size={16} />} onClick={() => handleEdit(c)} />
                      <Button variant="danger" size="sm" icon={<Trash2 size={16} />} onClick={() => handleDelete(c.id)} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
