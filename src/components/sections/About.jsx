import React from 'react';

const HOOKS = [
  { name: 'useCrud', desc: 'Encapsula toda la lógica CRUD: apertura de formularios, confirmación de eliminación y despacho de acciones Redux.', file: 'hooks/useCrud.js' },
  { name: 'useSearch', desc: 'Filtra arrays de objetos por texto ingresado en múltiples campos configurables, usando useMemo para rendimiento.', file: 'hooks/useSearch.js' },
  { name: 'useLocalStorage', desc: 'Sincroniza estado React con localStorage, permitiendo persistencia entre sesiones sin código extra.', file: 'hooks/useLocalStorage.js' },
  { name: 'usePagination', desc: 'Divide listas en páginas, calculando páginas totales y exponiendo controles de navegación.', file: 'hooks/usePagination.js' },
  { name: 'useNotification', desc: 'Gestiona notificaciones toast con auto-dismiss configurable usando useEffect para el temporizador.', file: 'hooks/useNotification.js' },
];

const STACK = [
  { tech: 'React 18', role: 'Framework UI', desc: 'Componentes funcionales con Hooks modernos (useState, useEffect, useCallback, useMemo).' },
  { tech: 'Redux Toolkit', role: 'Estado Global', desc: 'createSlice y createAsyncThunk para manejar el estado de las 3 entidades + UI.' },
  { tech: 'Tailwind CSS', role: 'Estilos', desc: 'Diseño responsive utility-first con tema personalizado y clases componentes.' },
  { tech: 'JSON Server', role: 'Backend REST', desc: 'API REST completa en localhost:3001 sobre db.json como base de datos.' },
];

export default function About() {
  return (
    <div className="animate-fadeIn max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">ℹ️ Acerca del Proyecto</h2>
        <p className="text-slate-400">BookLib Pro — Sistema de Gestión de Biblioteca</p>
      </div>

      {/* Universidad Info */}
      <div className="glass-card p-6 mb-6">
        <h3 className="text-white font-bold text-lg mb-4">🎓 Información Académica</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          {[
            ['Universidad', 'Universidad Valle del Momboy'],
            ['Carrera', 'Ingeniería en Computación'],
            ['Materia', 'Front End II'],
            ['Actividad', 'Actividad 3.1'],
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

      {/* Custom Hooks */}
      <div className="glass-card p-6 mb-6">
        <h3 className="text-white font-bold text-lg mb-4">🎣 Custom Hooks (×5)</h3>
        <div className="space-y-4">
          {HOOKS.map((h, i) => (
            <div key={h.name} className="flex gap-4 p-3 rounded-lg bg-navy-950/40">
              <div className="w-7 h-7 rounded-full bg-navy-700 flex items-center justify-center text-xs font-bold text-navy-200 flex-shrink-0 mt-0.5">
                {i + 1}
              </div>
              <div>
                <p className="text-navy-300 font-semibold font-mono text-sm">{h.name}</p>
                <p className="text-slate-400 text-sm mt-1">{h.desc}</p>
                <p className="text-slate-600 text-xs mt-1 font-mono">{h.file}</p>
              </div>
            </div>
          ))}
        </div>
    
        </div>
      </div>
  );
}
