
import { useNavigate } from "react-router-dom";
import { loginAction } from "../actions/LoginActions";


import React, { useState } from 'react'
import { toast } from "sonner";

const LoginForm = () => {


  const navigate = useNavigate();
  const [ isPosting, setIsPosting] = useState(false);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsPosting(true);

    const formData = new FormData(event.target as HTMLFormElement);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
      const data = await loginAction(email, password);
      localStorage.setItem('token', data.token);
      console.log('Login exitoso, redirigiendo al dashboard...');
      navigate('/dashboard');
    } catch {
      toast.error('Error al iniciar sesión. Verifica tus credenciales e intenta nuevamente.');
    }

    setIsPosting(false);

  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md border border-slate-100">
        <h2 className="text-3xl font-extrabold mb-8 text-center text-slate-900">Bienvenido</h2>


        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm border border-red-200">

        </div>

        <form className="space-y-6" onSubmit={handleLogin}>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
            <input
              type="email"
              name="email"


              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              required

            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Contraseña</label>
            <input
              type="password"
              name="password"


              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              required

            />
          </div>
          <button
            type="submit"
            disabled={isPosting}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold py-3 rounded-xl shadow-lg transition-all"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default LoginForm;