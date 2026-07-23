import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Edit3, Trash2, FileText, Image } from 'lucide-react'
import { articleService } from '../../services/api'
import { Button } from '../../components/ui/Button'
import { Badge, PageHeader, EmptyState } from '../../components/ui/Badge'
import { SkeletonCard } from '../../components/ui/Card'

export default function AdminArticles() {
  const [articles, setArticles] = useState<any[]>([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    const params: any = { limit: 200, published_only: false }
    if (filter !== 'all') params.type = filter
    articleService.getAll(params).then((r) => setArticles(r.data)).catch(() => {}).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [filter])

  const handleDelete = async (id: number) => {
    if (!confirm('Eliminar este artículo?')) return
    try { await articleService.delete(id); load() } catch {}
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Artículos" subtitle={`${articles.length} artículos`}>
        <Link to="/admin/articulos/nuevo" className="btn-primary text-sm px-4 py-2 rounded-lg inline-flex items-center gap-2">
          <Plus size={16} /> Nuevo Artículo
        </Link>
      </PageHeader>

      <div className="flex gap-2">
        {['all', 'news', 'blog', 'case'].map((f) => (
          <Button
            key={f}
            variant={filter === f ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'Todo' : f === 'news' ? 'Noticias' : f === 'blog' ? 'Blog' : 'Casos'}
          </Button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => <SkeletonCard key={i} />)}
        </div>
      ) : articles.length === 0 ? (
        <EmptyState
          icon={<FileText size={48} />}
          title="No hay artículos"
          description="Crea tu primer artículo para comenzar a publicar contenido."
          action={<Link to="/admin/articulos/nuevo" className="btn-primary text-sm px-4 py-2 rounded-lg inline-flex items-center gap-2"><Plus size={16} /> Nuevo Artículo</Link>}
        />
      ) : (
        <div className="card-premium overflow-hidden">
          <table className="w-full">
            <thead className="bg-surface-50 dark:bg-surface-800 border-b border-surface-100 dark:border-surface-700">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400">Imagen</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400">Título</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400 hidden md:table-cell">Tipo</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400 hidden sm:table-cell">Publicado</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100 dark:divide-surface-700">
              {articles.map((a: any) => (
                <tr key={a.id} className="hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
                  <td className="py-3 px-4">
                    <div className="w-12 h-12 rounded-lg bg-surface-100 overflow-hidden flex items-center justify-center">
                      {a.image_url ? (
                        <img src={a.image_url} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <Image size={16} className="text-surface-300" />
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4 font-medium text-surface-900 dark:text-surface-100 text-sm">{a.title}</td>
                  <td className="py-3 px-4 text-sm text-surface-500 dark:text-surface-400 hidden md:table-cell uppercase">{a.type}</td>
                  <td className="py-3 px-4 hidden sm:table-cell">
                    <Badge variant={a.is_published ? 'success' : 'warning'}>
                      {a.is_published ? 'Publicado' : 'Borrador'}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link to={`/admin/articulos/editar/${a.id}`}>
                        <Button variant="ghost" size="sm" icon={<Edit3 size={16} />} />
                      </Link>
                      <Button variant="danger" size="sm" icon={<Trash2 size={16} />} onClick={() => handleDelete(a.id)} />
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
