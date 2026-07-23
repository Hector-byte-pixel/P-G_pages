import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Package, FolderTree, Lightbulb, Newspaper, MessageSquare, Eye, TrendingUp, ArrowRight } from 'lucide-react'
import { analyticsService, contactService } from '../../services/api'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null)
  const [messages, setMessages] = useState<any[]>([])

  useEffect(() => {
    analyticsService.getDashboard().then((r) => setStats(r.data)).catch(() => {})
    contactService.getAll().then((r) => setMessages(r.data)).catch(() => {})
  }, [])

  const statCards = [
    { label: 'Productos', value: stats?.total_products || 0, icon: Package, gradient: 'from-brand-400 to-brand-600', link: '/admin/productos' },
    { label: 'Categorías', value: stats?.total_categories || 0, icon: FolderTree, gradient: 'from-emerald-400 to-emerald-600', link: '/admin/categorias' },
    { label: 'Artículos', value: stats?.total_articles || 0, icon: Newspaper, gradient: 'from-accent-400 to-accent-600', link: '/admin/articulos' },
    { label: 'Mensajes', value: stats?.unread_messages || 0, icon: MessageSquare, gradient: 'from-red-400 to-red-600', link: '/admin/mensajes', sub: `${stats?.total_messages || 0} totales` },
    { label: 'Visitas Totales', value: stats?.total_page_views || 0, icon: Eye, gradient: 'from-violet-400 to-violet-600', link: '/admin/analiticas' },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-100 tracking-tight">Dashboard</h2>
        <p className="text-surface-500 dark:text-surface-400 mt-1">Resumen general de tu sitio</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {statCards.map((card, i) => (
          <Link key={i} to={card.link}>
            <Card hover padding="md" className="h-full">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 bg-gradient-to-br ${card.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                  <card.icon size={20} className="text-white" />
                </div>
                <ArrowRight size={16} className="text-surface-300" />
              </div>
              <div className="text-2xl font-bold text-surface-900 dark:text-surface-100">{card.value}</div>
              <div className="text-sm text-surface-500 dark:text-surface-400">{card.label}</div>
              {card.sub && <div className="text-xs text-surface-400 mt-1">{card.sub}</div>}
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card padding="md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-surface-900 dark:text-surface-100">Accesos Rápidos</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Nuevo Producto', link: '/admin/productos/nuevo', icon: Package },
              { label: 'Nuevo Artículo', link: '/admin/articulos/nuevo', icon: Newspaper },
              { label: 'Ver Mensajes', link: '/admin/mensajes', icon: MessageSquare },
              { label: 'Analíticas', link: '/admin/analiticas', icon: TrendingUp },
            ].map((item, i) => (
              <Link key={i} to={item.link} className="flex items-center gap-3 p-3 bg-surface-50 rounded-xl hover:bg-brand-50 border border-surface-100 hover:border-brand-200 transition-all duration-300 group">
                <item.icon size={18} className="text-brand-500 group-hover:text-brand-600 transition-colors" />
                <span className="text-sm font-medium text-surface-700 group-hover:text-surface-900 dark:text-surface-100 transition-colors">{item.label}</span>
              </Link>
            ))}
          </div>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-surface-900 dark:text-surface-100">Últimos Mensajes</h3>
            <Link to="/admin/mensajes" className="text-sm text-brand-600 hover:text-brand-700 font-medium transition-colors">Ver todos</Link>
          </div>
          <div className="space-y-3">
            {messages.slice(0, 5).map((msg: any) => (
              <div key={msg.id} className="flex items-start justify-between p-3 bg-surface-50 rounded-xl border border-surface-100">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-surface-900 dark:text-surface-100 truncate">{msg.name}</span>
                    {!msg.is_read && <Badge variant="warning">&nbsp;</Badge>}
                  </div>
                  <p className="text-xs text-surface-500 dark:text-surface-400 truncate max-w-[250px]">{msg.message}</p>
                </div>
                <span className="text-xs text-surface-400 shrink-0 ml-2">{new Date(msg.created_at).toLocaleDateString('es')}</span>
              </div>
            ))}
            {messages.length === 0 && (
              <p className="text-sm text-surface-400 text-center py-4">No hay mensajes aún</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
