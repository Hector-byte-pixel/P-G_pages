import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { Sun, Loader2 } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  if (isAuthenticated) return <Navigate to="/admin" replace />

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(username, password)
      navigate('/admin')
    } catch {
      setError('Usuario o contraseña incorrectos')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-hero-gradient flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh-1 opacity-40" />

      <div className="w-full max-w-md relative z-10 animate-fade-up">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2.5 mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-brand-400 rounded-xl blur-md opacity-40 animate-pulse-glow" />
              <Sun className="text-brand-400 relative z-10" size={40} />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">
              SOLAR<span className="text-gradient">ENERGY</span>
            </span>
          </div>
          <p className="text-surface-400 text-sm">Panel de Administración</p>
        </div>

        <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
          <h2 className="text-xl font-semibold text-surface-900 dark:text-surface-100">Iniciar Sesión</h2>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <Input
            label="Usuario"
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="admin"
          />

          <Input
            label="Contraseña"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Contraseña"
          />

          <Button
            type="submit"
            loading={loading}
            className="w-full justify-center"
          >
            {loading ? 'Ingresando...' : 'Ingresar'}
          </Button>

          <p className="text-xs text-surface-400 text-center">
            Usuario demo: admin / admin123
          </p>
        </form>
      </div>
    </div>
  )
}
