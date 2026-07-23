import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Edit3, Trash2, Sun, Search, Package, Image } from 'lucide-react'
import { productService, categoryService } from '../../services/api'
import { Button } from '../../components/ui/Button'
import { Badge, PageHeader, EmptyState } from '../../components/ui/Badge'

export default function AdminProducts() {
  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [filterCat, setFilterCat] = useState('all')
  const [loading, setLoading] = useState(true)

  const loadProducts = () => {
    setLoading(true)
    const params: any = { limit: 200 }
    if (filterCat !== 'all') params.category_id = Number(filterCat)
    if (search) params.search = search
    productService.getAll(params)
      .then((r) => setProducts(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    categoryService.getAll().then((r) => setCategories(r.data)).catch(() => {})
  }, [])

  useEffect(() => { loadProducts() }, [filterCat, search])

  const handleDelete = async (id: number) => {
    if (!confirm('Eliminar este producto?')) return
    try {
      await productService.delete(id)
      loadProducts()
    } catch {}
  }

  const statusBadge = (status: string) => {
    switch (status) {
      case 'active': return <Badge variant="success">Activo</Badge>
      case 'draft': return <Badge variant="warning">Borrador</Badge>
      default: return <Badge variant="default">Inactivo</Badge>
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Productos"
        subtitle={`${products.length} productos`}
      >
        <Link to="/admin/productos/nuevo">
          <Button icon={<Plus size={16} />} size="sm">
            Nuevo Producto
          </Button>
        </Link>
      </PageHeader>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" size={18} />
          <input
            type="text"
            placeholder="Buscar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>
        <select
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
          className="input-premium sm:w-48"
        >
          <option value="all">Todas las categorías</option>
          {categories.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      <div className="card-premium overflow-hidden">
        <table className="w-full">
          <thead className="bg-surface-50 dark:bg-surface-800 border-b border-surface-100 dark:border-surface-700">
            <tr>
              <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400">Nombre</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400 hidden md:table-cell">Categoría</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400 hidden sm:table-cell">Estado</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400 hidden lg:table-cell">Precio</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-surface-500 dark:text-surface-400">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-100 dark:divide-surface-700">
            {loading ? (
              <tr><td colSpan={5} className="py-8 text-center text-surface-400">Cargando...</td></tr>
            ) : products.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8">
                  <EmptyState
                    icon={<Package size={48} />}
                    title="No se encontraron productos"
                    description="Crea tu primer producto para empezar a vender."
                    action={
                      <Link to="/admin/productos/nuevo">
                        <Button size="sm" icon={<Plus size={16} />}>Nuevo Producto</Button>
                      </Link>
                    }
                  />
                </td>
              </tr>
            ) : (
              products.map((p: any) => (
                <tr key={p.id} className="hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl overflow-hidden bg-surface-100 flex items-center justify-center shrink-0">
                        {p.image_url ? (
                          <img src={p.image_url} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <Sun size={18} className="text-brand-500" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-surface-900 dark:text-surface-100 text-sm">{p.name}</div>
                        <div className="text-xs text-surface-400">{p.slug}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-surface-600 dark:text-surface-400 hidden md:table-cell">{p.category?.name || 'Sin categoría'}</td>
                  <td className="py-3 px-4 hidden sm:table-cell">
                    {statusBadge(p.status)}
                  </td>
                  <td className="py-3 px-4 text-sm text-surface-600 dark:text-surface-400 hidden lg:table-cell">${p.price?.toLocaleString() || '0'}</td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link to={`/admin/productos/editar/${p.id}`} className="p-2 text-surface-400 hover:text-brand-600 transition-colors rounded-lg hover:bg-brand-50">
                        <Edit3 size={16} />
                      </Link>
                      <button onClick={() => handleDelete(p.id)} className="p-2 text-surface-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
