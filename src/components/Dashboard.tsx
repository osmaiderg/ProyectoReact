// src/components/Dashboard.tsx
import React from 'react';
import useAuthStore from '../store/AuthStore copy';

const Dashboard: React.FC = () => {
  const { isAuthenticated, user, asyncLogout, loading, error, getProfile } = useAuthStore();

  if (!isAuthenticated) {
    return <div>No autenticado</div>; // O redirigir al login
  }

  const handleLogout = async () => {
    try {
      await asyncLogout();
    } catch (err) {
      console.error('Error al cerrar sesión', err);
    }
  };

  const handleGetProfile = async () => {
    try {
      await getProfile();
      alert('Perfil actualizado desde la base de datos');
    } catch (err) {
      console.error('Error al obtener perfil', err);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-indigo-50 p-8 rounded-3xl max-w-md">
        <h1 className="text-4xl font-black text-indigo-900 mb-2">
          Hola de nuevo, {user?.name || user?.email} 👋
        </h1>
        <p className="text-indigo-600 font-medium mb-2">Email: {user?.email}</p>
        <p className="text-indigo-600 font-medium mb-6">Rol: {user?.role}</p>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm border border-red-200">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <button
            onClick={handleGetProfile}
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-bold py-2 px-4 rounded-full transition-all"
          >
            {loading ? 'Cargando...' : 'Probar conexión DB'}
          </button>

          <button
            onClick={handleLogout}
            disabled={loading}
            className="w-full bg-white border-2 border-indigo-600 text-indigo-600 px-6 py-2 rounded-full font-bold hover:bg-indigo-600 hover:text-white transition-colors disabled:opacity-50"
          >
            {loading ? 'Cerrando...' : 'Cerrar sesión'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;