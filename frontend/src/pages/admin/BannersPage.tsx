import { useState, useEffect } from 'react'
import { Plus, Trash2, Save, X, Image, Edit3 } from 'lucide-react'
import { bannerService } from '../../services/api'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Badge, PageHeader, EmptyState } from '../../components/ui/Badge'
import { Card, SkeletonCard } from '../../components/ui/Card'
import { ImageUploader } from '../../components/ui/ImageUploader'

interface LinkOption { value: string; label: string }
interface LinkOptions {
  pages: LinkOption[]
  categories: LinkOption[]
  products: LinkOption[]
  solutions: LinkOption[]
  articles: LinkOption[]
}

export default function AdminBanners() {
  const [banners, setBanners] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [form, setForm] = useState({ title: '', subtitle: '', image_url: '', link_url: '', order: 0, is_active: true })
  const [linkOptions, setLinkOptions] = useState<LinkOptions>({ pages: [], categories: [], products: [], solutions: [], articles: [] })

  const load = () => {
    setLoading(true)
    bannerService.getAll().then((r) => setBanners(r.data)).catch(() => {}).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  useEffect(() => {
    if (showForm) {
      bannerService.getLinkOptions().then((r) => setLinkOptions(r.data)).catch(() => {})
    }
  }, [showForm])

  const openEdit = (b: any) => {
    setEditingId(b.id)
    setForm({ title: b.title || '', subtitle: b.subtitle || '', image_url: b.image_url || '', link_url: b.link_url || '', order: b.order || 0, is_active: b.is_active })
    setShowForm(true)
  }

  const openCreate = () => {
    setEditingId(null)
    setForm({ title: '', subtitle: '', image_url: '', link_url: '', order: banners.length, is_active: true })
    setShowForm(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const data = { ...form, order: Number(form.order) || 0 }
      if (editingId) {
        await bannerService.update(editingId, data)
      } else {
        await bannerService.create(data)
      }
      setShowForm(false)
      setEditingId(null)
      load()
    } catch {}
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Eliminar este banner?')) return
    try { await bannerService.delete(id); load() } catch {}
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Banners" subtitle="Gestiona las imágenes y textos del carrusel principal">
        <Button variant="primary" size="sm" icon={<Plus size={16} />} onClick={openCreate}>
          Nuevo Banner
        </Button>
      </PageHeader>

      {showForm && (
        <form onSubmit={handleSubmit}>
          <Card variant="premium" hover={false} className="space-y-4">
            <h3 className="font-semibold text-surface-900 dark:text-surface-100">{editingId ? 'Editar Banner' : 'Nuevo Banner'}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Título" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              <Input label="Subtítulo" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-surface-700">Link</label>
                <select
                  value={form.link_url}
                  onChange={(e) => setForm({ ...form, link_url: e.target.value })}
                  className="input-premium"
                >
                  <option value="">Seleccionar destino...</option>
                  {linkOptions.pages.length > 0 && (
                    <optgroup label="Páginas">
                      {linkOptions.pages.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </optgroup>
                  )}
                  {linkOptions.products.length > 0 && (
                    <optgroup label="Productos">
                      {linkOptions.products.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </optgroup>
                  )}
                  {linkOptions.categories.length > 0 && (
                    <optgroup label="Categorías">
                      {linkOptions.categories.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </optgroup>
                  )}
                  {linkOptions.solutions.length > 0 && (
                    <optgroup label="Soluciones">
                      {linkOptions.solutions.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </optgroup>
                  )}
                  {linkOptions.articles.length > 0 && (
                    <optgroup label="Noticias">
                      {linkOptions.articles.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </optgroup>
                  )}
                </select>
              </div>
              <div className="flex items-end gap-4 pb-1">
                <div className="flex items-center gap-2">
                  <label className="text-sm text-surface-700">Orden:</label>
                  <input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} className="input-premium w-20 !py-2" />
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="rounded border-surface-300 text-brand-500 focus:ring-brand-400" />
                  <span className="text-sm text-surface-700">Activo</span>
                </label>
              </div>
            </div>

            <ImageUploader
              label="Imagen del banner"
              images={form.image_url ? [form.image_url] : []}
              onChange={(imgs) => setForm({ ...form, image_url: imgs[0] || '' })}
              maxImages={1}
            />

            <div className="flex items-center gap-3">
              <Button type="submit" variant="primary" size="sm" icon={<Save size={16} />}>Guardar</Button>
              <Button type="button" variant="secondary" size="sm" icon={<X size={16} />} onClick={() => { setShowForm(false); setEditingId(null) }}>Cancelar</Button>
            </div>
          </Card>
        </form>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
        </div>
      ) : banners.length === 0 ? (
        <EmptyState
          icon={<Image size={48} />}
          title="No hay banners"
          description="Añade banners con imágenes para el carrusel de la página principal."
          action={<Button variant="primary" size="sm" icon={<Plus size={16} />} onClick={openCreate}>Nuevo Banner</Button>}
        />
      ) : (
        <div className="card-premium overflow-hidden">
          <table className="w-full">
            <thead className="bg-surface-50 dark:bg-surface-800 border-b border-surface-100 dark:border-surface-700">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400">Imagen</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400">Título</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400 hidden sm:table-cell">Estado</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100 dark:divide-surface-700">
              {banners.map((b: any) => (
                <tr key={b.id} className="hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
                  <td className="py-3 px-4">
                    <div className="w-16 h-10 rounded-lg bg-surface-100 overflow-hidden flex items-center justify-center">
                      {b.image_url ? (
                        <img src={b.image_url} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <Image size={16} className="text-surface-300" />
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-medium text-surface-900 dark:text-surface-100 text-sm">{b.title || 'Sin título'}</div>
                    <div className="text-xs text-surface-400 truncate max-w-[200px]">{b.link_url}</div>
                  </td>
                  <td className="py-3 px-4 hidden sm:table-cell">
                    <Badge variant={b.is_active ? 'success' : 'default'}>
                      {b.is_active ? 'Activo' : 'Inactivo'}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="sm" className="!px-2" onClick={() => openEdit(b)}>
                        <Edit3 size={16} />
                      </Button>
                      <Button variant="danger" size="sm" icon={<Trash2 size={16} />} onClick={() => handleDelete(b.id)} />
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
