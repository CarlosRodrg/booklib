import React from 'react';
import { useDispatch } from 'react-redux';
import { setActiveSection } from '../../store/slices/uiSlice';
import { BookOpen, PenLine, Users, LayoutDashboard, RefreshCw, Workflow, Library } from 'lucide-react';

const FEATURES = [
  { icon: <BookOpen size={28}/>, title: 'Catálogo de Libros', desc: 'Gestiona el inventario completo con búsqueda, filtros y control de stock en tiempo real.' },
  { icon: <PenLine size={28}/>, title: 'Gestión de Autores', desc: 'Mantén un registro de autores con su información biográfica y obras catalogadas.' },
  { icon: <Users size={28}/>, title: 'Miembros Activos', desc: 'Administra socios de la biblioteca, préstamos activos y estado de membresías.' },
  { icon: <LayoutDashboard size={28}/>, title: 'Dashboard Analítico', desc: 'Visualiza estadísticas y métricas clave de la biblioteca en un panel centralizado.' },
  { icon: <RefreshCw size={28}/>, title: 'Estado en Tiempo Real', desc: 'Redux garantiza que todos los cambios se reflejen instantáneamente en toda la app.' },
  { icon: <Workflow size={28}/>, title: '5 Custom Hooks', desc: 'useCrud, useSearch, useLocalStorage, usePagination y useNotification para lógica reutilizable.' },
];

const STATS = [
  { label: 'Libros catalogados', value: '5+', icon: <BookOpen size={28}/> },
  { label: 'Autores registrados', value: '4+', icon: <PenLine size={28}/> },
  { label: 'Socios activos', value: '3+', icon: <Users size={28}/> },
  { label: 'Géneros literarios', value: '5', icon: <Library size={28}/> },
];

export default function Landing() {
  const dispatch = useDispatch();

  return (
    <div className="min-h-full">
      <section className="relative overflow-hidden pt-16 pb-24 px-6 text-center">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-navy-700/20 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-purple-900/15 blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight tracking-tight">
            Book<span className="text-navy-400">Lib</span> Pro
          </h1>
          <p className="text-2xl text-navy-300 font-light mb-3 tracking-wide">Sistema de Gestión de Biblioteca</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => dispatch(setActiveSection('dashboard'))}
              className="btn-primary text-base px-8 py-3 pulse-glow"
            >
              Ver Dashboard →
            </button>
            <button
              onClick={() => dispatch(setActiveSection('books'))}
              className="btn-ghost text-base px-8 py-3 border border-navy-700"
            >
              Explorar Libros
            </button>
          </div>
        </div>
      </section>

      <section className="px-6 mb-16">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map(s => (
            <div key={s.label} className="stat-card text-center">
              <div className="flex justify-center mb-2 text-navy-400">{s.icon}</div>
              <div className="text-2xl font-bold text-white">{s.value}</div>
              <div className="text-slate-400 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-3">Funcionalidades del Sistema</h2>
            <p className="text-slate-400">Todo lo que necesitas para administrar tu biblioteca</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map(f => (
              <div key={f.title} className="glass-card p-5 hover:border-navy-500/40 transition-all duration-200 group">
                <div className="text-navy-400 mb-3 group-hover:scale-110 transition-transform duration-200">{f.icon}</div>
                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}