import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { analyticsService } from './services/api'

import PublicLayout from './components/layout/PublicLayout'
import AdminLayout from './components/layout/AdminLayout'

import HomePage from './pages/public/HomePage'
import ProductsPage from './pages/public/ProductsPage'
import ProductDetailPage from './pages/public/ProductDetailPage'
import SolutionsPage from './pages/public/SolutionsPage'
import SolutionDetailPage from './pages/public/SolutionDetailPage'
import NewsPage from './pages/public/NewsPage'
import ArticleDetailPage from './pages/public/ArticleDetailPage'
import ContactPage from './pages/public/ContactPage'

import AdminLogin from './pages/admin/LoginPage'
import AdminDashboard from './pages/admin/DashboardPage'
import AdminProducts from './pages/admin/ProductsPage'
import AdminProductForm from './pages/admin/ProductFormPage'
import AdminCategories from './pages/admin/CategoriesPage'
import AdminSolutions from './pages/admin/SolutionsPage'
import AdminSolutionForm from './pages/admin/SolutionFormPage'
import AdminArticles from './pages/admin/ArticlesPage'
import AdminArticleForm from './pages/admin/ArticleFormPage'
import AdminBanners from './pages/admin/BannersPage'
import AdminMessages from './pages/admin/MessagesPage'
import AdminAnalytics from './pages/admin/AnalyticsPage'
import AdminSiteConfig from './pages/admin/SiteConfigPage'
import WhatsAppWidget from './components/ui/WhatsAppWidget'
import Preloader from './components/ui/Preloader'
import BackToTop from './components/ui/BackToTop'
import { ToastProvider } from './context/ToastContext'
import { ThemeProvider } from './context/ThemeContext'

function AnalyticsTracker() {
  const location = useLocation()

  useEffect(() => {
    analyticsService.track(location.pathname).catch(() => {})
  }, [location.pathname])

  return null
}

import { Component, ErrorInfo } from 'react'

class ErrorBoundary extends Component<{ children: React.ReactNode }, { hasError: boolean; error: Error | null }> {
  state: { hasError: boolean; error: Error | null } = { hasError: false, error: null }
  static getDerivedStateFromError(error: Error) { return { hasError: true, error } }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error('ErrorBoundary:', error, info) }
  render() {
    if (this.state.hasError && this.state.error) {
      return (
        <div style={{ padding: 40, color: 'red', fontFamily: 'monospace', background: '#fff' }}>
          <h1 style={{ fontSize: 20, marginBottom: 16 }}>Error: {this.state.error.message}</h1>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: 12, maxHeight: '80vh', overflow: 'auto' }}>{this.state.error.stack}</pre>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <Preloader />
          <AnalyticsTracker />
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/productos" element={<ProductsPage />} />
            <Route path="/productos/:id" element={<ProductDetailPage />} />
            <Route path="/soluciones" element={<SolutionsPage />} />
            <Route path="/soluciones/:id" element={<SolutionDetailPage />} />
            <Route path="/noticias" element={<NewsPage />} />
            <Route path="/noticias/:id" element={<ArticleDetailPage />} />
            <Route path="/contacto" element={<ContactPage />} />
          </Route>

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/productos" element={<AdminProducts />} />
            <Route path="/admin/productos/nuevo" element={<AdminProductForm />} />
            <Route path="/admin/productos/editar/:id" element={<AdminProductForm />} />
            <Route path="/admin/categorias" element={<AdminCategories />} />
            <Route path="/admin/soluciones" element={<AdminSolutions />} />
            <Route path="/admin/soluciones/nuevo" element={<AdminSolutionForm />} />
            <Route path="/admin/soluciones/editar/:id" element={<AdminSolutionForm />} />
            <Route path="/admin/articulos" element={<AdminArticles />} />
            <Route path="/admin/articulos/nuevo" element={<AdminArticleForm />} />
            <Route path="/admin/articulos/editar/:id" element={<AdminArticleForm />} />
            <Route path="/admin/banners" element={<AdminBanners />} />
            <Route path="/admin/mensajes" element={<AdminMessages />} />
            <Route path="/admin/analiticas" element={<AdminAnalytics />} />
            <Route path="/admin/configuracion" element={<AdminSiteConfig />} />
          </Route>
        </Routes>
        <WhatsAppWidget />
        <BackToTop />
      </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}
