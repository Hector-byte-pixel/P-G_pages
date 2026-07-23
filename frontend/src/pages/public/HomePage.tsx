import { useState, useEffect, useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronLeft, ChevronRight, ArrowRight, Shield, Zap, Globe, Headphones,
  Sun, Sparkles, TrendingUp, Award, Users, Factory, Calendar, ArrowUpRight, ImageOff
} from 'lucide-react'
import { productService, solutionService, articleService, bannerService } from '../../services/api'
import { Card, SkeletonCard } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import AnimatedHeroIllustration from '../../components/ui/AnimatedHeroIllustration'
import EnergyParticles from '../../components/ui/EnergyParticles'
import ScrollIndicator from '../../components/ui/ScrollIndicator'
import CertificationMarquee from '../../components/ui/CertificationMarquee'
import TiltCard from '../../components/ui/TiltCard'
import PriceWidget from '../../components/ui/PriceWidget'

function getProductImage(product: any): string | null {
  if (!product) return null
  try {
    const images = JSON.parse(product.images || '[]')
    if (Array.isArray(images) && images.length > 0) return images[0]
  } catch {}
  return product.image_url || null
}

interface Product { id: number; name: string; slug: string; description?: string; category_id?: number; is_featured: boolean; category?: any; price?: number; discount_price?: number; promo_label?: string; image_url?: string }
interface Solution { id: number; title: string; slug: string; description?: string; image_url?: string }
interface Article { id: number; title: string; slug: string; summary?: string; image_url?: string; type: string; created_at: string }
interface Banner { id: number; title: string; subtitle?: string; image_url?: string; link_url?: string; order: number; is_active: boolean }

function parseBannerTitle(raw: string): { title: string; highlight: string } {
  const parts = raw.split('|')
  if (parts.length >= 2) return { title: parts[0].trim(), highlight: parts[1].trim() }
  return { title: raw, highlight: '' }
}

const fallbackSlides = [
  {
    title: 'Energía Solar',
    highlight: 'Inteligente',
    subtitle: 'Inversores híbridos con respaldo de batería y eficiencia de hasta 98%. Control total desde tu smartphone.',
    link: '/productos?cat=1',
    linkLabel: 'Ver Inversores',
    secondaryLink: '/contacto',
    secondaryLabel: 'Cotizar Ahora',
  },
  {
    title: 'Almacenamiento',
    highlight: 'del Futuro',
    subtitle: 'Baterías de litio de última generación. Independencia energética 24/7 con monitoreo inteligente.',
    link: '/productos?cat=3',
    linkLabel: 'Ver Baterías',
    secondaryLink: '/contacto',
    secondaryLabel: 'Consultar',
  },
  {
    title: 'Soluciones',
    highlight: 'Off-Grid',
    subtitle: 'Energía donde la necesites. Sistemas autónomos completos para zonas sin acceso a red eléctrica.',
    link: '/soluciones',
    linkLabel: 'Explorar Soluciones',
    secondaryLink: '/contacto',
    secondaryLabel: 'Contactar',
  },
]

const stats = [
  { value: 10, suffix: '+', label: 'Años de Experiencia', icon: Award },
  { value: 500, suffix: '+', label: 'Proyectos Instalados', icon: Factory },
  { value: 30, suffix: '+', label: 'Países', icon: Globe },
  { value: 98, suffix: '%', label: 'Clientes Satisfechos', icon: Users },
]

function AnimatedStat({ icon: Icon, value, suffix, label, delay }: { icon: any; value: number; suffix: string; label: string; delay: number }) {
  const [count, setCount] = useState(0)
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) return
    const duration = 1200
    let start: number | null = null
    let raf: number
    const step = (ts: number) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * value))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    const timeout = setTimeout(() => { raf = requestAnimationFrame(step) }, delay)
    return () => { clearTimeout(timeout); cancelAnimationFrame(raf) }
  }, [visible, value, delay])

  return (
    <div ref={ref} className="text-center group">
      <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-white dark:bg-white/10 flex items-center justify-center group-hover:bg-brand-500/20 transition-colors duration-500">
        <Icon size={22} className="text-brand-400" />
      </div>
      <div className="text-4xl font-black text-white mb-1 tracking-tight">
        {count}{suffix}
      </div>
      <div className="text-surface-400 text-sm">{label}</div>
    </div>
  )
}

function ScrollReveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [products, setProducts] = useState<Product[]>([])
  const [solutions, setSolutions] = useState<Solution[]>([])
  const [articles, setArticles] = useState<Article[]>([])
  const [banners, setBanners] = useState<Banner[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      productService.getAll({ featured_only: true, status: 'active', limit: 6 }).then(r => setProducts(r.data)),
      solutionService.getAll().then(r => setSolutions(r.data)),
      articleService.getAll({ published_only: true, limit: 3 }).then(r => setArticles(r.data)),
      bannerService.getAll().then(r => setBanners(r.data.filter((b: Banner) => b.is_active))).catch(() => {}),
    ]).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const slides = banners.length > 0
    ? banners.sort((a, b) => a.order - b.order).map(b => {
        const { title, highlight } = parseBannerTitle(b.title || '')
        return { title, highlight, subtitle: b.subtitle || '', image_url: b.image_url || '', link: b.link_url || '/' }
      })
    : fallbackSlides.map(s => ({ ...s, image_url: '' }))

  const nextSlide = useCallback(() => setCurrentSlide(p => (p + 1) % slides.length), [slides.length])
  const prevSlide = useCallback(() => setCurrentSlide(p => (p - 1 + slides.length) % slides.length), [slides.length])

  useEffect(() => {
    const t = setInterval(nextSlide, 6000)
    return () => clearInterval(t)
  }, [nextSlide])

  const slider = slides[currentSlide]

  return (
    <div className="overflow-x-hidden">
      {/* ======== HERO SECTION ======== */}
      <section
        className="relative min-h-[90vh] flex items-center overflow-hidden bg-surface-900 bg-cover bg-center bg-no-repeat"
        style={slider.image_url ? { backgroundImage: `url(${slider.image_url})` } : undefined}
      >
        <div className="absolute inset-0 z-0" key={currentSlide}>
          {slider.image_url ? (
            <>
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-fade-in"
                style={{ backgroundImage: `url(${slider.image_url})` }}
              />
              <div className="absolute inset-0 bg-hero-overlay" />
              <div className="absolute inset-0 bg-mesh-1 opacity-20" />
            </>
          ) : (
            <>
              <div className="absolute inset-0 bg-hero-gradient" />
              <div className="absolute inset-0 bg-mesh-1" />
              <div className="absolute inset-0 bg-mesh-2" />
            </>
          )}
        </div>

        <EnergyParticles />

        <div className={`absolute top-20 left-10 w-72 h-72 rounded-full blur-[120px] animate-float ${slider.image_url ? 'bg-brand-500/5' : 'bg-brand-500/10'}`} />
        <div className={`absolute bottom-20 right-10 w-96 h-96 rounded-full blur-[150px] animate-float-delayed ${slider.image_url ? 'bg-accent-400/5' : 'bg-accent-400/10'}`} />
        <div className={`absolute top-1/3 right-1/4 w-48 h-48 rounded-full blur-[100px] animate-pulse-glow ${slider.image_url ? 'bg-brand-400/3' : 'bg-brand-400/5'}`} />

        <div className={`absolute top-40 right-20 pointer-events-none ${slider.image_url ? 'opacity-[0.03]' : 'opacity-5'}`}>
          <Sun size={350} className="text-brand-400 animate-spin-slow" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in" key={currentSlide}>
              <div className="inline-flex items-center gap-2 bg-white dark:bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-4 py-1.5 text-xs text-brand-300 font-medium">
                <Sparkles size={12} className="text-brand-400" />
                Tecnología Solar Premium
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight leading-[1.05]">
                <span className="text-white">{slider.title}</span>
                <br />
                <span className="text-gradient">{slider.highlight}</span>
              </h1>

              <p className="text-base sm:text-lg text-surface-300 max-w-lg leading-relaxed">
                {slider.subtitle}
              </p>

              <div className="flex flex-wrap gap-3">
                <Link to={slider.link} className="btn-primary">
                  Ver más <ArrowRight size={16} />
                </Link>
                <Link to="/contacto" className="btn-outline">
                  Cotizar Ahora
                </Link>
              </div>
            </div>

            <div className="hidden lg:flex justify-center">
              <AnimatedHeroIllustration />
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`transition-all duration-500 rounded-full ${
                i === currentSlide
                  ? 'w-8 h-2.5 bg-brand-400 shadow-glow'
                  : 'w-2.5 h-2.5 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <button onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-white/40 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300 z-10 hidden md:block"
          aria-label="Anterior">
          <ChevronLeft size={28} />
        </button>
        <button onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-white/40 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300 z-10 hidden md:block"
          aria-label="Siguiente">
          <ChevronRight size={28} />
        </button>
        <ScrollIndicator />
      </section>

      <ScrollReveal>
<section className="relative pt-8 pb-16 bg-white dark:bg-surface-950">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Zap, title: 'Alta Eficiencia', desc: 'Conversión de hasta 98%' },
                { icon: Shield, title: 'Garantía Extendida', desc: 'Hasta 10 años de cobertura' },
                { icon: Globe, title: 'Presencia Global', desc: 'Distribuidores en 30+ países' },
                { icon: Headphones, title: 'Soporte 24/7', desc: 'Asistencia técnica dedicada' },
              ].map((item, i) => (
                <div key={i}
                  className="card-premium p-8 text-center group cursor-pointer border-2 border-surface-200 dark:border-surface-700"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="w-20 h-20 bg-brand-100 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-brand-500 transition-colors duration-500">
                    <item.icon size={36} className="text-brand-600 group-hover:text-white transition-colors duration-500" />
                  </div>
                  <h3 className="font-bold text-surface-900 dark:text-surface-100 text-lg mb-2">{item.title}</h3>
                  <p className="text-surface-500 dark:text-surface-400 text-base dark:text-surface-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={50}>
        <section className="py-20 bg-surface-100 dark:bg-surface-900 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <Badge variant="brand" className="mb-4">Soluciones</Badge>
              <h2 className="section-title mb-4">Soluciones de <span className="text-gradient">Energía Solar</span></h2>
              <p className="section-subtitle mx-auto">Sistemas integrales diseñados para cada necesidad: residencial, comercial, industrial y off-grid.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {(solutions.length > 0 ? solutions : [
                { id: 1, title: 'Residencial', description: 'Independencia energética para tu hogar con baterías y gestión inteligente.', image_url: '' },
                { id: 2, title: 'Comercial e Industrial', description: 'Reduce costos operativos con sistemas escalables de alta potencia.', image_url: '' },
                { id: 3, title: 'Off-Grid', description: 'Energía autónoma para ubicaciones remotas sin acceso a la red eléctrica.', image_url: '' },
                { id: 4, title: 'RV y Caravanas', description: 'Sistemas compactos para alimentar tu vehículo recreativo.', image_url: '' },
              ]).map((sol, i) => (
                <Link key={sol.id} to={`/soluciones/${sol.id}`}
                  className="card-premium p-7 flex gap-6 items-start group cursor-pointer">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-100 to-brand-50 flex items-center justify-center shrink-0 overflow-hidden
                    group-hover:from-brand-500 group-hover:to-brand-400 transition-all duration-500 shadow-sm group-hover:shadow-glow">
                    {sol.image_url ? (
                      <img src={sol.image_url} alt={sol.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      (() => { const Icons = [Zap, Globe, Shield, Sun]; const Icon = Icons[i % 4]; return <Icon size={24} className="text-brand-600 group-hover:text-white transition-colors duration-500" /> })()
                    )}
                  </div>
                  <div>
<h3 className="text-xl font-bold text-surface-900 dark:text-surface-100 mb-2 group-hover:text-brand-600 transition-colors">{sol.title}</h3>
<p className="text-surface-500 dark:text-surface-400 text-sm leading-relaxed">{sol.description}</p>
                    <span className="inline-flex items-center gap-1 text-brand-600 text-sm font-medium mt-3 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
                      Conocer más <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <CertificationMarquee />

      <ScrollReveal delay={100}>
<section className="py-20 bg-white dark:bg-surface-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <Badge variant="info" className="mb-4">Catálogo</Badge>
              <h2 className="section-title mb-4">Productos <span className="text-gradient-blue">Destacados</span></h2>
              <p className="section-subtitle mx-auto">Inversores, baterías, controladores y accesorios de alta calidad para sistemas solares.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {loading ? (
                [1, 2, 3].map(i => <SkeletonCard key={i} />)
              ) : products.length > 0 ? (
                products.filter(p => p.is_featured).slice(0, 6).map((prod, i) => (
                  <Link key={prod.id} to={`/productos/${prod.id}`}
                    className="card-premium overflow-hidden group"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <div className="h-52 bg-gradient-to-br from-brand-50 via-accent-50 to-surface-50 dark:from-brand-950/40 dark:via-accent-950/30 dark:to-surface-800 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-mesh-2 opacity-0 group-hover:opacity-50 transition-opacity duration-700" />
                      {getProductImage(prod) ? (
                        <img src={getProductImage(prod)!} alt={prod.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700" />
                      ) : (
                        <Sun size={72} className="text-brand-300/40 group-hover:text-brand-400/60 group-hover:scale-125 transition-all duration-700" />
                      )}
                      <div className="absolute top-4 left-4">
                        <Badge variant="brand">{prod.category?.name || 'Producto'}</Badge>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-surface-900 dark:text-surface-100 mb-2 group-hover:text-brand-600 transition-colors">{prod.name}</h3>
                      <p className="text-surface-500 dark:text-surface-400 text-sm leading-relaxed line-clamp-2">{prod.description || 'Producto de alta calidad para sistemas solares.'}</p>
                      <PriceWidget price={prod.price || 0} discount_price={prod.discount_price} promo_label={prod.promo_label} className="mt-3" />
                      <span className="inline-flex items-center gap-1 text-brand-600 text-sm font-medium mt-3 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
                        Ver detalles <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                ))
              ) : (
                <>
                  {[
                    { id: 1, name: 'Inversor Híbrido HESP 5kW', cat: 'Inversor Híbrido', desc: 'Inversor híbrido monofásico con respaldo de batería de alta eficiencia.' },
                    { id: 2, name: 'Batería EOS 5.12kWh', cat: 'Almacenamiento', desc: 'Batería de litio para almacenamiento residencial con 6000 ciclos.' },
                    { id: 3, name: 'Controlador MPPT MC 60A', cat: 'Controlador', desc: 'Controlador de carga MPPT de 60 amperios con eficiencia del 99%.' },
                  ].map((prod, i) => (
                    <Link key={prod.id} to={`/productos/${prod.id}`}
                      className="card-premium overflow-hidden group">
                      <div className="h-52 bg-gradient-to-br from-brand-50 via-accent-50 to-surface-50 dark:from-brand-950/40 dark:via-accent-950/30 dark:to-surface-800 flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-mesh-2 opacity-0 group-hover:opacity-50 transition-opacity duration-700" />
                        <Sun size={72} className="text-brand-300/40 group-hover:text-brand-400/60 group-hover:scale-125 transition-all duration-700" />
                        <div className="absolute top-4 left-4">
                          <Badge variant="brand">{prod.cat}</Badge>
                        </div>
                      </div>
                      <div className="p-6">
                      <h3 className="font-bold text-surface-900 dark:text-surface-100 mb-2 group-hover:text-brand-600 transition-colors">{prod.name}</h3>
                      <p className="text-surface-500 dark:text-surface-400 text-sm leading-relaxed line-clamp-2">{prod.desc}</p>
                      <PriceWidget price={0} className="mt-3" />
                        <span className="inline-flex items-center gap-1 text-brand-600 text-sm font-medium mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                          Ver detalles <ArrowRight size={14} />
                        </span>
                      </div>
                    </Link>
                  ))}
                </>
              )}
            </div>

            <div className="text-center mt-12">
              <Link to="/productos" className="btn-secondary">
                Ver Catálogo Completo <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={150}>
        <section className="py-16 bg-surface-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-mesh-1 opacity-20" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />
          <div className="relative max-w-5xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <AnimatedStat key={i} icon={stat.icon} value={stat.value} suffix={stat.suffix} label={stat.label} delay={i * 150} />
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={200}>
        <section className="py-20 bg-surface-100 dark:bg-surface-900">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <Badge variant="info" className="mb-4">Actualidad</Badge>
              <h2 className="section-title mb-4">Últimas <span className="text-gradient">Noticias</span></h2>
              <p className="section-subtitle mx-auto">Mantente al día con las novedades del sector solar y nuestros proyectos.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {(articles.length > 0 ? articles : [
                { id: 1, title: 'Nueva generación de inversores híbridos 2025', summary: 'Eficiencia récord del 98% y monitoreo inteligente desde cualquier dispositivo.', type: 'news', created_at: '2025-06-15', image_url: '' },
                { id: 2, title: 'Guía completa: cómo elegir tu controlador de carga', summary: 'Todo lo que necesitas saber sobre MPPT vs PWM y cuál elegir.', type: 'blog', created_at: '2025-05-20', image_url: '' },
                { id: 3, title: 'Caso de éxito: fábrica reduce 70% su factura eléctrica', summary: 'Sistema de 500kW instalado en Valencia con retorno en 18 meses.', type: 'case', created_at: '2025-04-10', image_url: '' },
              ]).map((article, i) => (
                <Link key={article.id} to={`/noticias/${article.id}`}
                  className="card-premium overflow-hidden group"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="h-44 bg-gradient-to-br from-surface-100 to-surface-200 dark:from-surface-900 dark:to-surface-700 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-mesh-2 opacity-0 group-hover:opacity-50 transition-opacity duration-700" />
                    {article.image_url ? (
                      <img src={article.image_url} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    ) : (
                      <Calendar size={48} className="text-surface-300/60 group-hover:text-brand-400/60 group-hover:scale-110 transition-all duration-700" />
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant={article.type === 'news' ? 'brand' : article.type === 'blog' ? 'info' : 'success'}>
                        {article.type === 'news' ? 'Noticia' : article.type === 'blog' ? 'Blog' : 'Caso'}
                      </Badge>
                      <span className="text-xs text-surface-400">{new Date(article.created_at).toLocaleDateString('es')}</span>
                    </div>
<h3 className="font-bold text-surface-900 dark:text-surface-100 mb-2 group-hover:text-brand-600 transition-colors dark:text-surface-100">{article.title}</h3>
<p className="text-surface-500 dark:text-surface-400 text-sm line-clamp-2">{article.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ======== CTA BANNER ======== */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 bg-mesh-1 opacity-30" />
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-brand-500/20 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-400/20 rounded-full blur-[120px]" />

        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white dark:bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-4 py-1.5 text-xs text-brand-300 font-medium mb-6">
            <Sparkles size={12} className="text-brand-400" />
            Comienza tu proyecto hoy
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
            Da el primer paso hacia la <span className="text-gradient">independencia energética</span>
          </h2>
          <p className="text-surface-300 text-lg mb-10 max-w-xl mx-auto">
            Solicita una cotización personalizada y descubre cuánto puedes ahorrar con energía solar.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contacto" className="btn-primary text-base px-8 py-4">
              Solicitar Cotización <ArrowUpRight size={18} />
            </Link>
            <Link to="/productos" className="btn-outline text-base px-8 py-4">
              Explorar Productos
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
