import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleSidebar, setActiveSection } from '../../store/slices/uiSlice';
import { Menu, User } from 'lucide-react';

const SECTION_TITLES = {
  landing: 'Bienvenido',
  dashboard: 'Dashboard',
  books: 'Gestión de Libros',
  authors: 'Gestión de Autores',
  members: 'Gestión de Miembros',
  about: 'Acerca de',
};

export default function Header() {
  const dispatch = useDispatch();
  const sidebarOpen = useSelector(s => s.ui.sidebarOpen);
  const activeSection = useSelector(s => s.ui.activeSection);
  const books = useSelector(s => s.books.items);
  const members = useSelector(s => s.members.items);

  const now = new Date().toLocaleDateString('es-VE', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  const leftOffset = sidebarOpen ? '256px' : '0px';
  const mdLeftOffset = sidebarOpen ? '256px' : '64px';

  return (
    <header
      className="fixed top-0 right-0 z-20 flex items-center justify-between
        h-16 px-4 lg:px-6 border-b border-navy-900/50 bg-slate-950/80 backdrop-blur-md
        transition-all duration-300"
      style={{ left: `var(--header-left, ${leftOffset})` }}
    >
      <style>{`
        header { left: ${leftOffset}; }
        @media (min-width: 768px) { header { left: ${mdLeftOffset}; } }
      `}</style>

      <div className="flex items-center gap-4">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="p-2 rounded-lg hover:bg-navy-900 text-slate-400 hover:text-white transition-all"
        >
          <Menu size={20}/>
        </button>
        <div className="hidden sm:block">
          <h1 className="text-white font-bold text-base">{SECTION_TITLES[activeSection]}</h1>
          <p className="text-slate-500 text-xs capitalize">{now}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-4">
          <div className="text-right">
            <p className="text-slate-400 text-xs">Libros</p>
            <p className="text-white font-bold text-sm">{books.length}</p>
          </div>
          <div className="w-px h-8 bg-navy-900" />
          <div className="text-right">
            <p className="text-slate-400 text-xs">Miembros</p>
            <p className="text-white font-bold text-sm">{members.filter(m => m.active).length}</p>
          </div>
          <div className="w-px h-8 bg-navy-900" />
        </div>
        <button
          onClick={() => dispatch(setActiveSection('dashboard'))}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 transition-all"
        >
          <div className="w-7 h-7 rounded-full bg-navy-500 flex items-center justify-center text-white">
            <User size={14}/>
          </div>
          <span className="hidden sm:block text-slate-300 text-sm font-medium">Admin</span>
        </button>
      </div>
    </header>
  );
}