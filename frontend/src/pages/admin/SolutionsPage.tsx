import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Edit3, Trash2, Zap, Image } from 'lucide-react'
import { solutionService } from '../../services/api'
import { Button } from '../../components/ui/Button'
import { Badge, PageHeader, EmptyState } from '../../components/ui/Badge'
import { SkeletonCard } from '../../components/ui/Card'

export default function AdminSolutions() {
  const [solutions, setSolutions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    solutionService.getAll().then((r) => setSolutions(r.data)).catch(() => {}).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleDelete = async (id: number) => {
    if (!confirm('Eliminar esta solución?')) return
    try { await solutionService.delete(id); load() } catch {}
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Soluciones" subtitle={`${solutions.length} soluciones`}>
        <Link to="/admin/soluciones/nuevo">
          <Button icon={<Plus size={16} />}>Nueva Solución</Button>
        </Link>
      </PageHeader>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => <SkeletonCard key={i} />)}
        </div>
      ) : solutions.length === 0 ? (
        <EmptyState
          icon={<Zap size={48} />}
          title="No hay soluciones"
          description="Crea tu primera solución desde el botón superior."
        />
      ) : (
        <div className="card-premium overflow-hidden">
          <table className="w-full">
            <thead className="bg-surface-50 dark:bg-surface-800 border-b border-surface-100 dark:border-surface-700">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400">Imagen</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400">Título</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400 hidden md:table-cell">Descripción</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400 hidden sm:table-cell">Estado</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100 dark:divide-surface-700">
              {solutions.map((s: any) => (
                <tr key={s.id} className="hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
                  <td className="py-3 px-4">
                    <div className="w-12 h-12 rounded-lg bg-surface-100 overflow-hidden flex items-center justify-center">
                      {s.image_url ? (
                        <img src={s.image_url} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <Image size={16} className="text-surface-300" />
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4 font-medium text-surface-900 dark:text-surface-100 text-sm">{s.title}</td>
                  <td className="py-3 px-4 text-sm text-surface-500 dark:text-surface-400 hidden md:table-cell truncate max-w-xs">{s.description}</td>
                  <td className="py-3 px-4 hidden sm:table-cell">
                    <Badge variant={s.is_active ? 'success' : 'default'}>
                      {s.is_active ? 'Activo' : 'Inactivo'}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link to={`/admin/soluciones/editar/${s.id}`}>
                        <Button variant="ghost" size="sm" className="!px-2">
                          <Edit3 size={16} />
                        </Button>
                      </Link>
                      <Button variant="danger" size="sm" icon={<Trash2 size={16} />} onClick={() => handleDelete(s.id)} />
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
