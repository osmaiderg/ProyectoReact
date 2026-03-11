// src/services/api.ts

import axios, { AxiosError, type AxiosInstance } from "axios";


// 1. Creamos la instancia con configuración por defecto
const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 10000, // 10 segundos antes de abortar
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Interceptor de Peticiones (Request)
// Útil para adjuntar un Token JWT si lo guardas en localStorage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 3. Interceptor de Respuestas (Response)
// Útil para manejar errores globales (ej: 401 No Autorizado)
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Limpiar el estado de Zustand y localStorage
      localStorage.removeItem('auth_token');
      // Importar dinámicamente para evitar dependencias circulares
      import('../store/AuthStore').then(({ default: useAuthStore }) => {
        useAuthStore.getState().logout();
      });
      console.error('Sesión expirada o no autorizada');
    }
    return Promise.reject(error);
  }
);

export default api;