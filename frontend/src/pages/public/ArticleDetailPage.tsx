import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, User, ArrowRight } from 'lucide-react'
import { articleService } from '../../services/api'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { EmptyState } from '../../components/ui/Badge'

export default function ArticleDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [article, setArticle] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      articleService.getOne(Number(id))
        .then((r) => setArticle(r.data))
        .catch(() => {})
        .finally(() => setLoading(false))
    }
  }, [id])

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 animate-fade-in space-y-6">
        <div className="skeleton h-6 rounded-lg w-1/3" />
        <div className="skeleton h-64 md:h-96 rounded-2xl" />
        <div className="space-y-3">
          <div className="skeleton h-4 rounded-lg w-2/3" />
          <div className="skeleton h-4 rounded-lg w-1/2" />
        </div>
      </div>
    )
  }

  if (!article) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20">
        <EmptyState
          icon={<ArrowLeft size={32} />}
          title="Artículo no encontrado"
          description="El artículo que buscas no existe o ha sido eliminado."
          action={
            <Link to="/noticias" className="btn-primary">Volver a noticias</Link>
          }
        />
      </div>
    )
  }

  const typeLabel = article.type === 'news' ? 'Noticia' : article.type === 'blog' ? 'Blog' : 'Caso de Éxito'
  const typeBadge = article.type === 'news' ? 'brand' : article.type === 'blog' ? 'info' : 'success'

  return (
    <div className="animate-fade-in">
      <div className="bg-surface-100/50 dark:bg-surface-900/50 border-b border-surface-100 dark:border-surface-700">
        <div className="max-w-4xl mx-auto px-6 py-3">
          <Link to="/noticias" className="btn-ghost">
            <ArrowLeft size={16} /> Volver a noticias
          </Link>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-6 py-12">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <Badge variant={typeBadge}>{typeLabel}</Badge>
          <span className="text-sm text-surface-400 flex items-center gap-1">
            <Calendar size={14} /> {new Date(article.created_at).toLocaleDateString('es')}
          </span>
          <span className="text-sm text-surface-400 flex items-center gap-1">
            <User size={14} /> Admin
          </span>
        </div>

        <h1 className="section-title mb-8">{article.title}</h1>

        {article.image_url && (
          <div className="rounded-2xl overflow-hidden mb-10">
            <img
              src={article.image_url}
              alt={article.title}
              className="w-full h-64 md:h-96 object-contain bg-surface-100"
            />
          </div>
        )}

        <Card variant="premium" padding="lg" className="mb-10">
          <p className="text-lg text-surface-600 dark:text-surface-400 leading-relaxed">
            {article.summary}
          </p>
        </Card>

        {article.content && (
          <div className="prose dark:prose-invert max-w-none text-surface-700 dark:text-surface-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: article.content }} />
        )}
      </article>

      <div className="divider max-w-4xl mx-auto" />

      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-100 mb-2">Más noticias</h2>
        <p className="text-surface-500 dark:text-surface-400 mb-8">Descubre más artículos, noticias y casos de éxito sobre energía solar.</p>
        <Link to="/noticias" className="btn-secondary inline-flex items-center gap-2">
          Ver todas las noticias <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  )
}
