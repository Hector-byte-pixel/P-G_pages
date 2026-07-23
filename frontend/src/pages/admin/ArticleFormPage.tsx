import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Save } from 'lucide-react'
import { articleService } from '../../services/api'
import { Button } from '../../components/ui/Button'
import { Input, Textarea, Select } from '../../components/ui/Input'
import { Card } from '../../components/ui/Card'
import { ImageUploader } from '../../components/ui/ImageUploader'
import RichTextEditor from '../../components/ui/RichTextEditor'

export default function ArticleFormPage() {
  const { id } = useParams<{ id: string }>()
  const isEditing = !!id
  const navigate = useNavigate()
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    title: '', summary: '', content: '', image_url: '',
    type: 'news', is_published: false, is_featured: false,
  })

  useEffect(() => {
    if (isEditing && id) {
      articleService.getOne(Number(id)).then((r) => {
        const a = r.data
        setForm({
          title: a.title || '', summary: a.summary || '', content: a.content || '',
          image_url: a.image_url || '', type: a.type,
          is_published: a.is_published, is_featured: a.is_featured,
        })
      }).catch(() => {})
    }
  }, [id, isEditing])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (isEditing && id) {
        await articleService.update(Number(id), form)
      } else {
        await articleService.create(form)
      }
      navigate('/admin/articulos')
    } catch {} finally { setSaving(false) }
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" icon={<ArrowLeft size={20} />} onClick={() => navigate('/admin/articulos')} />
        <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-100 tracking-tight">{isEditing ? 'Editar Artículo' : 'Nuevo Artículo'}</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <Card variant="premium" hover={false} className="space-y-5">
          <Input label="Título *" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Tipo"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              options={[
                { value: 'news', label: 'Noticia' },
                { value: 'blog', label: 'Blog' },
                { value: 'case', label: 'Caso de Éxito' },
              ]}
            />
            <div className="flex items-end gap-4 pb-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.is_published} onChange={(e) => setForm({ ...form, is_published: e.target.checked })} className="rounded border-surface-300 text-brand-500 focus:ring-brand-400" />
                <span className="text-sm text-surface-700 dark:text-surface-300">Publicado</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} className="rounded border-surface-300 text-brand-500 focus:ring-brand-400" />
                <span className="text-sm text-surface-700 dark:text-surface-300">Destacado</span>
              </label>
            </div>
          </div>

          <Textarea label="Resumen" rows={2} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} />

          <RichTextEditor label="Contenido" value={form.content} onChange={(html) => setForm({ ...form, content: html })} />

          <ImageUploader
            label="Imagen del artículo"
            images={form.image_url ? [form.image_url] : []}
            onChange={(imgs) => setForm({ ...form, image_url: imgs[0] || '' })}
            maxImages={1}
          />

          <div className="flex items-center gap-3 pt-4 border-t border-surface-100 dark:border-surface-700">
            <Button type="submit" variant="primary" loading={saving} icon={!saving ? <Save size={18} /> : undefined}>
              {saving ? 'Guardando...' : 'Guardar'}
            </Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/admin/articulos')}>Cancelar</Button>
          </div>
        </Card>
      </form>
    </div>
  )
}
