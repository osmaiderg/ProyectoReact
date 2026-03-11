import { create } from 'zustand';

// Definimos la forma de nuestro usuario
interface User {
  id: number;
  email: string;
  role: string;
  name?: string;
}

// Definimos el estado global y sus funciones
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  login: (userData: User) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  asyncLogin: (email: string, password: string) => Promise<void>;
  asyncLogout: () => Promise<void>;
  getProfile: () => Promise<void>;
}

const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,

  login: (userData) => set({ 
    user: userData, 
    isAuthenticated: true,
    loading: false,
    error: null
  }),

  logout: () => set({ 
    user: null, 
    isAuthenticated: false,
    loading: false,
    error: null
  }),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error, loading: false }),

  asyncLogin: async (email: string, password: string) => {
    set({ loading: true, error: null });
    try {
      const { authService } = await import('../services/authService');
      const data = await authService.login({ email, password });
      localStorage.setItem('auth_token', data.token);
      get().login(data.user);
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Error en el login';
      set({ error: errorMessage, loading: false });
      throw error;
    }
  },

  asyncLogout: async () => {
    set({ loading: true });
    try {
      const { authService } = await import('../services/authService');
      authService.logout();
      get().logout();
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  getProfile: async () => {
    set({ loading: true, error: null });
    try {
      const { authService } = await import('../services/authService');
      const userData = await authService.getProfile();
      set({ user: userData, loading: false });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Error al obtener perfil';
      set({ error: errorMessage, loading: false });
      throw error;
    }
  },
}));

export default useAuthStore;