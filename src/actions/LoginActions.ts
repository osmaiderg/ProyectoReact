import type { AuthResponse } from "../interface/auth.response";
import { AuthStore } from "../store/AuthStore";

// loginAction.ts
export const loginAction = async (email: string, password: string): Promise<AuthResponse> => {
    try {
        // Agregamos /auth antes de /login
        const { data } = await AuthStore.post('/auth/login', { email, password });
        console.log(data);
        return data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}