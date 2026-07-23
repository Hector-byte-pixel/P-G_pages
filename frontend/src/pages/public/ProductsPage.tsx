import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, PackageSearch, ImageOff } from 'lucide-react'
import { productService, categoryService } from '../../services/api'
import { Card, SkeletonCard } from '../../components/ui/Card'
import { Input, Select } from '../../components/ui/Input'
import { Badge, EmptyState } from '../../components/ui/Badge'

function getProductImage(product: any): string | null {
  if (!product) return null
  try {
    const images = JSON.parse(product.images || '[]')
    if (Array.isArray(images) && images.length > 0) return images[0]
  } catch {}
  return product.image_url || null
}

export default function ProductsPage() {
  const [searchParams] = useSearchParams()
  const catParam = searchParams.get('cat')

  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [selectedCat, setSelectedCat] = useState<string>(catParam || 'all')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    categoryService.getAll().then((r) => setCategories(r.data)).catch(() => {})
  }, [])

  useEffect(() => {
    setLoading(true)
    const params: any = {}
    if (selectedCat !== 'all') params.category_id = Number(selectedCat)
    if (search) params.search = search
    productService.getAll(params)
      .then((r) => setProducts(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [selectedCat, search])

  return (
    <div>
      <section className="relative bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-mesh-1" />
        <div className="absolute inset-0 bg-mesh-2" />
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <h1 className="section-title text-white mb-4">
            Nuestros <span className="text-gradient">Productos</span>
          </h1>
          <p className="section-subtitle text-surface-300">
            Inversores, baterías, controladores y accesorios de la más alta calidad para tu sistema solar.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="glass-card p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                icon={<Search size={20} />}
                type="text"
                placeholder="Buscar productos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="md:w-64">
              <Select
                value={selectedCat}
                onChange={(e) => setSelectedCat(e.target.value)}
                options={[
                  { value: 'all', label: 'Todas las categorías' },
                  ...categories.map((cat: any) => ({ value: cat.id, label: cat.name })),
                ]}
              />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((prod: any) => {
              const imgUrl = getProductImage(prod)
              return (
              <Link key={prod.id} to={`/productos/${prod.id}`} className="block group">
                <Card variant="premium" padding="none">
                  <div className="h-48 bg-gradient-to-br from-brand-50 to-surface-100 flex items-center justify-center rounded-t-2xl overflow-hidden">
                    {imgUrl ? (
                      <img src={imgUrl} alt={prod.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <ImageOff size={48} className="text-surface-300/60 group-hover:scale-110 transition-transform duration-500" />
                    )}
                  </div>
                  <div className="p-6">
                    <Badge variant="brand" className="mb-2">
                      {prod.category?.name || 'Producto'}
                    </Badge>
                    <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-2 group-hover:text-brand-600 transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-surface-500 dark:text-surface-400 text-sm line-clamp-2">{prod.description}</p>
                  </div>
                </Card>
              </Link>
              )
            })}
          </div>
        )}

        {!loading && products.length === 0 && (
          <EmptyState
            icon={<PackageSearch size={48} />}
            title="No se encontraron productos"
            description="Intenta con otros filtros o términos de búsqueda."
          />
        )}
      </div>
    </div>
  )
}
