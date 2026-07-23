import { useState, useEffect } from 'react'
import { Save, Loader2, Settings, CheckCircle } from 'lucide-react'
import { siteConfigService } from '../../services/api'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Card } from '../../components/ui/Card'

interface ConfigField {
  key: string
  label: string
  value: string
  description: string
  placeholder: string
}

const defaultFields: ConfigField[] = [
  { key: 'whatsapp_url', label: 'URL de WhatsApp', value: '', description: 'Enlace del bot de WhatsApp', placeholder: 'https://wa.me/521234567890?text=Hola' },
  { key: 'contact_email', label: 'Email de contacto', value: '', description: 'Email que se muestra en el sitio', placeholder: 'info@solarenergy.es' },
  { key: 'contact_phone', label: 'Teléfono', value: '', description: 'Teléfono de contacto', placeholder: '+34 900 123 456' },
  { key: 'contact_address', label: 'Dirección', value: '', description: 'Dirección física de la empresa', placeholder: 'Calle Principal 123, 28001 Madrid' },
]

export default function SiteConfigPage() {
  const [fields, setFields] = useState<ConfigField[]>(defaultFields)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    siteConfigService.getAll()
      .then((r) => {
        const serverConfigs: any[] = r.data || []
        const configMap: Record<string, string> = {}
        serverConfigs.forEach((c: any) => { configMap[c.key] = c.value || '' })

        setFields(defaultFields.map((f) => ({
          ...f,
          value: configMap[f.key] || '',
        })))
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const handleSave = async () => {
    setSaving(true)
    setSaved(false)
    try {
      for (const field of fields) {
        await siteConfigService.update(field.key, {
          value: field.value,
          description: field.description,
        })
      }
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch {} finally {
      setSaving(false)
    }
  }

  const updateField = (key: string, value: string) => {
    setFields((prev) => prev.map((f) => f.key === key ? { ...f, value } : f))
  }

  return (
    <div className="max-w-3xl space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-100 tracking-tight flex items-center gap-2">
          <Settings size={24} className="text-brand-500" />
          Configuración del Sitio
        </h2>
        <p className="text-surface-500 dark:text-surface-400 mt-1">Gestiona los datos de contacto y enlaces externos</p>
      </div>

      <Card padding="md">
        <div className="space-y-6">
          {loading ? (
            <div className="space-y-4 animate-pulse">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-2">
                  <div className="h-4 bg-surface-100 rounded-lg w-1/4" />
                  <div className="h-10 bg-surface-100 rounded-xl" />
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="space-y-5">
                {fields.map((field) => (
                  <div key={field.key}>
                    <Input
                      label={field.label}
                      value={field.value}
                      onChange={(e) => updateField(field.key, e.target.value)}
                      placeholder={field.placeholder}
                    />
                    <p className="text-xs text-surface-400 mt-1">{field.description}</p>
                  </div>
                ))}
              </div>

              <div className="divider" />

              <div className="flex items-center gap-3">
                <Button
                  onClick={handleSave}
                  loading={saving}
                  icon={!saving ? <Save size={18} /> : undefined}
                >
                  {saving ? 'Guardando...' : 'Guardar Cambios'}
                </Button>
                {saved && (
                  <span className="flex items-center gap-1.5 text-emerald-600 text-sm font-medium animate-scale-in">
                    <CheckCircle size={16} />
                    Cambios guardados
                  </span>
                )}
              </div>
            </>
          )}
        </div>
      </Card>
    </div>
  )
}
