import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchLoans, addLoan, updateLoan, deleteLoan } from '../../store/slices/loansSlice';
import { fetchBooks } from '../../store/slices/booksSlice';
import { fetchMembers } from '../../store/slices/membersSlice';
import { useCrud } from '../../hooks/useCrud';
import { useSearch } from '../../hooks/useSearch';
import { usePagination } from '../../hooks/usePagination';
import { useNotification } from '../../hooks/useNotification';
import { Modal, ConfirmDialog, Toast, Spinner, EmptyState, Badge, Pagination, SearchInput, SectionHeader } from '../ui';

function LoanForm({ initial, books, members, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial || { bookId:'', memberId:'', loanDate: new Date().toISOString().split('T')[0], dueDate:'', returnDate:'', status:'active' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, bookId: Number(form.bookId), memberId: Number(form.memberId), returnDate: form.returnDate || null });
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-slate-400 text-sm mb-1">Libro *</label>
          <select required value={form.bookId} onChange={e => set('bookId', e.target.value)} className="input-field">
            <option value="">— Seleccionar —</option>
            {books.map(b => <option key={b.id} value={b.id}>{b.title}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-slate-400 text-sm mb-1">Miembro *</label>
          <select required value={form.memberId} onChange={e => set('memberId', e.target.value)} className="input-field">
            <option value="">— Seleccionar —</option>
            {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-slate-400 text-sm mb-1">Fecha de préstamo *</label>
          <input required type="date" value={form.loanDate} onChange={e => set('loanDate', e.target.value)} className="input-field"/>
        </div>
        <div>
          <label className="block text-slate-400 text-sm mb-1">Fecha de devolución *</label>
          <input required type="date" value={form.dueDate} onChange={e => set('dueDate', e.target.value)} className="input-field"/>
        </div>
        <div>
          <label className="block text-slate-400 text-sm mb-1">Fecha de retorno</label>
          <input type="date" value={form.returnDate || ''} onChange={e => set('returnDate', e.target.value)} className="input-field"/>
        </div>
        <div>
          <label className="block text-slate-400 text-sm mb-1">Estado</label>
          <select value={form.status} onChange={e => set('status', e.target.value)} className="input-field">
            <option value="active">Activo</option>
            <option value="returned">Devuelto</option>
            <option value="overdue">Vencido</option>
          </select>
        </div>
      </div>
      <div className="flex gap-3 justify-end pt-2">
        <button type="button" onClick={onCancel} className="btn-ghost">Cancelar</button>
        <button type="submit" className="btn-primary">{initial ? 'Actualizar' : 'Registrar Préstamo'}</button>
      </div>
    </form>
  );
}

const STATUS_COLORS = { active: 'yellow', returned: 'green', overdue: 'red' };
const STATUS_LABELS = { active: 'Activo', returned: 'Devuelto', overdue: 'Vencido' };

export default function Loans() {
  const dispatch = useDispatch();
  const allLoans = useSelector(s => s.loans.items);
  const books    = useSelector(s => s.books.items);
  const members  = useSelector(s => s.members.items);
  const status   = useSelector(s => s.loans.status);
  const { notification, notify, dismiss } = useNotification();
  const user = useSelector(s => s.auth.user);

  useEffect(() => { if (status === 'idle') dispatch(fetchLoans()); }, [status, dispatch]);
  useEffect(() => { dispatch(fetchBooks()); dispatch(fetchMembers()); }, [dispatch]);

  const getBook   = (id) => books.find(b => b.id === Number(id))?.title || '—';
  const getMember = (id) => members.find(m => m.id === Number(id))?.name || '—';
  const loansWithNames = allLoans.map(l => ({ ...l, bookName: getBook(l.bookId), memberName: getMember(l.memberId) }));

  const { query, setQuery, filtered } = useSearch(loansWithNames, ['bookName', 'memberName', 'status']);
  const { page, totalPages, paginated, nextPage, prevPage, goToPage } = usePagination(filtered, 5);
  const { editItem, showForm, confirmDelete, handleAdd, handleEdit, handleDelete, confirmDeleteItem, handleSubmit, handleCancel, setConfirmDelete } = useCrud(addLoan, updateLoan, deleteLoan, notify);

  if (status === 'loading') return <Spinner text="Cargando préstamos..."/>;

  return (
    <div className="animate-fadeIn">
      <SectionHeader title="Préstamos" subtitle={`${allLoans.length} registros · ${allLoans.filter(l=>l.status==='active').length} activos`}
        action={user?.role === 'admin' && <button onClick={handleAdd} className="btn-primary">+ Nuevo Libro</button>}/>
      <div className="glass-card p-5">
        <div className="mb-4 max-w-sm">
          <SearchInput value={query} onChange={setQuery} placeholder="Buscar libro, miembro, estado..."/>
        </div>
        {paginated.length === 0 ? (
          <EmptyState icon={<span className="text-4xl">📋</span>} title="Sin préstamos" subtitle="No hay préstamos registrados."
            action={<button onClick={handleAdd} className="btn-primary">+ Registrar préstamo</button>}/>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-900/60">
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4">Libro</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4 hidden md:table-cell">Miembro</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4 hidden lg:table-cell">Préstamo</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4 hidden lg:table-cell">Devolución</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4">Estado</th>
                  <th className="text-right text-slate-400 font-semibold pb-3">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map(loan => (
                  <tr key={loan.id} className="border-b border-navy-900/30 table-row">
                    <td className="py-3 pr-4 text-white font-medium">{getBook(loan.bookId)}</td>
                    <td className="py-3 pr-4 text-slate-300 hidden md:table-cell">{getMember(loan.memberId)}</td>
                    <td className="py-3 pr-4 text-slate-400 font-mono text-xs hidden lg:table-cell">{loan.loanDate}</td>
                    <td className="py-3 pr-4 text-slate-400 font-mono text-xs hidden lg:table-cell">{loan.dueDate}</td>
                    <td className="py-3 pr-4"><Badge color={STATUS_COLORS[loan.status] || 'gray'}>{STATUS_LABELS[loan.status] || loan.status}</Badge></td>
                    <td className="py-3 text-right">
                      {user?.role === 'admin' && (
                      <div className="flex gap-2 justify-end">
                        <button onClick={() => handleEdit(loan)} className="px-2.5 py-1 rounded text-xs bg-navy-800 hover:bg-navy-700 text-navy-200">Editar</button>
                        <button onClick={() => handleDelete(loan)} className="px-2.5 py-1 rounded text-xs bg-red-900/40 hover:bg-red-800 text-red-300">Eliminar</button>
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
      {showForm && <Modal title={editItem ? 'Editar Préstamo' : 'Nuevo Préstamo'} onClose={handleCancel} size="lg"><LoanForm initial={editItem} books={books} members={members} onSubmit={handleSubmit} onCancel={handleCancel}/></Modal>}
      {confirmDelete && <ConfirmDialog message="¿Eliminar este préstamo?" onConfirm={confirmDeleteItem} onCancel={() => setConfirmDelete(null)}/>}
      <Toast notification={notification} onDismiss={dismiss}/>
    </div>
  );
}