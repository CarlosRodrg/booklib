import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser, clearError } from '../../store/slices/authSlice';
import { Library } from 'lucide-react';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, status, error } = useSelector(s => s.auth);
  const [form, setForm] = useState({ email: '', password: '' });

  useEffect(() => { if (user) navigate('/dashboard'); }, [user, navigate]);
  useEffect(() => { return () => dispatch(clearError()); }, [dispatch]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(form));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 rounded-2xl bg-navy-600 items-center justify-center text-white mb-4 pulse-glow">
            <Library size={32}/>
          </div>
          <h1 className="text-3xl font-extrabold text-white">BookLib <span className="text-navy-400">Pro</span></h1>
          <p className="text-slate-400 mt-1">Inicia sesión para continuar</p>
        </div>

        <div className="glass-card p-8">
          {error && (
            <div className="bg-red-900/40 border border-red-700/50 rounded-lg px-4 py-3 mb-4 text-red-300 text-sm">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-slate-400 text-sm mb-1">Correo electrónico</label>
              <input required type="email" value={form.email} onChange={e => set('email', e.target.value)}
                placeholder="correo@ejemplo.com" className="input-field" />
            </div>
            <div>
              <label className="block text-slate-400 text-sm mb-1">Contraseña</label>
              <input required type="password" value={form.password} onChange={e => set('password', e.target.value)}
                placeholder="••••••••" className="input-field" />
            </div>
            <button type="submit" disabled={status === 'loading'} className="btn-primary w-full py-3 mt-2">
              {status === 'loading' ? 'Iniciando sesión...' : 'Iniciar sesión'}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-navy-900/50 text-center">
            <p className="text-slate-400 text-sm">
              ¿No tienes cuenta?{' '}
              <button onClick={() => navigate('/register')} className="text-navy-400 hover:text-navy-300 font-semibold">
                Regístrate
              </button>
            </p>
          </div>
        </div>

        <div className="mt-4 glass-card p-4">
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest mb-2">Cuentas de prueba</p>
          <div className="space-y-1 text-xs">
            <p className="text-slate-400"><span className="text-yellow-400 font-semibold">Admin:</span> admin@booklib.com / admin123</p>
            <p className="text-slate-400"><span className="text-navy-400 font-semibold">Usuario:</span> user@booklib.com / user123</p>
          </div>
        </div>
      </div>
    </div>
  );
}