// src/types/auth.ts

// Lo que el frontend ENVÍA al servidor
export interface LoginCredentials {
  email: string;
  password: string;
}

// Lo que el servidor DEVUELVE al frontend (ajustado a tu SQL Server)
export interface User {
  id: number;
  email: string;
  role: string;
  name?: string; // El signo ? lo hace opcional
}

export interface LoginResponse {
  token: string;
  user: User;
}