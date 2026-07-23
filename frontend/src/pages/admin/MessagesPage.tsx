import { useState, useEffect } from 'react'
import { Trash2, CheckCircle, Mail, User, Building, Phone, MessageSquare } from 'lucide-react'
import { contactService } from '../../services/api'
import { Button } from '../../components/ui/Button'
import { Badge, PageHeader, EmptyState } from '../../components/ui/Badge'
import { SkeletonCard } from '../../components/ui/Card'

export default function AdminMessages() {
  const [messages, setMessages] = useState<any[]>([])
  const [selected, setSelected] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    contactService.getAll().then((r) => setMessages(r.data)).catch(() => {}).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleMarkRead = async (id: number) => {
    try {
      await contactService.markRead(id)
      load()
    } catch {}
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Eliminar este mensaje?')) return
    try {
      await contactService.delete(id)
      if (selected?.id === id) setSelected(null)
      load()
    } catch {}
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Mensajes de Contacto"
        subtitle={`${messages.length} mensajes | ${messages.filter((m) => !m.is_read).length} sin leer`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 card-premium overflow-hidden max-h-[600px] overflow-y-auto p-0">
          {loading ? (
            <div className="p-4 space-y-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse space-y-2 p-4">
                  <div className="h-4 bg-surface-100 rounded w-2/3" />
                  <div className="h-3 bg-surface-100 rounded w-full" />
                  <div className="h-3 bg-surface-100 rounded w-1/4" />
                </div>
              ))}
            </div>
          ) : messages.length === 0 ? (
            <EmptyState
              icon={<MessageSquare size={40} />}
              title="No hay mensajes"
              description="Los mensajes de contacto aparecerán aquí."
            />
          ) : (
            messages.map((msg: any) => (
              <div
                key={msg.id}
                onClick={() => { setSelected(msg); if (!msg.is_read) handleMarkRead(msg.id) }}
                className={`p-4 border-b border-surface-100 cursor-pointer hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors ${
                  selected?.id === msg.id ? 'bg-brand-50 border-l-4 border-l-brand-500' : ''
                } ${!msg.is_read ? 'bg-accent-50/50' : ''}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-surface-900 dark:text-surface-100 text-sm">{msg.name}</span>
                  {!msg.is_read && <span className="w-2 h-2 bg-accent-500 rounded-full" />}
                </div>
                <p className="text-xs text-surface-500 dark:text-surface-400 truncate">{msg.message}</p>
                <span className="text-xs text-surface-400">{new Date(msg.created_at).toLocaleDateString('es')}</span>
              </div>
            ))
          )}
        </div>

        <div className="lg:col-span-2">
          {selected ? (
            <div className="card-premium p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-surface-900 dark:text-surface-100">{selected.name}</h3>
                <div className="flex items-center gap-2">
                  {!selected.is_read && (
                    <Button variant="ghost" size="sm" icon={<CheckCircle size={14} />} onClick={() => handleMarkRead(selected.id)}>
                      Marcar leído
                    </Button>
                  )}
                  <Button variant="danger" size="sm" icon={<Trash2 size={16} />} onClick={() => handleDelete(selected.id)} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-surface-600 dark:text-surface-400">
                  <Mail size={16} className="text-surface-400" /> {selected.email}
                </div>
                {selected.phone && (
                  <div className="flex items-center gap-2 text-surface-600 dark:text-surface-400">
                    <Phone size={16} className="text-surface-400" /> {selected.phone}
                  </div>
                )}
                {selected.company && (
                  <div className="flex items-center gap-2 text-surface-600 dark:text-surface-400">
                    <Building size={16} className="text-surface-400" /> {selected.company}
                  </div>
                )}
                {selected.country && (
                  <div className="flex items-center gap-2 text-surface-600 dark:text-surface-400">
                    <User size={16} className="text-surface-400" /> {selected.country}
                  </div>
                )}
              </div>

              <div className="bg-surface-50 rounded-lg p-4">
                <p className="text-surface-700 whitespace-pre-wrap">{selected.message}</p>
              </div>

              <div className="text-xs text-surface-400">
                Recibido: {new Date(selected.created_at).toLocaleString('es')}
              </div>
            </div>
          ) : (
            <div className="card-premium p-12 text-center">
              <Mail size={48} className="text-surface-300 mx-auto mb-4" />
              <p className="text-surface-500 dark:text-surface-400">Selecciona un mensaje para ver los detalles</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
