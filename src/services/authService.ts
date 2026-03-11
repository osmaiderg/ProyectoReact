import type { LoginCredentials, LoginResponse, User } from "../types/auth";
import api from "./api";

export const authService = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    // El tipo <LoginResponse> asegura que 'data' tenga la forma correcta
    const { data } = await api.post<LoginResponse>('/auth/login', credentials);
    return data;
  },

  register: async (userData: any) => {
    const { data } = await api.post('/auth/register', userData);
    return data;
  },

  logout: () => {
    localStorage.removeItem('auth_token');
  },

  getProfile: async (): Promise<User> => {
    const { data } = await api.get<User>('/user');
    return data;
  }
};