import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchBooks } from './store/slices/booksSlice';
import { fetchAuthors } from './store/slices/authorsSlice';
import { fetchMembers } from './store/slices/membersSlice';

import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Landing from './components/sections/Landing';
import Dashboard from './components/sections/Dashboard';
import Books from './components/sections/Books';
import Authors from './components/sections/Authors';
import Members from './components/sections/Members';
import About from './components/sections/About';

const SECTIONS = {
  landing: Landing,
  dashboard: Dashboard,
  books: Books,
  authors: Authors,
  members: Members,
  about: About,
};

export default function App() {
  const dispatch = useDispatch();
  const activeSection = useSelector(s => s.ui.activeSection);
  const sidebarOpen = useSelector(s => s.ui.sidebarOpen);

  // Carga inicial de las 3 entidades al montar la app
  useEffect(() => {
    dispatch(fetchBooks());
    dispatch(fetchAuthors());
    dispatch(fetchMembers());
  }, [dispatch]);

  const ActiveComponent = SECTIONS[activeSection] || Landing;

  // En mobile: sin sidebar → left 0. En desktop: colapsado → 64px, expandido → 256px
  const mainML = sidebarOpen ? '256px' : '0px';
  const mainMLMd = sidebarOpen ? '256px' : '64px';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Sidebar />
      <Header />

      {/* Inyectar offset responsive sin depender de Tailwind JIT para valores dinámicos */}
     <style>{`
        #main-content { margin-left: ${mainML}; }
        @media (min-width: 768px) { #main-content { margin-left: ${mainMLMd}; } }
      `}</style>

      <main
        id="main-content"
        className="transition-all duration-300 pt-16 min-h-screen"
      >
        <div className="p-4 lg:p-6 max-w-7xl">
          <ActiveComponent />
        </div>
      </main>
    </div>
  );
}
