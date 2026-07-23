import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { solutionService } from '../../services/api'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { EmptyState } from '../../components/ui/Badge'

export default function SolutionDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [solution, setSolution] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      solutionService.getOne(Number(id))
        .then((r) => setSolution(r.data))
        .catch(() => {})
        .finally(() => setLoading(false))
    }
  }, [id])

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 animate-fade-in space-y-8">
        <div className="skeleton h-8 rounded-lg w-1/3" />
        <div className="skeleton h-64 md:h-80 rounded-2xl" />
        <div className="space-y-3">
          <div className="skeleton h-4 rounded-lg w-2/3" />
          <div className="skeleton h-4 rounded-lg w-1/2" />
        </div>
      </div>
    )
  }

  if (!solution) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20">
        <EmptyState
          icon={<ArrowLeft size={32} />}
          title="Solución no encontrada"
          description="La solución que buscas no existe o ha sido eliminada."
          action={
            <Link to="/soluciones" className="btn-primary">Volver a soluciones</Link>
          }
        />
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      <div className="bg-surface-100/50 border-b border-surface-100 dark:border-surface-700">
        <div className="max-w-4xl mx-auto px-6 py-3">
          <Link to="/soluciones" className="btn-ghost">
            <ArrowLeft size={16} /> Volver a soluciones
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="h-64 md:h-80 bg-hero-gradient rounded-2xl relative overflow-hidden flex items-center justify-center mb-10">
          <div className="absolute inset-0 bg-mesh-1" />
          <span className="relative text-6xl drop-shadow-lg">{solution.icon || '☀️'}</span>
        </div>

        <Badge variant="brand" className="mb-3">Solución</Badge>
        <h1 className="section-title mb-4">{solution.title}</h1>
        <p className="section-subtitle mb-10">{solution.description}</p>

        {solution.content && (
          <Card variant="premium" padding="lg">
            <div className="prose dark:prose-invert max-w-none text-surface-700 dark:text-surface-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: solution.content }} />
          </Card>
        )}
      </div>

      <div className="relative bg-hero-gradient py-16 overflow-hidden">
        <div className="absolute inset-0 bg-mesh-1" />
        <div className="absolute inset-0 bg-mesh-2" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h2 className="section-title text-white mb-4">
            Implementa esta <span className="text-gradient">solución</span> en tu proyecto
          </h2>
          <p className="text-surface-300 mb-8 max-w-xl mx-auto">
            Nuestro equipo te asesorará para integrar esta solución de forma eficiente y adaptada a tus necesidades.
          </p>
          <Link to="/contacto" className="btn-outline text-lg">
            Solicitar Información
          </Link>
        </div>
      </div>
    </div>
  )
}
