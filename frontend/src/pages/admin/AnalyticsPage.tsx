import { useState, useEffect } from 'react'
import { Eye, TrendingUp, Globe, FileText } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { analyticsService } from '../../services/api'
import { PageHeader, EmptyState } from '../../components/ui/Badge'
import { Card, SkeletonCard } from '../../components/ui/Card'

const COLORS = ['#f7c520', '#0ea5e9', '#10b981', '#8b5cf6', '#f43f5e', '#f59e0b', '#06b6d4', '#84cc16', '#ec4899', '#6366f1']

export default function AdminAnalytics() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    analyticsService.getSummary().then((r) => setData(r.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <PageHeader title="Analíticas" subtitle="Estadísticas de visitas y comportamiento" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => <SkeletonCard key={i} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Analíticas del Sitio" subtitle="Estadísticas de visitas y comportamiento" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Visitas Totales', value: data?.total_views || 0, icon: Eye, color: 'text-accent-600', bg: 'bg-accent-100' },
          { label: 'Visitas Hoy', value: data?.views_today || 0, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-100' },
          { label: 'Esta Semana', value: data?.views_this_week || 0, icon: Globe, color: 'text-brand-600', bg: 'bg-brand-100' },
          { label: 'Páginas Populares', value: data?.popular_pages?.length || 0, icon: FileText, color: 'text-brand-600', bg: 'bg-brand-100' },
        ].map((stat, i) => (
          <Card key={i} variant="premium" padding="lg" hover={false}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-surface-500 dark:text-surface-400">{stat.label}</span>
              <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center`}>
                <stat.icon size={20} className={stat.color} />
              </div>
            </div>
            <div className="text-2xl font-bold text-surface-900 dark:text-surface-100">{stat.value.toLocaleString()}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="premium" hover={false}>
          <h3 className="font-semibold text-surface-900 dark:text-surface-100 mb-4">Visitas Diarias (Última Semana)</h3>
          {data?.daily_views?.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.daily_views}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#f7c520" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-surface-400">Sin datos disponibles</div>
          )}
        </Card>

        <Card variant="premium" hover={false}>
          <h3 className="font-semibold text-surface-900 dark:text-surface-100 mb-4">Páginas Más Visitadas</h3>
          {data?.popular_pages?.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={data.popular_pages} dataKey="count" nameKey="path" cx="50%" cy="50%" outerRadius={100} label={({ path, count }: { path: string; count: number }) => `${path} (${count})`}>
                  {data.popular_pages.map((_: any, idx: number) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-surface-400">Sin datos disponibles</div>
          )}
        </Card>
      </div>

      <Card variant="premium" hover={false} padding="none">
        <div className="p-6 pb-0">
          <h3 className="font-semibold text-surface-900 dark:text-surface-100">Páginas Populares</h3>
        </div>
        <div className="overflow-hidden mt-4">
          <table className="w-full">
            <thead className="bg-surface-50 dark:bg-surface-800 border-b border-surface-100 dark:border-surface-700">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400">Página</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400">Visitas</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400 hidden sm:table-cell">%</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100 dark:divide-surface-700">
              {data?.popular_pages?.map((page: any, i: number) => {
                const pct = data.total_views > 0 ? ((page.count / data.total_views) * 100).toFixed(1) : 0
                return (
                  <tr key={i} className="hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
                    <td className="py-3 px-4 text-sm text-surface-900 dark:text-surface-100">{page.path}</td>
                    <td className="py-3 px-4 text-sm text-surface-600 dark:text-surface-400 text-right">{page.count.toLocaleString()}</td>
                    <td className="py-3 px-4 text-sm text-surface-500 dark:text-surface-400 text-right hidden sm:table-cell">{pct}%</td>
                  </tr>
                )
              })}
              {(!data?.popular_pages || data.popular_pages.length === 0) && (
                <tr><td colSpan={3} className="py-8 text-center text-surface-400">Sin datos</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
