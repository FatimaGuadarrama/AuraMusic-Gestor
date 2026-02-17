import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import authService from '../../services/authService';
import { Mail, Lock, ArrowRight, LogIn } from 'lucide-react';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { token, user } = await authService.login(email, password);
      login(user, token);
      toast.success('¡Inicio de sesión exitoso!');
      navigate('/home');
    } catch (err) {
      setError(err.message || 'No fue posible iniciar sesión. Revisa tu usuario y contraseña.');
      toast.error(err.message || 'No fue posible iniciar sesión.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300">
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-[size:20px_20px] opacity-30" />

      <div className="relative w-full max-w-3xl px-12">
        <div className="bg-white/90 backdrop-blur-xl border border-slate-300 rounded-3xl shadow-xl shadow-slate-400/40 p-16">
          
          {/* Header */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-900 shadow-lg shadow-slate-800/40 mb-8">
              <LogIn className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>

            <h1 className="text-5xl font-bold text-slate-900 tracking-tight mb-4">
              Bienvenido de nuevo
            </h1>
            <p className="text-slate-600 text-xl">
              Inicia sesión para continuar
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Email Field */}
            <div className="space-y-2">
              <label className="block text-base font-semibold text-slate-700 uppercase tracking-wide">
                Email
              </label>
              <div className="relative group">
                <div
                  className={`absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none transition-colors duration-200 ${
                    focusedField === 'email' ? 'text-slate-700' : 'text-slate-400'
                  }`}
                >
                  <Mail className="h-6 w-6" strokeWidth={2} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full h-16 pl-16 pr-5 border-2 border-slate-300 rounded-xl bg-slate-50 text-slate-900 placeholder-slate-400 text-lg font-medium transition-all duration-200 focus:outline-none focus:border-slate-700 focus:bg-white focus:shadow-lg focus:shadow-slate-700/20"
                  placeholder="yo@ejemplo.com"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="block text-base font-semibold text-slate-700 uppercase tracking-wide">
                Contraseña
              </label>
              <div className="relative group">
                <div
                  className={`absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none transition-colors duration-200 ${
                    focusedField === 'password' ? 'text-slate-700' : 'text-slate-400'
                  }`}
                >
                  <Lock className="h-6 w-6" strokeWidth={2} />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full h-16 pl-16 pr-5 border-2 border-slate-300 rounded-xl bg-slate-50 text-slate-900 placeholder-slate-400 text-lg font-medium transition-all duration-200 focus:outline-none focus:border-slate-700 focus:bg-white focus:shadow-lg focus:shadow-slate-700/20"
                  placeholder="********"
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 p-4">
                <p className="text-base text-red-600 font-medium text-center">
                  {error}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              disabled={loading}
              className="group relative w-full h-16 bg-gradient-to-r from-slate-700 to-slate-900 hover:from-slate-800 hover:to-black active:scale-[0.98] text-white text-lg font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-slate-600/30 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-slate-700/40"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                {loading ? (
                  <>
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Iniciando sesión...
                  </>
                ) : (
                  <>
                    Iniciar sesión
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-200" strokeWidth={2.5} />
                  </>
                )}
              </span>
            </button>
          </form>

          {/* Footer */}
          <div className="mt-12 pt-6 border-t border-slate-300">
            <p className="text-center text-lg text-slate-700">
              ¿No tienes una cuenta?{' '}
              <Link to="/register" className="font-semibold text-slate-800 hover:text-slate-900 transition-colors duration-200">
                Regístrate
              </Link>
            </p>
          </div>
        </div>

        {/* Subtle footer text */}
        <p className="text-center text-base text-slate-600 mt-8">
            Al continuar, aceptas nuestros Términos & Política de Privacidad
        </p>
      </div>
    </div>
  );
};

export default LoginPage;