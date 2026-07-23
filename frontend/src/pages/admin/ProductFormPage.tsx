import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Save } from 'lucide-react'
import { productService, categoryService } from '../../services/api'
import { Button } from '../../components/ui/Button'
import { Input, Textarea } from '../../components/ui/Input'
import { Card } from '../../components/ui/Card'
import { ListEditor } from '../../components/ui/ListEditor'
import { KeyValueEditor } from '../../components/ui/KeyValueEditor'
import { ImageUploader } from '../../components/ui/ImageUploader'

const safeParse = (str: string, fallback: any) => {
  try { return JSON.parse(str) } catch { return fallback }
}

export default function ProductFormPage() {
  const { id } = useParams<{ id: string }>()
  const isEditing = !!id
  const navigate = useNavigate()

  const [categories, setCategories] = useState<any[]>([])
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    name: '', name_en: '', description: '', description_en: '',
    features: '[]', specifications: '{}', image_url: '', images: '[]',
    category_id: '' as any, price: '', discount_price: '', promo_label: '', status: 'draft', is_featured: false, order: 0,
  })

  useEffect(() => {
    categoryService.getAll().then((r) => setCategories(r.data)).catch(() => {})
    if (isEditing && id) {
      productService.getOne(Number(id)).then((r) => {
        const p = r.data
        const featuresStr = p.features || '[]'
        const specsStr = p.specifications || '{}'
        const imagesStr = p.images || '[]'
        const parsedImages = safeParse(imagesStr, [])
        setForm({
          name: p.name || '', name_en: p.name_en || '', description: p.description || '',
          description_en: p.description_en || '', features: featuresStr,
          specifications: specsStr, image_url: p.image_url || '',
          images: Array.isArray(parsedImages) && parsedImages.length > 0
            ? imagesStr
            : (p.image_url ? JSON.stringify([p.image_url]) : '[]'),
          category_id: p.category_id || '', price: p.price?.toString() || '',
          discount_price: p.discount_price?.toString() || '', promo_label: p.promo_label || '',
          status: p.status,
          is_featured: p.is_featured, order: p.order || 0,
        })
      }).catch(() => {})
    }
  }, [id, isEditing])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const parsedImages = safeParse(form.images, [])
      const data = {
        ...form,
        category_id: form.category_id ? Number(form.category_id) : null,
        price: parseFloat(form.price) || 0,
        discount_price: form.discount_price ? parseFloat(form.discount_price) : null,
        promo_label: form.promo_label || null,
        order: Number(form.order) || 0,
        image_url: Array.isArray(parsedImages) && parsedImages.length > 0 ? parsedImages[0] : form.image_url,
      }
      if (isEditing && id) {
        await productService.update(Number(id), data)
      } else {
        await productService.create(data)
      }
      navigate('/admin/productos')
    } catch {} finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-3xl space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate('/admin/productos')} className="!px-2">
          <ArrowLeft size={20} />
        </Button>
        <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-100 tracking-tight">
          {isEditing ? 'Editar Producto' : 'Nuevo Producto'}
        </h2>
      </div>

      <Card padding="md">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nombre *" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input label="Nombre (EN)" value={form.name_en} onChange={(e) => setForm({ ...form, name_en: e.target.value })} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-surface-700 dark:text-surface-300">Categoría</label>
              <select value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })} className="input-premium">
                <option value="">Sin categoría</option>
                {categories.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-surface-700 dark:text-surface-300">Estado</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="input-premium">
                <option value="draft">Borrador</option>
                <option value="active">Activo</option>
                <option value="inactive">Inactivo</option>
              </select>
            </div>
            <Input label="Precio" type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <Input label="Precio de oferta" type="number" step="0.01" value={form.discount_price} onChange={(e) => setForm({ ...form, discount_price: e.target.value })} placeholder="Opcional - menor al precio" />
            <Input label="Etiqueta promo" value={form.promo_label} onChange={(e) => setForm({ ...form, promo_label: e.target.value })} placeholder="Ej: OFERTA, NUEVO, -20%" />
          </div>

          <Textarea label="Descripción" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <Textarea label="Descripción (EN)" rows={3} value={form.description_en} onChange={(e) => setForm({ ...form, description_en: e.target.value })} />

          <ListEditor
            label="Características"
            items={safeParse(form.features, [])}
            onChange={(items) => setForm({ ...form, features: JSON.stringify(items) })}
            placeholder="Ej: Alta eficiencia 98%"
          />

          <KeyValueEditor
            label="Especificaciones técnicas"
            pairs={safeParse(form.specifications, {})}
            onChange={(pairs) => setForm({ ...form, specifications: JSON.stringify(pairs) })}
            keyPlaceholder="Especificación"
            valuePlaceholder="Valor"
          />

          <ImageUploader
            label="Galería de imágenes del producto"
            images={safeParse(form.images, [])}
            onChange={(imgs) => setForm({ ...form, images: JSON.stringify(imgs) })}
            maxImages={5}
          />

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} className="rounded border-surface-300 text-brand-500 focus:ring-brand-400" />
              <span className="text-sm text-surface-700 dark:text-surface-300">Producto destacado</span>
            </label>
            <div className="flex items-center gap-2">
              <label className="text-sm text-surface-700 dark:text-surface-300">Orden:</label>
              <input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} className="input-premium w-20 !py-2" />
            </div>
          </div>

          <div className="divider" />

          <div className="flex items-center gap-3">
            <Button type="submit" loading={saving} icon={<Save size={18} />}>
              {saving ? 'Guardando...' : 'Guardar Producto'}
            </Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/admin/productos')}>
              Cancelar
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
