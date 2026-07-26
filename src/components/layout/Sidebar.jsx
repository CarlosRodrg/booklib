import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { logout } from '../../store/slices/authSlice';
import { Home, LayoutDashboard, BookOpen, PenLine, Users, Info, Library, BookMarked, LogOut, ShieldAlert } from 'lucide-react';

const NAV_ITEMS = [
  { path: '/',          icon: <Home size={18}/>,            label: 'Inicio' },
  { path: '/dashboard', icon: <LayoutDashboard size={18}/>, label: 'Dashboard' },
  { path: '/books',     icon: <BookOpen size={18}/>,        label: 'Libros' },
  { path: '/authors',   icon: <PenLine size={18}/>,         label: 'Autores' },
  { path: '/members',   icon: <Users size={18}/>,           label: 'Miembros' },
  { path: '/loans',     icon: <BookMarked size={18}/>,      label: 'Préstamos' },
  { path: '/about',     icon: <Info size={18}/>,            label: 'Acerca de' },
];

const ADMIN_ITEMS = [
  { path: '/admin/users', icon: <ShieldAlert size={18}/>, label: 'Panel de Usuarios' },
];

function RoleBadge({ role }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold mt-1 ${role === 'admin' ? 'bg-yellow-900/60 text-yellow-300' : 'bg-navy-800 text-navy-300'}`}>
      {role === 'admin' ? 'Administrador' : 'Usuario'}
    </span>
  );
}

export default function Sidebar({ open, onClose }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector(s => s.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/50 z-20 md:hidden" onClick={onClose} />
      )}

      <aside
        className="fixed top-0 left-0 h-full z-30 flex flex-col bg-slate-950 border-r border-navy-900/60 transition-all duration-300"
        style={{ width: open ? '256px' : '0px', overflow: 'hidden' }}
      >
        {/* Logo */}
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

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto w-64">
          <p className="text-slate-600 text-xs font-semibold uppercase tracking-widest px-3 mb-3">Navegación</p>
          {NAV_ITEMS.map(item => (
            <button
              key={item.path}
              onClick={() => { navigate(item.path); onClose(); }}
              className={`sidebar-link ${isActive(item.path) ? 'active' : ''}`}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}

          {/* Sección admin — solo visible para admin */}
          {user?.role === 'admin' && (
            <>
              <p className="text-slate-600 text-xs font-semibold uppercase tracking-widest px-3 mt-4 mb-3">Administración</p>
              {ADMIN_ITEMS.map(item => (
                <button
                  key={item.path}
                  onClick={() => { navigate(item.path); onClose(); }}
                  className={`sidebar-link ${isActive(item.path) ? 'active' : ''}`}
                >
                  <span className="flex-shrink-0 text-yellow-400">{item.icon}</span>
                  <span className="text-yellow-300">{item.label}</span>
                </button>
              ))}
            </>
          )}
        </nav>

        {/* User + Logout */}
        <div className="px-4 py-4 border-t border-navy-900/50 w-64">
          <div className="glass-card p-3 mb-3">
            <p className="text-white text-sm font-semibold truncate">{user?.name}</p>
            <p className="text-slate-500 text-xs truncate">{user?.email}</p>
            <RoleBadge role={user?.role} />
          </div>
          <button onClick={handleLogout} className="sidebar-link text-red-400 hover:text-red-300 w-full">
            <LogOut size={16}/>
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>
    </>
  );
}