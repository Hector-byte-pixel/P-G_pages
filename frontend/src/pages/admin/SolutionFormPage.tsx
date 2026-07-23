import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Save } from 'lucide-react'
import { solutionService } from '../../services/api'
import { Button } from '../../components/ui/Button'
import { Input, Textarea } from '../../components/ui/Input'
import { Card } from '../../components/ui/Card'
import { ImageUploader } from '../../components/ui/ImageUploader'
import RichTextEditor from '../../components/ui/RichTextEditor'

export default function SolutionFormPage() {
  const { id } = useParams<{ id: string }>()
  const isEditing = !!id
  const navigate = useNavigate()
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    title: '', description: '', content: '', image_url: '', order: 0, is_active: true,
  })

  useEffect(() => {
    if (isEditing && id) {
      solutionService.getOne(Number(id)).then((r) => {
        const s = r.data
        setForm({
          title: s.title || '', description: s.description || '', content: s.content || '',
          image_url: s.image_url || '', order: s.order || 0, is_active: s.is_active,
        })
      }).catch(() => {})
    }
  }, [id, isEditing])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const data = { ...form, order: Number(form.order) || 0 }
      if (isEditing && id) {
        await solutionService.update(Number(id), data)
      } else {
        await solutionService.create(data)
      }
      navigate('/admin/soluciones')
    } catch {} finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-3xl space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate('/admin/soluciones')} className="!px-2">
          <ArrowLeft size={20} />
        </Button>
        <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-100 tracking-tight">
          {isEditing ? 'Editar Solución' : 'Nueva Solución'}
        </h2>
      </div>

      <Card padding="md">
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input label="Título *" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />

          <Textarea label="Descripción" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />

          <RichTextEditor label="Contenido" value={form.content} onChange={(html) => setForm({ ...form, content: html })} />

          <ImageUploader
            label="Imagen de la solución"
            images={form.image_url ? [form.image_url] : []}
            onChange={(imgs) => setForm({ ...form, image_url: imgs[0] || '' })}
            maxImages={1}
          />

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="rounded border-surface-300 text-brand-500 focus:ring-brand-400" />
              <span className="text-sm text-surface-700 dark:text-surface-300">Activa</span>
            </label>
            <div className="flex items-center gap-2">
              <label className="text-sm text-surface-700 dark:text-surface-300">Orden:</label>
              <input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} className="input-premium w-20 !py-2" />
            </div>
          </div>

          <div className="divider" />

          <div className="flex items-center gap-3">
            <Button type="submit" loading={saving} icon={<Save size={18} />}>
              {saving ? 'Guardando...' : 'Guardar Solución'}
            </Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/admin/soluciones')}>
              Cancelar
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
