import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token')
      if (window.location.pathname.startsWith('/admin')) {
        window.location.href = '/admin/login'
      }
    }
    return Promise.reject(error)
  }
)

export const authService = {
  login: (username: string, password: string) =>
    api.post('/auth/login', new URLSearchParams({ username, password }), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    }),
  getMe: () => api.get('/auth/me'),
  register: (data: { username: string; email: string; password: string; role: string }) =>
    api.post('/auth/register', data),
}

export const productService = {
  getAll: (params?: Record<string, any>) => api.get('/products/', { params }),
  getOne: (id: number) => api.get(`/products/${id}`),
  create: (data: any) => api.post('/products/', data),
  update: (id: number, data: any) => api.put(`/products/${id}`, data),
  delete: (id: number) => api.delete(`/products/${id}`),
}

export const categoryService = {
  getAll: (params?: Record<string, any>) => api.get('/categories/', { params }),
  getOne: (id: number) => api.get(`/categories/${id}`),
  create: (data: any) => api.post('/categories/', data),
  update: (id: number, data: any) => api.put(`/categories/${id}`, data),
  delete: (id: number) => api.delete(`/categories/${id}`),
}

export const solutionService = {
  getAll: () => api.get('/solutions/'),
  getOne: (id: number) => api.get(`/solutions/${id}`),
  create: (data: any) => api.post('/solutions/', data),
  update: (id: number, data: any) => api.put(`/solutions/${id}`, data),
  delete: (id: number) => api.delete(`/solutions/${id}`),
}

export const articleService = {
  getAll: (params?: Record<string, any>) => api.get('/articles/', { params }),
  getOne: (id: number) => api.get(`/articles/${id}`),
  create: (data: any) => api.post('/articles/', data),
  update: (id: number, data: any) => api.put(`/articles/${id}`, data),
  delete: (id: number) => api.delete(`/articles/${id}`),
}

export const bannerService = {
  getAll: () => api.get('/banners/'),
  getLinkOptions: () => api.get('/banners/link-options'),
  create: (data: any) => api.post('/banners/', data),
  update: (id: number, data: any) => api.put(`/banners/${id}`, data),
  delete: (id: number) => api.delete(`/banners/${id}`),
}

export const contactService = {
  send: (data: { name: string; email: string; phone?: string; company?: string; country?: string; message: string }) =>
    api.post('/contact/', data),
  getAll: () => api.get('/contact/'),
  markRead: (id: number) => api.put(`/contact/${id}/read`),
  delete: (id: number) => api.delete(`/contact/${id}`),
}

export const analyticsService = {
  track: (path: string) => api.post('/analytics/track', null, { params: { path } }),
  getSummary: () => api.get('/analytics/summary'),
  getDashboard: () => api.get('/analytics/dashboard'),
}

export const uploadService = {
  upload: (file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post('/uploads/', formData)
  },
}

export const siteConfigService = {
  getPublic: (key: string) => api.get(`/site-config/${key}`),
  getAll: () => api.get('/site-config/'),
  update: (key: string, data: { value: string; description?: string }) => api.put(`/site-config/${key}`, data),
}

export default api
