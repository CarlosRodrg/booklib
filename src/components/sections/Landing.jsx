import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, PenLine, Users, LayoutDashboard, RefreshCw, Workflow, Library, BookMarked } from 'lucide-react';

const FEATURES = [
  { icon: <BookOpen size={28}/>, title: 'Catálogo de Libros', desc: 'Gestiona el inventario completo con búsqueda, filtros y control de stock.' },
  { icon: <PenLine size={28}/>, title: 'Gestión de Autores', desc: 'Registro de autores con información biográfica y obras catalogadas.' },
  { icon: <Users size={28}/>, title: 'Miembros Activos', desc: 'Administra socios, préstamos activos y estado de membresías.' },
  { icon: <BookMarked size={28}/>, title: 'Control de Préstamos', desc: 'Registra préstamos con fechas de entrega y devolución.' },
  { icon: <LayoutDashboard size={28}/>, title: 'Dashboard Analítico', desc: 'Estadísticas y métricas clave en un panel centralizado.' },
  { icon: <RefreshCw size={28}/>, title: 'Estado en Tiempo Real', desc: 'Redux garantiza que todos los cambios se reflejen al instante.' },
  { icon: <Workflow size={28}/>, title: '5 Custom Hooks', desc: 'useCrud, useSearch, useLocalStorage, usePagination y useNotification.' },
  { icon: <Library size={28}/>, title: 'Rutas Protegidas', desc: 'Acceso por roles: administrador con panel exclusivo, usuario estándar.' },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-full">
      <section className="relative overflow-hidden pt-16 pb-24 px-6 text-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-navy-700/20 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-purple-900/15 blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-900/60 border border-navy-600/40 text-navy-300 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Sistema activo · Backend en localhost:3001
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight">
            Book<span className="text-navy-400">Lib</span> Pro
          </h1>
          <p className="text-2xl text-navy-300 font-light mb-10">Sistema de Gestión de Biblioteca</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate('/dashboard')} className="btn-primary text-base px-8 py-3 pulse-glow">
              Ver Dashboard →
            </button>
            <button onClick={() => navigate('/login')} className="btn-ghost text-base px-8 py-3 border border-navy-700">
              Iniciar sesión
            </button>
          </div>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-3">Funcionalidades del Sistema</h2>
            <p className="text-slate-400">Todo lo que necesitas para administrar tu biblioteca</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map(f => (
              <div key={f.title} className="glass-card p-5 hover:border-navy-500/40 transition-all group">
                <div className="text-navy-400 mb-3 group-hover:scale-110 transition-transform">{f.icon}</div>
                <h3 className="text-white font-semibold mb-2 text-sm">{f.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-3xl mx-auto glass-card p-8 text-center">
          <h3 className="text-white font-bold text-lg mb-4">Stack Tecnológico</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {['React 18', 'Redux Toolkit', 'React Router v6', 'Tailwind CSS', 'JSON Server', 'Custom Hooks', 'Lucide React'].map(t => (
              <span key={t} className="badge bg-navy-800 text-navy-200 text-sm px-3 py-1.5">{t}</span>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-navy-900">
            <p className="text-slate-500 text-sm">Universidad Valle del Momboy · Programación Frontend</p>
          </div>
        </div>
      </section>
    </div>
  );
}