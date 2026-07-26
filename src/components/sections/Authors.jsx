import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAuthors, addAuthor, updateAuthor, deleteAuthor } from '../../store/slices/authorsSlice';
import { useCrud } from '../../hooks/useCrud';
import { useSearch } from '../../hooks/useSearch';
import { usePagination } from '../../hooks/usePagination';
import { useNotification } from '../../hooks/useNotification';
import { Modal, ConfirmDialog, Toast, Spinner, EmptyState, Badge, Pagination, SearchInput, SectionHeader } from '../ui';

function AuthorForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial || { name:'', nationality:'', birthYear:'', active:true });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, birthYear: Number(form.birthYear), active: Boolean(form.active) });
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-slate-400 text-sm mb-1">Nombre completo *</label>
        <input required value={form.name} onChange={e => set('name', e.target.value)} placeholder="Nombre del autor" className="input-field"/>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-slate-400 text-sm mb-1">Nacionalidad</label>
          <input value={form.nationality} onChange={e => set('nationality', e.target.value)} placeholder="Ej. Colombiana" className="input-field"/>
        </div>
        <div>
          <label className="block text-slate-400 text-sm mb-1">Año de nacimiento</label>
          <input type="number" value={form.birthYear} onChange={e => set('birthYear', e.target.value)} placeholder="1927" className="input-field"/>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <input type="checkbox" id="active" checked={form.active} onChange={e => set('active', e.target.checked)} className="w-4 h-4 accent-navy-500 cursor-pointer"/>
        <label htmlFor="active" className="text-slate-300 text-sm cursor-pointer">Autor activo</label>
      </div>
      <div className="flex gap-3 justify-end pt-2">
        <button type="button" onClick={onCancel} className="btn-ghost">Cancelar</button>
        <button type="submit" className="btn-primary">{initial ? 'Actualizar' : 'Crear Autor'}</button>
      </div>
    </form>
  );
}

export default function Authors() {
  const dispatch   = useDispatch();
  const allAuthors = useSelector(s => s.authors.items);
  const status     = useSelector(s => s.authors.status);
  const { notification, notify, dismiss } = useNotification();
  const user = useSelector(s => s.auth.user);

  useEffect(() => { if (status === 'idle') dispatch(fetchAuthors()); }, [status, dispatch]);

  const { query, setQuery, filtered } = useSearch(allAuthors, ['name', 'nationality']);
  const { page, totalPages, paginated, nextPage, prevPage, goToPage } = usePagination(filtered, 5);
  const { editItem, showForm, confirmDelete, handleAdd, handleEdit, handleDelete, confirmDeleteItem, handleSubmit, handleCancel, setConfirmDelete } = useCrud(addAuthor, updateAuthor, deleteAuthor, notify);

  if (status === 'loading') return <Spinner text="Cargando autores..."/>;

  return (
    <div className="animate-fadeIn">
      <SectionHeader title="Autores" subtitle={`${allAuthors.length} registros`}
        action={user?.role === 'admin' && <button onClick={handleAdd} className="btn-primary">+ Nuevo Libro</button>}/>
      <div className="glass-card p-5">
        <div className="mb-4 max-w-sm">
          <SearchInput value={query} onChange={setQuery} placeholder="Buscar nombre, nacionalidad..."/>
        </div>
        {paginated.length === 0 ? (
          <EmptyState icon={<span className="text-4xl">✍️</span>} title="Sin autores" subtitle="No se encontraron autores."
            action={<button onClick={handleAdd} className="btn-primary">+ Agregar autor</button>}/>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-900/60">
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4">Nombre</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4 hidden md:table-cell">Nacionalidad</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4 hidden lg:table-cell">Nacimiento</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4">Estado</th>
                  <th className="text-right text-slate-400 font-semibold pb-3">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map(a => (
                  <tr key={a.id} className="border-b border-navy-900/30 table-row">
                    <td className="py-3 pr-4 text-white font-medium">{a.name}</td>
                    <td className="py-3 pr-4 text-slate-300 hidden md:table-cell">{a.nationality}</td>
                    <td className="py-3 pr-4 text-slate-400 font-mono hidden lg:table-cell">{a.birthYear}</td>
                    <td className="py-3 pr-4"><Badge color={a.active ? 'green' : 'gray'}>{a.active ? 'Activo' : 'Histórico'}</Badge></td>
                    <td className="py-3 text-right">
                      {user?.role === 'admin' && (
                      <div className="flex gap-2 justify-end">
                        <button onClick={() => handleEdit(a)} className="px-2.5 py-1 rounded text-xs bg-navy-800 hover:bg-navy-700 text-navy-200">Editar</button>
                        <button onClick={() => handleDelete(a)} className="px-2.5 py-1 rounded text-xs bg-red-900/40 hover:bg-red-800 text-red-300">Eliminar</button>
                      </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Pagination page={page} totalPages={totalPages} onPrev={prevPage} onNext={nextPage} onGoTo={goToPage}/>
      </div>
      {showForm && <Modal title={editItem ? 'Editar Autor' : 'Nuevo Autor'} onClose={handleCancel}><AuthorForm initial={editItem} onSubmit={handleSubmit} onCancel={handleCancel}/></Modal>}
      {confirmDelete && <ConfirmDialog message={`¿Eliminar a "${confirmDelete.name}"?`} onConfirm={confirmDeleteItem} onCancel={() => setConfirmDelete(null)}/>}
      <Toast notification={notification} onDismiss={dismiss}/>
    </div>
  );
}