import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { registerUser, clearError } from '../../store/slices/authSlice';
import { Library } from 'lucide-react';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, status, error } = useSelector(s => s.auth);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [localError, setLocalError] = useState('');

  useEffect(() => { if (user) navigate('/dashboard'); }, [user, navigate]);
  useEffect(() => { return () => dispatch(clearError()); }, [dispatch]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLocalError('');
    if (form.password !== form.confirm) { setLocalError('Las contraseñas no coinciden.'); return; }
    if (form.password.length < 6) { setLocalError('La contraseña debe tener al menos 6 caracteres.'); return; }
    dispatch(registerUser({ name: form.name, email: form.email, password: form.password }));
  };

  const errorMsg = localError || error;

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 rounded-2xl bg-navy-600 items-center justify-center text-white mb-4 pulse-glow">
            <Library size={32}/>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Crear <span className="text-navy-400">cuenta</span></h1>
          <p className="text-slate-400 mt-1">Únete a BookLib Pro</p>
        </div>

        <div className="glass-card p-8">
          {errorMsg && (
            <div className="bg-red-900/40 border border-red-700/50 rounded-lg px-4 py-3 mb-4 text-red-300 text-sm">
              {errorMsg}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-slate-400 text-sm mb-1">Nombre completo</label>
              <input required value={form.name} onChange={e => set('name', e.target.value)}
                placeholder="Tu nombre" className="input-field" />
            </div>
            <div>
              <label className="block text-slate-400 text-sm mb-1">Correo electrónico</label>
              <input required type="email" value={form.email} onChange={e => set('email', e.target.value)}
                placeholder="correo@ejemplo.com" className="input-field" />
            </div>
            <div>
              <label className="block text-slate-400 text-sm mb-1">Contraseña</label>
              <input required type="password" value={form.password} onChange={e => set('password', e.target.value)}
                placeholder="Mínimo 6 caracteres" className="input-field" />
            </div>
            <div>
              <label className="block text-slate-400 text-sm mb-1">Confirmar contraseña</label>
              <input required type="password" value={form.confirm} onChange={e => set('confirm', e.target.value)}
                placeholder="Repite tu contraseña" className="input-field" />
            </div>
            <button type="submit" disabled={status === 'loading'} className="btn-primary w-full py-3 mt-2">
              {status === 'loading' ? 'Creando cuenta...' : 'Crear cuenta'}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-navy-900/50 text-center">
            <p className="text-slate-400 text-sm">
              ¿Ya tienes cuenta?{' '}
              <button onClick={() => navigate('/login')} className="text-navy-400 hover:text-navy-300 font-semibold">
                Inicia sesión
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}