import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Shield, Zap, Globe, Sun, ArrowRight } from 'lucide-react'
import { solutionService } from '../../services/api'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'

export default function SolutionsPage() {
  const [solutions, setSolutions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    solutionService.getAll()
      .then((r) => setSolutions(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const defaultSolutions = [
    { id: 1, title: 'Soluciones Residenciales', description: 'Independencia energética para tu hogar con sistemas de almacenamiento y paneles solares.', slug: 'soluciones-residenciales' },
    { id: 2, title: 'Comercial e Industrial', description: 'Optimiza el consumo energético de tu empresa con nuestras soluciones C&I.', slug: 'soluciones-comerciales' },
    { id: 3, title: 'Off-Grid', description: 'Sistemas autónomos para zonas sin acceso a la red eléctrica.', slug: 'soluciones-offgrid' },
    { id: 4, title: 'RV y Caravanas', description: 'Sistemas de energía portátiles para vehículos recreativos.', slug: 'soluciones-rv' },
  ]

  const icons = [Shield, Zap, Globe, Sun]
  const displaySolutions = solutions.length > 0 ? solutions : defaultSolutions

  return (
    <div>
      <section className="relative bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-mesh-1" />
        <div className="absolute inset-0 bg-mesh-2" />
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <Badge variant="info" className="mb-4">Soluciones</Badge>
          <h1 className="section-title text-white mb-4">
            Nuestras <span className="text-gradient">Soluciones</span>
          </h1>
          <p className="section-subtitle text-surface-300">
            Soluciones integrales de energía solar para hogares, empresas e industrias. Diseñadas a medida para cada necesidad.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {loading ? (
          <div className="space-y-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card-premium p-8 animate-pulse">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-24 h-24 bg-surface-100 rounded-2xl shrink-0" />
                  <div className="flex-1 space-y-3 w-full text-center md:text-left">
                    <div className="h-6 bg-surface-100 rounded-lg w-2/3 mx-auto md:mx-0" />
                    <div className="h-4 bg-surface-100 rounded-lg w-full" />
                  </div>
                  <div className="h-6 w-6 bg-surface-100 rounded-lg shrink-0" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-8 animate-fade-up">
            {displaySolutions.map((sol, i) => {
              const Icon = icons[i % 4]
              return (
                <Link
                  key={sol.id}
                  to={`/soluciones/${sol.id}`}
                  className="block group"
                >
                  <Card variant="premium" padding="lg">
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                      <div className="w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 bg-gradient-to-br from-brand-100 to-brand-200 group-hover:from-brand-200 group-hover:to-brand-300 transition-all duration-500">
                        <Icon className="text-brand-700 group-hover:scale-110 transition-transform duration-500" size={36} />
                      </div>
                      <div className="flex-1 text-center md:text-left">
                        <h3 className="text-xl font-semibold text-surface-900 dark:text-surface-100 mb-2 group-hover:text-brand-600 transition-colors">
                          {sol.title}
                        </h3>
                        <p className="text-surface-500 dark:text-surface-400 leading-relaxed">
                          {sol.description || 'Solución integral de energía solar adaptada a tus necesidades.'}
                        </p>
                      </div>
                      <div className="shrink-0 w-12 h-12 rounded-full bg-surface-50 dark:bg-surface-950 flex items-center justify-center group-hover:bg-brand-500 transition-all duration-500">
                        <ArrowRight className="text-surface-400 group-hover:text-white transition-all duration-500 group-hover:translate-x-0.5" size={22} />
                      </div>
                    </div>
                  </Card>
                </Link>
              )
            })}
          </div>
        )}
      </div>

      <div className="divider max-w-7xl mx-auto" />

      <section className="relative bg-hero-gradient overflow-hidden mt-0">
        <div className="absolute inset-0 bg-mesh-1" />
        <div className="absolute inset-0 bg-mesh-2" />
        <div className="relative max-w-4xl mx-auto px-6 py-16 text-center">
          <h2 className="section-title text-white mb-4">
            ¿No encuentras lo que <span className="text-gradient">buscas</span>?
          </h2>
          <p className="section-subtitle text-surface-300 mb-8">
            Contáctanos y te ayudaremos a encontrar la solución perfecta para tu proyecto.
          </p>
          <Link to="/contacto" className="btn-outline text-lg">
            Contactar
          </Link>
        </div>
      </section>
    </div>
  )
}
