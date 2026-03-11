export interface User{
    id: number;
    name: string;
    lastname: string;
    email: string;
    token: string;
}

export interface AuthResponse{
    user: User;
    token: string;
}