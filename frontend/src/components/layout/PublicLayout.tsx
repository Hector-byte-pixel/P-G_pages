import { useState, useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import {
  Sun, Menu, X, ChevronDown, Phone, Mail, MapPin,
  Facebook, Linkedin, Youtube, Instagram, ArrowUpRight, Sparkles, Moon
} from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

const navLinks = [
  { label: 'Inicio', path: '/' },
  {
    label: 'Productos',
    path: '/productos',
    children: [
      { label: 'Inversores Híbridos', path: '/productos?cat=1' },
      { label: 'Inversores Off-Grid', path: '/productos?cat=2' },
      { label: 'Almacenamiento', path: '/productos?cat=3' },
      { label: 'Controladores', path: '/productos?cat=4' },
      { label: 'Sistemas RV', path: '/productos?cat=5' },
      { label: 'Accesorios', path: '/productos?cat=6' },
    ],
  },
  { label: 'Soluciones', path: '/soluciones' },
  { label: 'Noticias', path: '/noticias' },
  { label: 'Contacto', path: '/contacto' },
]

const footerProducts = [
  { label: 'Inversores Híbridos', path: '/productos?cat=1' },
  { label: 'Inversores Off-Grid', path: '/productos?cat=2' },
  { label: 'Almacenamiento', path: '/productos?cat=3' },
  { label: 'Controladores', path: '/productos?cat=4' },
  { label: 'Sistemas RV', path: '/productos?cat=5' },
  { label: 'Accesorios', path: '/productos?cat=6' },
]

const footerSolutions = [
  { label: 'Residencial', path: '/soluciones' },
  { label: 'Comercial e Industrial', path: '/soluciones' },
  { label: 'Off-Grid', path: '/soluciones' },
  { label: 'RV y Caravanas', path: '/soluciones' },
]

const footerCompany = [
  { label: 'Sobre Nosotros', path: '/noticias' },
  { label: 'Noticias', path: '/noticias' },
  { label: 'Blog', path: '/noticias' },
  { label: 'Contacto', path: '/contacto' },
]

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Instagram, href: '#', label: 'Instagram' },
]

export default function PublicLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const location = useLocation()
  const { dark, toggle } = useTheme()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
    setActiveDropdown(null)
  }, [location])

  return (
    <div className="flex flex-col min-h-screen bg-surface-50">
      <div className={`hidden lg:block w-full z-40 transition-all duration-500 ${
        scrolled ? 'bg-surface-900/95 backdrop-blur-xl border-b border-white/5 py-1' : 'bg-surface-900 py-2'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-surface-300 text-xs font-medium tracking-wide">
          <div className="flex items-center gap-8">
            <span className="flex items-center gap-1.5 hover:text-brand-400 transition-colors cursor-pointer">
              <MapPin size={12} className="text-brand-400" /> Calle Principal 123, Madrid
            </span>
            <span className="flex items-center gap-1.5 hover:text-brand-400 transition-colors cursor-pointer">
              <Phone size={12} className="text-brand-400" /> +34 900 123 456
            </span>
            <span className="flex items-center gap-1.5 hover:text-brand-400 transition-colors cursor-pointer">
              <Mail size={12} className="text-brand-400" /> info@solarenergy.es
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={toggle}
              className="p-2 rounded-lg hover:bg-white/10 hover:text-white transition-all text-xs"
              aria-label="Cambiar tema"
              title={dark ? 'Modo claro' : 'Modo oscuro'}
            >
              {dark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            {['ES', 'EN'].map((lang) => (
              <button key={lang} className="px-3 py-1 rounded-lg hover:bg-white/10 hover:text-white transition-all text-xs">
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/70 backdrop-blur-2xl shadow-soft border-b border-surface-100/50 dark:bg-surface-900/80 dark:border-surface-800/50'
            : 'bg-white/90 dark:bg-surface-900/90'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-[72px]">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-brand-400 rounded-full blur-lg opacity-40 group-hover:opacity-70 transition-opacity" />
                <Sun className="text-brand-500 relative z-10 group-hover:scale-110 transition-transform duration-300" size={30} />
              </div>
              <div className="flex items-baseline gap-0.5">
                <span className="text-xl font-black tracking-tight text-surface-900 dark:text-white">SOLAR</span>
                <span className="text-xl font-black tracking-tight text-brand-500">ENERGY</span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((item) => (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={item.children ? '#' : item.path}
                    onClick={(e) => item.children && e.preventDefault()}
                    className={`relative px-4 py-2.5 rounded-xl flex items-center gap-1 text-sm font-medium transition-all duration-300 ${
                      location.pathname === item.path
                        ? 'text-brand-600 bg-brand-50 dark:text-brand-400 dark:bg-brand-500/10'
                        : 'text-surface-600 hover:text-surface-900 hover:bg-surface-100 dark:text-surface-400 dark:hover:text-surface-200 dark:hover:bg-surface-800'
                    }`}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-300 ${activeDropdown === item.label ? 'rotate-180' : ''}`}
                      />
                    )}
                  </Link>

                    {item.children && activeDropdown === item.label && (
                      <div className="absolute top-full left-0 mt-2 w-60 bg-white/90 backdrop-blur-2xl rounded-2xl shadow-soft-lg border border-surface-100 py-3 animate-fade-down z-50 dark:bg-surface-800/95 dark:border-surface-700">
                        <div className="px-3 pb-2 mb-2 border-b border-surface-100 dark:border-surface-700">
                          <span className="text-2xs font-semibold text-surface-400 dark:text-surface-300 uppercase tracking-wider">{item.label}</span>
                        </div>
                        {item.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className="block mx-2 px-3 py-2 text-sm text-surface-600 hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-all duration-200 dark:text-surface-400 dark:hover:text-brand-400 dark:hover:bg-brand-500/10"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                </div>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <Link to="/contacto" className="btn-primary text-sm py-2.5 px-5">
                Cotizar <Sparkles size={14} />
              </Link>
            </div>

            <button
              className="lg:hidden p-2.5 text-surface-600 hover:text-surface-900 rounded-xl hover:bg-surface-100 transition-all"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menú"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-[600px]' : 'max-h-0'}`}>
          <div className="bg-white border-t border-surface-100 shadow-lg dark:bg-surface-900 dark:border-surface-800">
            <nav className="px-6 py-4 space-y-1">
              {navLinks.map((item) => (
                <div key={item.path}>
                  {item.children ? (
                    <>
                      <button
                        onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                        className="w-full flex items-center justify-between py-3 px-3 text-surface-700 hover:text-brand-600 rounded-xl text-sm font-medium transition-colors dark:text-surface-300 dark:hover:text-brand-400"
                      >
                        {item.label}
                        <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === item.label ? 'rotate-180' : ''}`} />
                      </button>
                      {activeDropdown === item.label && (
                        <div className="ml-4 space-y-1 border-l-2 border-brand-200 pl-4 animate-fade-down">
                          {item.children.map((child) => (
                            <Link key={child.path} to={child.path} className="block py-2 text-sm text-surface-500 hover:text-brand-600 transition-colors">
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      className={`block py-3 px-3 rounded-xl text-sm font-medium transition-colors ${
                        location.pathname === item.path ? 'text-brand-600 bg-brand-50 dark:text-brand-400 dark:bg-brand-500/10' : 'text-surface-700 hover:text-brand-600 hover:bg-surface-50 dark:text-surface-300 dark:hover:text-brand-400 dark:hover:bg-surface-800'
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-3">
                <Link to="/contacto" className="btn-primary w-full justify-center text-sm">
                  Solicitar Cotización <ArrowUpRight size={14} />
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-surface-900 text-surface-300 relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh-1 opacity-30" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-16">
            <div className="lg:col-span-4">
              <Link to="/" className="inline-flex items-center gap-3 mb-6 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-brand-400 rounded-full blur-md opacity-30 group-hover:opacity-60 transition-opacity" />
                  <Sun className="text-brand-400 relative z-10" size={28} />
                </div>
                <span className="text-xl font-black tracking-tight text-white">SOLAR<span className="text-brand-400">ENERGY</span></span>
              </Link>
              <p className="text-surface-400 text-sm leading-relaxed mb-6 max-w-sm">
                Proveemos soluciones de energía solar innovadoras y sostenibles para hogares, empresas e industrias en más de 30 países.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl bg-white/5 hover:bg-brand-500 hover:text-surface-900 flex items-center justify-center transition-all duration-300 hover:shadow-glow text-surface-400 hover:scale-110"
                  >
                    <social.icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-white font-semibold text-sm tracking-wide mb-5 uppercase">Productos</h4>
              <ul className="space-y-3">
                {footerProducts.map((item) => (
                  <li key={item.label}>
                    <Link to={item.path} className="text-surface-400 hover:text-brand-400 transition-colors text-sm flex items-center gap-1 group">
                      <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">›</span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-white font-semibold text-sm tracking-wide mb-5 uppercase">Soluciones</h4>
              <ul className="space-y-3">
                {footerSolutions.map((item) => (
                  <li key={item.label}>
                    <Link to={item.path} className="text-surface-400 hover:text-brand-400 transition-colors text-sm flex items-center gap-1 group">
                      <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">›</span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-white font-semibold text-sm tracking-wide mb-5 uppercase">Empresa</h4>
              <ul className="space-y-3">
                {footerCompany.map((item) => (
                  <li key={item.label}>
                    <Link to={item.path} className="text-surface-400 hover:text-brand-400 transition-colors text-sm flex items-center gap-1 group">
                      <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">›</span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-white font-semibold text-sm tracking-wide mb-5 uppercase">Contacto</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-2.5 text-sm text-surface-400">
                  <MapPin size={14} className="text-brand-400 mt-0.5 shrink-0" />
                  <span>Calle Principal 123<br />28001 Madrid, España</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm text-surface-400">
                  <Phone size={14} className="text-brand-400 shrink-0" />
                  <span>+34 900 123 456</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm text-surface-400">
                  <Mail size={14} className="text-brand-400 shrink-0" />
                  <span>info@solarenergy.es</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-surface-500 text-xs">
              &copy; {new Date().getFullYear()} Solar Energy. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6 text-xs text-surface-500">
              <a href="#" className="hover:text-brand-400 transition-colors">Privacidad</a>
              <a href="#" className="hover:text-brand-400 transition-colors">Términos</a>
              <a href="#" className="hover:text-brand-400 transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
