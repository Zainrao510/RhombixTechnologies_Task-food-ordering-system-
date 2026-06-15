import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (userData) => API.post('/auth/register', userData),
  login: (credentials) => API.post('/auth/login', credentials),
  getProfile: () => API.get('/auth/profile'),
  updateProfile: (userData) => API.put('/auth/profile', userData),
};

export const restaurantAPI = {
  getAll: () => API.get('/restaurants'),
  getById: (id) => API.get(`/restaurants/${id}`),
  create: (data) => API.post('/restaurants', data),
  update: (id, data) => API.put(`/restaurants/${id}`, data),
  delete: (id) => API.delete(`/restaurants/${id}`),
};

export const foodAPI = {
  getAll: (params) => API.get('/foods', { params }),
  getById: (id) => API.get(`/foods/${id}`),
  search: (params) => API.get('/foods/search', { params }),
  create: (data) => API.post('/foods', data),
  update: (id, data) => API.put(`/foods/${id}`, data),
  delete: (id) => API.delete(`/foods/${id}`),
};

export const cartAPI = {
  getCart: () => API.get('/cart'),
  addToCart: (data) => API.post('/cart/add', data),
  updateCart: (id, data) => API.put(`/cart/update/${id}`, data),
  removeFromCart: (id) => API.delete(`/cart/remove/${id}`),
  clearCart: () => API.delete('/cart/clear'),
};

export const orderAPI = {
  createOrder: (data) => API.post('/orders', data),
  getUserOrders: () => API.get('/orders/myorders'),
  getAllOrders: () => API.get('/orders'),
  getOrderById: (id) => API.get(`/orders/${id}`),
  updateOrderStatus: (id, data) => API.put(`/orders/${id}/status`, data),
  cancelOrder: (id) => API.put(`/orders/${id}/cancel`),
};

export const userAPI = {
  getAll: () => API.get('/users'),
  getById: (id) => API.get(`/users/${id}`),
  delete: (id) => API.delete(`/users/${id}`),
  getDashboardStats: () => API.get('/users/stats/dashboard'),
};

export default API;
