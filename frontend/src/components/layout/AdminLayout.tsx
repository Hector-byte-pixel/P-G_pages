import { useState } from 'react'
import { Outlet, Link, useLocation, Navigate } from 'react-router-dom'
import {
  LayoutDashboard, Package, FolderTree, Lightbulb, Newspaper, Image, MessageSquare,
  BarChart3, Menu, X, LogOut, Sun, Moon, ChevronDown, Settings, ExternalLink
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useTheme } from '../../context/ThemeContext'

const sidebarLinks = [
  { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
  {
    label: 'Productos',
    icon: Package,
    children: [
      { label: 'Ver todos', path: '/admin/productos' },
      { label: 'Nuevo producto', path: '/admin/productos/nuevo' },
    ],
  },
  { label: 'Categorías', path: '/admin/categorias', icon: FolderTree },
  {
    label: 'Soluciones',
    icon: Lightbulb,
    children: [
      { label: 'Ver todas', path: '/admin/soluciones' },
      { label: 'Nueva solución', path: '/admin/soluciones/nuevo' },
    ],
  },
  {
    label: 'Artículos',
    icon: Newspaper,
    children: [
      { label: 'Ver todos', path: '/admin/articulos' },
      { label: 'Nuevo artículo', path: '/admin/articulos/nuevo' },
    ],
  },
  { label: 'Banners', path: '/admin/banners', icon: Image },
  { label: 'Mensajes', path: '/admin/mensajes', icon: MessageSquare },
  { label: 'Analíticas', path: '/admin/analiticas', icon: BarChart3 },
  { label: 'Configuración', path: '/admin/configuracion', icon: Settings },
]

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({})
  const location = useLocation()
  const { user, isAuthenticated, logout } = useAuth()
  const { dark, toggle } = useTheme()

  if (!isAuthenticated) return <Navigate to="/admin/login" replace />

  const toggleSubmenu = (label: string) => {
    setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }))
  }

  const getBreadcrumb = () => {
    for (const link of sidebarLinks) {
      if (link.path === location.pathname) return link.label
      if (link.children) {
        const child = link.children.find((c) => c.path === location.pathname)
        if (child) return `${link.label} / ${child.label}`
      }
    }
    return 'Panel de Administración'
  }

  return (
    <div className="flex h-screen bg-surface-50 dark:bg-surface-950 overflow-hidden">
      {sidebarOpen && (
        <div className="fixed inset-0 bg-surface-900/40 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-surface-900 flex flex-col transform transition-transform duration-300 ease-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="flex items-center justify-between h-16 px-5 border-b border-white/5">
          <Link to="/admin" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="absolute inset-0 bg-brand-400 rounded-lg blur-md opacity-30 group-hover:opacity-60 transition-opacity" />
              <Sun className="text-brand-400 relative z-10" size={20} />
            </div>
            <span className="font-bold text-white text-sm">Admin Panel</span>
          </Link>
          <button className="lg:hidden text-surface-400 hover:text-white transition-colors" onClick={() => setSidebarOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 no-scrollbar">
          {sidebarLinks.map((link) => (
            <div key={link.label}>
              {link.children ? (
                <>
                  <button
                    onClick={() => toggleSubmenu(link.label)}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-surface-400 hover:text-white hover:bg-white/5 transition-all duration-200"
                  >
                    <span className="flex items-center gap-3 text-sm">
                      <link.icon size={17} />
                      {link.label}
                    </span>
                    <ChevronDown size={14} className={`transition-transform duration-300 ${openMenus[link.label] ? 'rotate-180' : ''}`} />
                  </button>
                  {openMenus[link.label] && (
                    <div className="mt-1 ml-4 pl-4 border-l border-white/10 space-y-1 animate-fade-down">
                      {link.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          onClick={() => setSidebarOpen(false)}
                          className={`block px-3 py-2 rounded-xl text-sm transition-all duration-200 ${
                            location.pathname === child.path
                              ? 'text-brand-400 bg-brand-500/10 font-medium'
                              : 'text-surface-400 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={link.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                    location.pathname === link.path
                      ? 'text-brand-400 bg-brand-500/10 font-medium'
                      : 'text-surface-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <link.icon size={17} />
                  {link.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="border-t border-white/5 p-4 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-surface-900 font-bold text-sm shadow-glow">
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">{user?.username}</div>
              <div className="text-xs text-surface-500 dark:text-surface-400 capitalize">{user?.role}</div>
            </div>
            <button
              onClick={toggle}
              className="p-2 rounded-xl text-surface-400 hover:text-white hover:bg-white/5 transition-all"
              aria-label="Cambiar tema"
              title={dark ? 'Modo claro' : 'Modo oscuro'}
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
          <div className="flex gap-2">
            <Link to="/" target="_blank"
              className="flex-1 text-center text-xs bg-white/5 hover:bg-white/10 text-surface-400 hover:text-white py-2.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5">
              <ExternalLink size={11} /> Ver sitio
            </Link>
            <button onClick={logout}
              className="flex-1 text-center text-xs bg-red-500/10 hover:bg-red-500/20 text-red-400 py-2.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5">
              <LogOut size={11} /> Salir
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white/70 backdrop-blur-2xl border-b border-surface-100 dark:bg-surface-900/80 dark:border-surface-800 flex items-center px-5 lg:px-8 shrink-0">
          <button className="lg:hidden mr-3 text-surface-500 dark:text-surface-400 hover:text-surface-900 p-1.5 rounded-lg hover:bg-surface-100 dark:hover:text-surface-200 dark:hover:bg-surface-800 transition-all"
            onClick={() => setSidebarOpen(true)}>
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-3">
            <span className="text-xs text-surface-400 hidden sm:block">Admin</span>
            <span className="text-surface-300 hidden sm:block">/</span>
            <h1 className="text-sm font-medium text-surface-900 dark:text-surface-200">{getBreadcrumb()}</h1>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-5 lg:p-8 bg-surface-50 dark:bg-surface-950">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
