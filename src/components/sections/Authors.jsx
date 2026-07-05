import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAuthors, addAuthor, updateAuthor, deleteAuthor } from '../../store/slices/authorsSlice';
import { useCrud } from '../../hooks/useCrud';
import { useSearch } from '../../hooks/useSearch';
import { usePagination } from '../../hooks/usePagination';
import { useNotification } from '../../hooks/useNotification';
import {
  Modal, ConfirmDialog, Toast, Spinner, EmptyState,
  Badge, Pagination, SearchInput, SectionHeader
} from '../ui';

function AuthorForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    initial || { name: '', nationality: '', birthYear: '', active: true }
  );
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, birthYear: Number(form.birthYear), active: Boolean(form.active) });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-slate-400 text-sm mb-1">Nombre completo *</label>
        <input required value={form.name} onChange={e => set('name', e.target.value)}
          placeholder="Nombre del autor" className="input-field" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-slate-400 text-sm mb-1">Nacionalidad</label>
          <input value={form.nationality} onChange={e => set('nationality', e.target.value)}
            placeholder="Ej. Colombiana" className="input-field" />
        </div>
        <div>
          <label className="block text-slate-400 text-sm mb-1">Año de nacimiento</label>
          <input type="number" value={form.birthYear} onChange={e => set('birthYear', e.target.value)}
            placeholder="1927" className="input-field" />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <input type="checkbox" id="active" checked={form.active}
          onChange={e => set('active', e.target.checked)}
          className="w-4 h-4 accent-navy-500 cursor-pointer" />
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
  const dispatch = useDispatch();
  const allAuthors = useSelector(s => s.authors.items);
  const status = useSelector(s => s.authors.status);
  const books = useSelector(s => s.books.items);
  const { notification, notify, dismiss } = useNotification();

  useEffect(() => {
    if (status === 'idle') dispatch(fetchAuthors());
  }, [status, dispatch]);

  const { query, setQuery, filtered } = useSearch(allAuthors, ['name', 'nationality']);
  const { page, totalPages, paginated, nextPage, prevPage, goToPage } = usePagination(filtered, 5);
  const {
    editItem, showForm, confirmDelete,
    handleAdd, handleEdit, handleDelete,
    confirmDeleteItem, handleSubmit, handleCancel, setConfirmDelete,
  } = useCrud(addAuthor, updateAuthor, deleteAuthor, notify);

  const getBooksCount = (authorId) => books.filter(b => Number(b.authorId) === authorId).length;

  if (status === 'loading') return <Spinner text="Cargando autores..." />;

  return (
    <div className="animate-fadeIn">
      <SectionHeader
        title="✍️ Autores"
        subtitle={`${allAuthors.length} autores registrados`}
        action={
          <button onClick={handleAdd} className="btn-primary flex items-center gap-2">
            <span className="text-lg">+</span> Nuevo Autor
          </button>
        }
      />

      <div className="glass-card p-5">
        <div className="mb-4 max-w-sm">
          <SearchInput value={query} onChange={setQuery} placeholder="Buscar por nombre, nacionalidad..." />
        </div>

        {paginated.length === 0 ? (
          <EmptyState icon="✍️" title="Sin autores" subtitle="No hay autores que coincidan con tu búsqueda."
            action={<button onClick={handleAdd} className="btn-primary">+ Agregar primer autor</button>} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-900/60">
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4">Nombre</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4 hidden md:table-cell">Nacionalidad</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4 hidden lg:table-cell">Nacimiento</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4">Estado</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4 hidden xl:table-cell">Libros</th>
                  <th className="text-right text-slate-400 font-semibold pb-3">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map(author => (
                  <tr key={author.id} className="border-b border-navy-900/30 table-row transition-colors">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-900/40 border border-purple-700/30 flex items-center justify-center text-sm flex-shrink-0">
                          ✍️
                        </div>
                        <span className="text-white font-medium">{author.name}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-slate-300 hidden md:table-cell">{author.nationality}</td>
                    <td className="py-3 pr-4 text-slate-400 font-mono hidden lg:table-cell">{author.birthYear}</td>
                    <td className="py-3 pr-4">
                      <Badge color={author.active ? 'green' : 'gray'}>
                        {author.active ? 'Activo' : 'Histórico'}
                      </Badge>
                    </td>
                    <td className="py-3 pr-4 hidden xl:table-cell">
                      <Badge color="blue">{getBooksCount(author.id)} libro(s)</Badge>
                    </td>
                    <td className="py-3 text-right">
                      <div className="flex gap-2 justify-end">
                        <button onClick={() => handleEdit(author)}
                          className="px-2.5 py-1 rounded text-xs bg-navy-800 hover:bg-navy-700 text-navy-200 transition-all">
                          Editar
                        </button>
                        <button onClick={() => handleDelete(author)}
                          className="px-2.5 py-1 rounded text-xs bg-red-900/40 hover:bg-red-800 text-red-300 transition-all">
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <Pagination page={page} totalPages={totalPages} onPrev={prevPage} onNext={nextPage} onGoTo={goToPage} />
      </div>

      {showForm && (
        <Modal title={editItem ? '✏️ Editar Autor' : '➕ Nuevo Autor'} onClose={handleCancel}>
          <AuthorForm initial={editItem} onSubmit={handleSubmit} onCancel={handleCancel} />
        </Modal>
      )}

      {confirmDelete && (
        <ConfirmDialog
          message={`¿Seguro que deseas eliminar a "${confirmDelete.name}"?`}
          onConfirm={confirmDeleteItem}
          onCancel={() => setConfirmDelete(null)}
        />
      )}

      <Toast notification={notification} onDismiss={dismiss} />
    </div>
  );
}
