import axios from 'axios'

const api = axios.create({
  baseURL: 'https://electromobileappbackend-electro.up.railway.app/api',
  headers: { 'Content-Type': 'application/json' },
})

// Token injection
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// ─── Auth ──────────────────────────────────────────────────────────────
export const adminLoginUser = (data) => api.post('/auth/admin-login', data)
export const loginUser = (data) => api.post('/auth/login', data)
export const registerUser = (data) => api.post('/auth/register', data)
export const getProfile = () => api.get('/auth/profile')

// ─── Home ──────────────────────────────────────────────────────────────
export const getHomeData = () => api.get('/home')

// ─── Categories ────────────────────────────────────────────────────────
export const getCategories = () => api.get('/categories')
export const createCategory = (data) => api.post('/categories', data)
export const updateCategory = (id, data) => api.put(`/categories/${id}`, data)
export const deleteCategory = (id) => api.delete(`/categories/${id}`)

// ─── Products ──────────────────────────────────────────────────────────
export const getProducts = () => api.get('/products')
export const createProduct = (data) => api.post('/products', data)
export const updateProduct = (id, data) => api.put(`/products/${id}`, data)
export const deleteProduct = (id) => api.delete(`/products/${id}`)

// ─── Orders ───────────────────────────────────────────────────────────
export const getAdminOrders = () => api.get('/orders/admin/all')
export const updateOrderStatus = (id, status) => api.put(`/orders/admin/status/${id}`, { status })

// ─── Upload ───────────────────────────────────────────────────────────
export const uploadImage = (formData) => api.post('/upload/image', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
})

export default api;
