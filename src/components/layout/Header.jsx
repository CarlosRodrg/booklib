import React from 'react';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';

const TITLES = {
  '/': 'Inicio',
  '/dashboard': 'Dashboard',
  '/books': 'Gestión de Libros',
  '/authors': 'Gestión de Autores',
  '/members': 'Gestión de Miembros',
  '/loans': 'Gestión de Préstamos',
  '/about': 'Acerca de',
  '/admin/users': 'Panel de Usuarios',
};

export default function Header({ sidebarOpen, onToggle }) {
  const location = useLocation();
  const books = useSelector(s => s.books.items);
  const members = useSelector(s => s.members.items);
  const title = TITLES[location.pathname] || 'BookLib Pro';
  const now = new Date().toLocaleDateString('es-VE', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <header
      className="fixed top-0 right-0 z-20 flex items-center justify-between h-16 px-4 lg:px-6 border-b border-navy-900/50 bg-slate-950/80 backdrop-blur-md transition-all duration-300"
      style={{ left: sidebarOpen ? '256px' : '0px' }}
    >
      <div className="flex items-center gap-4">
        <button
          onClick={onToggle}
          className="p-2 rounded-lg hover:bg-navy-900 text-slate-400 hover:text-white transition-all"
        >
          <Menu size={20}/>
        </button>
        <div className="hidden sm:block">
          <h1 className="text-white font-bold text-base">{title}</h1>
          <p className="text-slate-500 text-xs capitalize">{now}</p>
        </div>
      </div>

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
      </div>
    </header>
  );
}