import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setActiveSection } from '../../store/slices/uiSlice';
import { Badge } from '../ui';
import { BookOpen, PenLine, Users, Tag, BookMarked, ChevronRight } from 'lucide-react';

export default function Dashboard() {
  const dispatch = useDispatch();
  const books = useSelector(s => s.books.items);
  const authors = useSelector(s => s.authors.items);
  const members = useSelector(s => s.members.items);

  const totalStock = books.reduce((a, b) => a + (b.stock || 0), 0);
  const activeMembers = members.filter(m => m.active).length;
  const inactiveMembers = members.filter(m => !m.active).length;
  const activeAuthors = authors.filter(a => a.active).length;

  const genreCount = books.reduce((acc, b) => {
    acc[b.genre] = (acc[b.genre] || 0) + 1;
    return acc;
  }, {});
  const topGenres = Object.entries(genreCount).sort((a, b) => b[1] - a[1]);

  const statCards = [
    { label: 'Total Libros', value: books.length, sub: `${totalStock} unidades en stock`, icon: <BookOpen size={24}/>, color: 'text-navy-300', action: 'books' },
    { label: 'Autores', value: authors.length, sub: `${activeAuthors} activos`, icon: <PenLine size={24}/>, color: 'text-emerald-300', action: 'authors' },
    { label: 'Miembros Activos', value: activeMembers, sub: `${inactiveMembers} inactivos`, icon: <Users size={24}/>, color: 'text-purple-300', action: 'members' },
    { label: 'Géneros', value: topGenres.length, sub: 'categorías literarias', icon: <Tag size={24}/>, color: 'text-yellow-300', action: 'books' },
  ];

  return (
    <div className="animate-fadeIn">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">Panel de Control</h2>
        <p className="text-slate-400 text-sm mt-1">Resumen general del sistema de biblioteca</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {statCards.map(card => (
          <button
            key={card.label}
            onClick={() => dispatch(setActiveSection(card.action))}
            className="stat-card text-left group w-full"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`group-hover:scale-110 transition-transform duration-200 ${card.color}`}>{card.icon}</div>
              <ChevronRight size={14} className="text-slate-600 group-hover:text-navy-400 transition-colors"/>
            </div>
            <div className={`text-3xl font-extrabold mb-1 ${card.color}`}>{card.value}</div>
            <div className="text-white font-semibold text-sm">{card.label}</div>
            <div className="text-slate-500 text-xs mt-1">{card.sub}</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <BookOpen size={16} className="text-navy-400"/> Libros Recientes
            </h3>
            <button onClick={() => dispatch(setActiveSection('books'))} className="text-navy-400 text-xs hover:text-navy-300">Ver todos →</button>
          </div>
          <div className="space-y-3">
            {books.slice(0, 4).map(b => (
              <div key={b.id} className="flex items-center gap-3 p-2 rounded-lg table-row">
                <div className="w-8 h-10 rounded bg-navy-800 flex items-center justify-center flex-shrink-0 text-navy-400">
                  <BookMarked size={16}/>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{b.title}</p>
                  <p className="text-slate-500 text-xs">{b.genre} · {b.year}</p>
                </div>
                <Badge color={b.stock > 3 ? 'green' : b.stock > 0 ? 'yellow' : 'red'}>
                  {b.stock} uds.
                </Badge>
              </div>
            ))}
            {books.length === 0 && <p className="text-slate-500 text-sm text-center py-4">Sin libros registrados</p>}
          </div>
        </div>

        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <Users size={16} className="text-navy-400"/> Miembros
            </h3>
            <button onClick={() => dispatch(setActiveSection('members'))} className="text-navy-400 text-xs hover:text-navy-300">Ver todos →</button>
          </div>
          <div className="space-y-3">
            {members.map(m => (
              <div key={m.id} className="flex items-center gap-3 p-2 rounded-lg table-row">
                <div className="w-8 h-8 rounded-full bg-navy-700 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {m.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{m.name}</p>
                  <p className="text-slate-500 text-xs">{m.email}</p>
                </div>
                <Badge color={m.active ? 'green' : 'red'}>{m.active ? 'Activo' : 'Inactivo'}</Badge>
              </div>
            ))}
            {members.length === 0 && <p className="text-slate-500 text-sm text-center py-4">Sin miembros registrados</p>}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-5">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Tag size={16} className="text-navy-400"/> Géneros Literarios
          </h3>
          <div className="space-y-3">
            {topGenres.map(([genre, count]) => (
              <div key={genre}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-300">{genre}</span>
                  <span className="text-slate-400 font-mono">{count} libro{count > 1 ? 's' : ''}</span>
                </div>
                <div className="h-1.5 bg-navy-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-navy-500 rounded-full transition-all duration-700"
                    style={{ width: `${(count / books.length) * 100}%` }}
                  />
                </div>
              </div>
            ))}
            {topGenres.length === 0 && <p className="text-slate-500 text-sm">Sin datos</p>}
          </div>
        </div>

        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <PenLine size={16} className="text-navy-400"/> Autores
            </h3>
            <button onClick={() => dispatch(setActiveSection('authors'))} className="text-navy-400 text-xs hover:text-navy-300">Gestionar →</button>
          </div>
          <div className="space-y-3">
            {authors.map(a => (
              <div key={a.id} className="flex items-center gap-3 p-2 rounded-lg table-row">
                <div className="w-8 h-8 rounded-full bg-purple-900/40 border border-purple-700/30 flex items-center justify-center flex-shrink-0 text-purple-400">
                  <PenLine size={14}/>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{a.name}</p>
                  <p className="text-slate-500 text-xs">{a.nationality}</p>
                </div>
                <Badge color={a.active ? 'green' : 'gray'}>{a.active ? 'Activo' : 'Histórico'}</Badge>
              </div>
            ))}
            {authors.length === 0 && <p className="text-slate-500 text-sm text-center py-4">Sin autores</p>}
          </div>
        </div>
      </div>
    </div>
  );
}