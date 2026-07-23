import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, ArrowRight } from 'lucide-react'
import { articleService } from '../../services/api'
import { Card, CardImage, CardBody, SkeletonCard } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'

export default function NewsPage() {
  const [articles, setArticles] = useState<any[]>([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const params: any = { published_only: true }
    if (filter !== 'all') params.type = filter
    articleService.getAll(params)
      .then((r) => setArticles(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [filter])

  const filters = [
    { value: 'all', label: 'Todo' },
    { value: 'news', label: 'Noticias' },
    { value: 'blog', label: 'Blog' },
    { value: 'case', label: 'Casos de Éxito' },
  ]

  const typeLabel = (type: string) =>
    type === 'news' ? 'Noticia' : type === 'blog' ? 'Blog' : 'Caso'

  const typeBadgeVariant = (type: string) =>
    type === 'news' ? 'brand' : type === 'blog' ? 'info' : 'success'

  return (
    <div>
      <section className="relative bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-mesh-1" />
        <div className="absolute inset-0 bg-mesh-2" />
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <Badge variant="info" className="mb-4">Blog</Badge>
          <h1 className="section-title text-white mb-4">
            Noticias y <span className="text-gradient">Blog</span>
          </h1>
          <p className="section-subtitle text-surface-300">
            Las últimas noticias, casos de éxito y artículos sobre energía solar.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-wrap gap-3 mb-10">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                filter === f.value
                  ? 'bg-brand-500 text-surface-900 dark:text-surface-100 shadow-lg shadow-brand-500/25'
                  : 'bg-surface-100 text-surface-600 dark:text-surface-400 hover:bg-surface-200 hover:text-surface-900 dark:text-surface-100'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-up">
            {(articles.length > 0 ? articles : [
              { id: 1, title: 'Nueva línea de inversores 2025', summary: 'Presentamos nuestra nueva generación de inversores híbridos con eficiencia récord.', type: 'news', created_at: '2025-06-15' },
              { id: 2, title: 'Cómo elegir el mejor panel solar', summary: 'Guía completa para seleccionar los paneles solares según tus necesidades.', type: 'blog', created_at: '2025-05-20' },
              { id: 3, title: 'Caso de éxito: Fábrica en Valencia', summary: 'Cómo una fábrica redujo su factura eléctrica en un 70% con energía solar.', type: 'case', created_at: '2025-04-10' },
            ]).map((article) => (
              <Link key={article.id} to={`/noticias/${article.id}`} className="block group">
                <Card variant="premium" padding="none">
                  <CardImage className="h-48">
                    {article.image_url ? (
                      <img src={article.image_url} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="h-full bg-hero-gradient flex items-center justify-center">
                        <div className="absolute inset-0 bg-mesh-1" />
                        <span className="relative text-4xl drop-shadow-lg">&#x1f4f0;</span>
                      </div>
                    )}
                  </CardImage>
                  <CardBody className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant={typeBadgeVariant(article.type)}>
                        {typeLabel(article.type)}
                      </Badge>
                      <span className="text-xs text-surface-400 flex items-center gap-1">
                        <Calendar size={12} /> {new Date(article.created_at).toLocaleDateString('es')}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-2 group-hover:text-brand-600 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-surface-500 dark:text-surface-400 text-sm line-clamp-2 mb-4">{article.summary}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 group-hover:text-brand-700 transition-colors">
                      Leer más <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
