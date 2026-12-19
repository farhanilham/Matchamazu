
import axios from 'axios';

// API utama MATCHAMAZU
const api = axios.create({
  baseURL: "https://matchamazu-production.up.railway.app/api",
});

// API khusus Tanya AI
export const aiApi = axios.create({
  baseURL: "https://generous-abundance-production-833e681a.up.railway.app",
});

// Otomatis menyertakan token login pada API utama
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
