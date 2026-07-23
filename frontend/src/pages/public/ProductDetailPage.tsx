import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle, PackageSearch, ImageOff } from 'lucide-react'
import { productService } from '../../services/api'
import { Card } from '../../components/ui/Card'
import { Badge, EmptyState, Skeleton, SkeletonLine } from '../../components/ui/Badge'

function getProductImages(product: any): string[] {
  if (!product) return []
  try {
    const images = JSON.parse(product.images || '[]')
    if (Array.isArray(images) && images.length > 0) return images
  } catch {}
  return product.image_url ? [product.image_url] : []
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeImg, setActiveImg] = useState(0)
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({})

  useEffect(() => {
    if (id) {
      productService.getOne(Number(id))
        .then((r) => setProduct(r.data))
        .catch(() => {})
        .finally(() => setLoading(false))
    }
  }, [id])

  if (loading) {
    return (
      <div>
        <section className="relative bg-hero-gradient overflow-hidden">
          <div className="absolute inset-0 bg-mesh-1" />
          <div className="relative max-w-7xl mx-auto px-6 py-16">
            <Skeleton className="h-10 w-1/3" />
            <Skeleton className="h-6 w-1/2 mt-4" />
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center gap-2 mb-8">
            <Skeleton className="h-5 w-40" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Skeleton className="h-80 lg:h-96 rounded-2xl" />
            <div className="space-y-4">
              <SkeletonLine width="30%" />
              <SkeletonLine width="60%" />
              <SkeletonLine width="40%" />
              <SkeletonLine width="100%" />
              <SkeletonLine width="100%" />
              <SkeletonLine width="80%" />
              <Skeleton className="h-12 w-48 rounded-xl mt-6" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div>
        <section className="relative bg-hero-gradient overflow-hidden">
          <div className="absolute inset-0 bg-mesh-1" />
          <div className="relative max-w-7xl mx-auto px-6 py-16">
            <h1 className="section-title text-white">Detalle del Producto</h1>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 py-20">
          <EmptyState
            icon={<PackageSearch size={48} />}
            title="Producto no encontrado"
            description="El producto que buscas no existe o ha sido removido."
            action={
              <Link to="/productos" className="btn-primary">
                Volver a productos
              </Link>
            }
          />
        </div>
      </div>
    )
  }

  const features = product.features ? JSON.parse(product.features) : []
  const specs = product.specifications ? JSON.parse(product.specifications) : {}

  return (
    <div>
      <section className="relative bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-mesh-1" />
        <div className="absolute inset-0 bg-mesh-2" />
        <div className="relative max-w-7xl mx-auto px-6 py-12">
          <Link
            to="/productos"
            className="inline-flex items-center gap-2 text-surface-400 hover:text-white transition-colors text-sm mb-6"
          >
            <ArrowLeft size={16} /> Volver a productos
          </Link>
          <h1 className="section-title text-white">
            <span className="text-gradient">{product.name}</span>
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {(() => {
            const productImages = getProductImages(product)
            return (
              <div className="space-y-3">
                <Card variant="premium" padding="none" hover={false}>
                  <div className="bg-gradient-to-br from-brand-50 to-accent-50 h-80 lg:h-96 flex items-center justify-center rounded-2xl overflow-hidden">
                    {productImages.length > 0 && !imgErrors[activeImg] ? (
                      <img
                        src={productImages[activeImg]}
                        alt={product.name}
                        className="w-full h-full object-contain"
                        onError={() => setImgErrors((p) => ({ ...p, [activeImg]: true }))}
                      />
                    ) : (
                      <ImageOff size={64} className="text-surface-300/50" />
                    )}
                  </div>
                </Card>
                {productImages.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto no-scrollbar">
                    {productImages.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImg(i)}
                        className={`shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                          i === activeImg ? 'border-brand-500 shadow-glow' : 'border-surface-200 dark:border-surface-700 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )
          })()}

          <div>
            <Badge variant="brand" className="mb-3">
              {product.category?.name || 'Producto'}
            </Badge>
            <h1 className="text-3xl lg:text-4xl font-bold text-surface-900 dark:text-surface-100 mb-4">{product.name}</h1>
            {product.price > 0 && (
              <div className="text-2xl font-bold text-brand-600 mb-6">
                ${product.price.toLocaleString()}
              </div>
            )}
            <p className="text-surface-500 dark:text-surface-400 text-lg mb-8 leading-relaxed">{product.description}</p>

            {features.length > 0 && (
              <div className="mb-8">
                <h3 className="font-semibold text-surface-900 dark:text-surface-100 mb-4">Características principales</h3>
                <ul className="space-y-3">
                  {features.map((feat: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 text-surface-600 dark:text-surface-400">
                      <CheckCircle size={18} className="text-emerald-500 mt-0.5 shrink-0" /> {feat}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <Link to="/contacto" className="btn-primary">
                Solicitar Cotización
              </Link>
            </div>
          </div>
        </div>

        {Object.keys(specs).length > 0 && (
          <div className="mt-16">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Especificaciones técnicas</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-surface-200 to-transparent" />
            </div>
            <Card variant="premium" padding="none" hover={false}>
              <table className="w-full">
                <tbody>
                  {Object.entries(specs).map(([key, value], idx) => (
                    <tr
                      key={key}
                      className="border-b border-surface-100 dark:border-surface-700 last:border-0 transition-colors hover:bg-surface-50 dark:bg-surface-950"
                    >
                      <td className="py-4 px-6 font-medium text-surface-800 dark:text-surface-200 bg-surface-50 dark:bg-surface-950/50 w-1/3">{key}</td>
                      <td className="py-4 px-6 text-surface-600 dark:text-surface-400">{value as string}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        )}
      </div>

      <section className="relative bg-hero-gradient overflow-hidden mt-4">
        <div className="absolute inset-0 bg-mesh-1" />
        <div className="absolute inset-0 bg-mesh-2" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 text-center">
          <h2 className="section-title text-white mb-4">
            ¿Interesado en este <span className="text-gradient">producto</span>?
          </h2>
          <p className="section-subtitle text-surface-300 mb-8">
            Contáctanos para obtener más información y una cotización personalizada para tu proyecto.
          </p>
          <Link to="/contacto" className="btn-outline text-lg">
            Contactar Ahora
          </Link>
        </div>
      </section>
    </div>
  )
}
