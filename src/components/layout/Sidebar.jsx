import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setActiveSection, setSidebarOpen } from '../../store/slices/uiSlice';
import { Home, LayoutDashboard, BookOpen, PenLine, Users, Info, Library } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'landing',   icon: <Home size={18}/>,            label: 'Inicio' },
  { id: 'dashboard', icon: <LayoutDashboard size={18}/>, label: 'Dashboard' },
  { id: 'books',     icon: <BookOpen size={18}/>,        label: 'Libros' },
  { id: 'authors',   icon: <PenLine size={18}/>,         label: 'Autores' },
  { id: 'members',   icon: <Users size={18}/>,           label: 'Miembros' },
  { id: 'about',     icon: <Info size={18}/>,            label: 'Acerca de' },
];

export default function Sidebar() {
  const dispatch = useDispatch();
  const activeSection = useSelector(s => s.ui.activeSection);
  const sidebarOpen = useSelector(s => s.ui.sidebarOpen);

  const navigate = (id) => {
    dispatch(setActiveSection(id));
  };

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => dispatch(setSidebarOpen(false))}
        />
      )}

      <aside
        className="fixed top-0 left-0 h-full z-30 flex flex-col bg-slate-950 border-r border-navy-900/60 transition-all duration-300"
        style={{ width: sidebarOpen ? '256px' : '0px', overflow: 'hidden' }}
      >
        <div className="flex items-center gap-3 px-5 py-5 border-b border-navy-900/50 min-h-[72px] w-64">
          <div className="w-9 h-9 rounded-lg bg-navy-600 flex items-center justify-center flex-shrink-0 pulse-glow text-white">
            <Library size={20}/>
          </div>
          <div>
            <span className="font-bold text-white text-base leading-tight">BookLib</span>
            <span className="font-bold text-navy-400 text-base leading-tight"> Pro</span>
            <p className="text-slate-500 text-xs">Gestión de Biblioteca</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto w-64">
          <p className="text-slate-600 text-xs font-semibold uppercase tracking-widest px-3 mb-3">Navegación</p>
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`sidebar-link ${activeSection === item.id ? 'active' : ''}`}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="px-4 py-4 border-t border-navy-900/50 w-64">
          <div className="glass-card p-3 text-center">
            <p className="text-navy-300 text-xs font-semibold">UVM · Front End II</p>
            <p className="text-slate-500 text-xs">Actividad 3.1</p>
          </div>
        </div>
      </aside>
    </>
  );
}