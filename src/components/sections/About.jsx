import React from 'react';
import { Check } from 'lucide-react';

const HOOKS = [
  { name: 'useCrud',          desc: 'Encapsula lógica CRUD: formularios, confirmación de eliminación y despacho de acciones Redux.' },
  { name: 'useSearch',        desc: 'Filtra arrays por texto en múltiples campos usando useMemo para rendimiento óptimo.' },
  { name: 'useLocalStorage',  desc: 'Sincroniza estado React con localStorage para persistir preferencias del usuario.' },
  { name: 'usePagination',    desc: 'Divide listas en páginas con controles de navegación y reset automático al filtrar.' },
  { name: 'useNotification',  desc: 'Gestiona notificaciones toast con auto-dismiss y limpieza de timers.' },
];

const REQUISITOS = [
  '4 entidades con CRUD completo (Libros, Autores, Miembros, Préstamos)',
  'Formularios para cada entidad',
  'Tablas con búsqueda y paginación',
  'Backend propio con JSON Server',
  '8 secciones (Landing, Login, Registro, Dashboard, Libros, Autores, Miembros, Préstamos, Acerca de, Panel Admin)',
  'Landing Page incluida',
  'Diseño completamente responsive',
  '5 Custom Hooks propios',
  'Redux Toolkit como estado global',
  'React Router v6 para enrutamiento',
  'Rutas protegidas (requieren login)',
  'Ruta oculta solo para administrador (Panel de Usuarios)',
  'Sistema de login y registro con roles',
];

export default function About() {
  return (
    <div className="animate-fadeIn max-w-4xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Acerca del Proyecto</h2>
        <p className="text-slate-400">BookLib Pro — Sistema de Gestión de Biblioteca</p>
      </div>

      <div className="glass-card p-6 mb-6">
        <h3 className="text-white font-bold text-lg mb-4">Información Académica</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          {[
            ['Universidad', 'Universidad Valle del Momboy (UVM)'],
            ['Carrera', 'Ingeniería en '],
            ['Materia', 'Front End II'],
            ['Actividad', '4.1'],
            ['Docente', 'Anggelo Huz'],
            ['Integrantes', 'Carlos Rodríguez'],
          ].map(([k, v]) => (
            <div key={k} className="flex gap-2">
              <span className="text-slate-500 w-28 flex-shrink-0">{k}:</span>
              <span className="text-slate-200 font-medium">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-6 mb-6">
        <h3 className="text-white font-bold text-lg mb-4">Custom Hooks (×5)</h3>
        <div className="space-y-4">
          {HOOKS.map((h, i) => (
            <div key={h.name} className="flex gap-4 p-3 rounded-lg bg-navy-950/40">
              <div className="w-7 h-7 rounded-full bg-navy-700 flex items-center justify-center text-xs font-bold text-navy-200 flex-shrink-0 mt-0.5">{i + 1}</div>
              <div>
                <p className="text-navy-300 font-semibold font-mono text-sm">{h.name}</p>
                <p className="text-slate-400 text-sm mt-1">{h.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-white font-bold text-lg mb-4">Requisitos Cumplidos</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
          {REQUISITOS.map(item => (
            <div key={item} className="flex gap-2 items-start">
              <Check size={14} className="text-emerald-400 mt-0.5 flex-shrink-0"/>
              <span className="text-slate-300">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}