import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchBooks, addBook, updateBook, deleteBook } from '../../store/slices/booksSlice';
import { fetchAuthors } from '../../store/slices/authorsSlice';
import { useCrud } from '../../hooks/useCrud';
import { useSearch } from '../../hooks/useSearch';
import { usePagination } from '../../hooks/usePagination';
import { useNotification } from '../../hooks/useNotification';
import {
  Modal, ConfirmDialog, Toast, Spinner, EmptyState,
  Badge, Pagination, SearchInput, SectionHeader
} from '../ui';

// ── Book Form ──────────────────────────────────────────────
function BookForm({ initial, authors, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    initial || { title: '', authorId: '', genre: '', year: '', stock: '', isbn: '' }
  );
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, authorId: Number(form.authorId), year: Number(form.year), stock: Number(form.stock) });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-slate-400 text-sm mb-1">Título *</label>
          <input required value={form.title} onChange={e => set('title', e.target.value)}
            placeholder="Título del libro" className="input-field" />
        </div>
        <div>
          <label className="block text-slate-400 text-sm mb-1">Autor *</label>
          <select required value={form.authorId} onChange={e => set('authorId', e.target.value)}
            className="input-field">
            <option value="">— Seleccionar —</option>
            {authors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-slate-400 text-sm mb-1">Género *</label>
          <input required value={form.genre} onChange={e => set('genre', e.target.value)}
            placeholder="Ej. Novela, Poesía..." className="input-field" />
        </div>
        <div>
          <label className="block text-slate-400 text-sm mb-1">Año de publicación</label>
          <input type="number" value={form.year} onChange={e => set('year', e.target.value)}
            placeholder="1967" className="input-field" />
        </div>
        <div>
          <label className="block text-slate-400 text-sm mb-1">Stock (unidades)</label>
          <input type="number" min="0" value={form.stock} onChange={e => set('stock', e.target.value)}
            placeholder="5" className="input-field" />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-slate-400 text-sm mb-1">ISBN</label>
          <input value={form.isbn} onChange={e => set('isbn', e.target.value)}
            placeholder="978-0-00-000000-0" className="input-field font-mono text-sm" />
        </div>
      </div>
      <div className="flex gap-3 justify-end pt-2">
        <button type="button" onClick={onCancel} className="btn-ghost">Cancelar</button>
        <button type="submit" className="btn-primary">{initial ? 'Actualizar' : 'Crear Libro'}</button>
      </div>
    </form>
  );
}

// ── Main Section ───────────────────────────────────────────
export default function Books() {
  const dispatch = useDispatch();
  const allBooks = useSelector(s => s.books.items);
  const authors = useSelector(s => s.authors.items);
  const status = useSelector(s => s.books.status);
  const { notification, notify, dismiss } = useNotification();

  useEffect(() => {
    if (status === 'idle') dispatch(fetchBooks());
  }, [status, dispatch]);

  useEffect(() => {
    dispatch(fetchAuthors());
  }, [dispatch]);

  const { query, setQuery, filtered } = useSearch(allBooks, ['title', 'genre', 'isbn']);
  const { page, totalPages, paginated, nextPage, prevPage, goToPage } = usePagination(filtered, 5);
  const {
    editItem, showForm, confirmDelete,
    handleAdd, handleEdit, handleDelete,
    confirmDeleteItem, handleSubmit, handleCancel, setConfirmDelete,
  } = useCrud(addBook, updateBook, deleteBook, notify);

  const getAuthorName = (id) => authors.find(a => a.id === Number(id))?.name || '—';

  if (status === 'loading') return <Spinner text="Cargando libros..." />;

  return (
    <div className="animate-fadeIn">
      <SectionHeader
        title="📚 Libros"
        subtitle={`${allBooks.length} libros registrados`}
        action={
          <button onClick={handleAdd} className="btn-primary flex items-center gap-2">
            <span className="text-lg">+</span> Nuevo Libro
          </button>
        }
      />

      <div className="glass-card p-5">
        {/* Search */}
        <div className="mb-4 max-w-sm">
          <SearchInput value={query} onChange={setQuery} placeholder="Buscar por título, género, ISBN..." />
        </div>

        {/* Table */}
        {paginated.length === 0 ? (
          <EmptyState icon="📚" title="Sin libros" subtitle="No hay libros que coincidan con tu búsqueda."
            action={<button onClick={handleAdd} className="btn-primary">+ Agregar primer libro</button>} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-900/60">
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4">Título</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4 hidden md:table-cell">Autor</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4 hidden lg:table-cell">Género</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4 hidden xl:table-cell">Año</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4">Stock</th>
                  <th className="text-right text-slate-400 font-semibold pb-3">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map(book => (
                  <tr key={book.id} className="border-b border-navy-900/30 table-row transition-colors">
                    <td className="py-3 pr-4">
                      <div>
                        <p className="text-white font-medium">{book.title}</p>
                        <p className="text-slate-500 text-xs font-mono hidden sm:block">{book.isbn}</p>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-slate-300 hidden md:table-cell">{getAuthorName(book.authorId)}</td>
                    <td className="py-3 pr-4 hidden lg:table-cell">
                      <Badge color="blue">{book.genre}</Badge>
                    </td>
                    <td className="py-3 pr-4 text-slate-400 font-mono hidden xl:table-cell">{book.year}</td>
                    <td className="py-3 pr-4">
                      <Badge color={book.stock > 3 ? 'green' : book.stock > 0 ? 'yellow' : 'red'}>
                        {book.stock} uds.
                      </Badge>
                    </td>
                    <td className="py-3 text-right">
                      <div className="flex gap-2 justify-end">
                        <button onClick={() => handleEdit(book)}
                          className="px-2.5 py-1 rounded text-xs bg-navy-800 hover:bg-navy-700 text-navy-200 transition-all">
                          Editar
                        </button>
                        <button onClick={() => handleDelete(book)}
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

      {/* Modals */}
      {showForm && (
        <Modal title={editItem ? '✏️ Editar Libro' : '➕ Nuevo Libro'} onClose={handleCancel} size="lg">
          <BookForm initial={editItem} authors={authors} onSubmit={handleSubmit} onCancel={handleCancel} />
        </Modal>
      )}

      {confirmDelete && (
        <ConfirmDialog
          message={`¿Seguro que deseas eliminar "${confirmDelete.title}"? Esta acción no se puede deshacer.`}
          onConfirm={confirmDeleteItem}
          onCancel={() => setConfirmDelete(null)}
        />
      )}

      <Toast notification={notification} onDismiss={dismiss} />
    </div>
  );
}
