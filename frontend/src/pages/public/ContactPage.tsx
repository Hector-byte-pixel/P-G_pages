import { useState } from 'react'
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react'
import { contactService } from '../../services/api'
import { Input, Textarea } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', country: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSending(true)
    try {
      await contactService.send(form)
      setSent(true)
      setForm({ name: '', email: '', phone: '', company: '', country: '', message: '' })
    } catch {
      setError('Error al enviar el mensaje. Intente de nuevo.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div>
      <section className="relative bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-mesh-1" />
        <div className="absolute inset-0 bg-mesh-2" />
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <h1 className="section-title text-white mb-4">
            <span className="text-gradient">Contacto</span>
          </h1>
          <p className="section-subtitle text-surface-300">
            Estamos aquí para ayudarte. Contáctanos para cualquier consulta sobre nuestros productos y soluciones.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            {sent ? (
              <Card variant="premium" padding="lg" className="text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-100 mb-2">Mensaje enviado</h2>
                <p className="text-surface-500 dark:text-surface-400">Gracias por contactarnos. Te responderemos en breve.</p>
              </Card>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Input label="Nombre *" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  <Input label="Email *" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  <Input label="Teléfono" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  <Input label="País" type="text" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
                  <div className="md:col-span-2">
                    <Input label="Empresa" type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                  </div>
                </div>
                <Textarea label="Mensaje *" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <Button type="submit" variant="primary" loading={sending} icon={<Send size={18} />}>
                  Enviar Mensaje
                </Button>
              </form>
            )}
          </div>

          <div className="space-y-8">
            <Card variant="premium" padding="lg">
              <h3 className="text-xl font-semibold text-surface-900 dark:text-surface-100 mb-6">Información de Contacto</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-brand-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={18} className="text-brand-600" />
                  </div>
                  <div>
                    <p className="font-medium text-surface-900 dark:text-surface-100">Dirección</p>
                    <p className="text-surface-500 dark:text-surface-400 text-sm">Calle Principal 123<br />28001 Madrid, España</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-brand-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                    <Phone size={18} className="text-brand-600" />
                  </div>
                  <div>
                    <p className="font-medium text-surface-900 dark:text-surface-100">Teléfono</p>
                    <p className="text-surface-500 dark:text-surface-400 text-sm">+34 900 123 456</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-brand-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                    <Mail size={18} className="text-brand-600" />
                  </div>
                  <div>
                    <p className="font-medium text-surface-900 dark:text-surface-100">Email</p>
                    <p className="text-surface-500 dark:text-surface-400 text-sm">info@solarenergy.es</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card variant="premium" padding="lg">
              <h3 className="font-semibold text-surface-900 dark:text-surface-100 mb-3">Horario de Atención</h3>
              <div className="space-y-1">
                <p className="text-surface-500 dark:text-surface-400 text-sm">Lunes a Viernes: 9:00 - 18:00</p>
                <p className="text-surface-500 dark:text-surface-400 text-sm">Sábados: 9:00 - 13:00</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
