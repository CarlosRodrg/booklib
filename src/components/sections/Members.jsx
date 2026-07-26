import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchMembers, addMember, updateMember, deleteMember } from '../../store/slices/membersSlice';
import { useCrud } from '../../hooks/useCrud';
import { useSearch } from '../../hooks/useSearch';
import { usePagination } from '../../hooks/usePagination';
import { useNotification } from '../../hooks/useNotification';
import { Modal, ConfirmDialog, Toast, Spinner, EmptyState, Badge, Pagination, SearchInput, SectionHeader } from '../ui';

function MemberForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial || { name:'', email:'', phone:'', joinDate: new Date().toISOString().split('T')[0], active:true, loans:0 });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, active: Boolean(form.active), loans: Number(form.loans) });
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-slate-400 text-sm mb-1">Nombre completo *</label>
        <input required value={form.name} onChange={e => set('name', e.target.value)} placeholder="Nombre" className="input-field"/>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-slate-400 text-sm mb-1">Correo *</label>
          <input required type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="correo@ejemplo.com" className="input-field"/>
        </div>
        <div>
          <label className="block text-slate-400 text-sm mb-1">Teléfono</label>
          <input value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="0414-0000000" className="input-field"/>
        </div>
        <div>
          <label className="block text-slate-400 text-sm mb-1">Fecha de ingreso</label>
          <input type="date" value={form.joinDate} onChange={e => set('joinDate', e.target.value)} className="input-field"/>
        </div>
        <div>
          <label className="block text-slate-400 text-sm mb-1">Préstamos activos</label>
          <input type="number" min="0" value={form.loans} onChange={e => set('loans', e.target.value)} className="input-field"/>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <input type="checkbox" id="mactive" checked={form.active} onChange={e => set('active', e.target.checked)} className="w-4 h-4 accent-navy-500 cursor-pointer"/>
        <label htmlFor="mactive" className="text-slate-300 text-sm cursor-pointer">Membresía activa</label>
      </div>
      <div className="flex gap-3 justify-end pt-2">
        <button type="button" onClick={onCancel} className="btn-ghost">Cancelar</button>
        <button type="submit" className="btn-primary">{initial ? 'Actualizar' : 'Registrar'}</button>
      </div>
    </form>
  );
}

export default function Members() {
  const dispatch   = useDispatch();
  const allMembers = useSelector(s => s.members.items);
  const status     = useSelector(s => s.members.status);
  const { notification, notify, dismiss } = useNotification();
  const user = useSelector(s => s.auth.user);

  useEffect(() => { if (status === 'idle') dispatch(fetchMembers()); }, [status, dispatch]);

  const { query, setQuery, filtered } = useSearch(allMembers, ['name', 'email', 'phone']);
  const { page, totalPages, paginated, nextPage, prevPage, goToPage } = usePagination(filtered, 5);
  const { editItem, showForm, confirmDelete, handleAdd, handleEdit, handleDelete, confirmDeleteItem, handleSubmit, handleCancel, setConfirmDelete } = useCrud(addMember, updateMember, deleteMember, notify);

  if (status === 'loading') return <Spinner text="Cargando miembros..."/>;

  return (
    <div className="animate-fadeIn">
      <SectionHeader title="Miembros" subtitle={`${allMembers.length} registros · ${allMembers.filter(m=>m.active).length} activos`}
        action={user?.role === 'admin' && <button onClick={handleAdd} className="btn-primary">+ Nuevo Libro</button>}/>
      <div className="glass-card p-5">
        <div className="mb-4 max-w-sm">
          <SearchInput value={query} onChange={setQuery} placeholder="Buscar nombre, email, teléfono..."/>
        </div>
        {paginated.length === 0 ? (
          <EmptyState icon={<span className="text-4xl">👥</span>} title="Sin miembros" subtitle="No se encontraron miembros."
            action={<button onClick={handleAdd} className="btn-primary">+ Registrar miembro</button>}/>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-900/60">
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4">Miembro</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4 hidden md:table-cell">Teléfono</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4">Estado</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4 hidden lg:table-cell">Préstamos</th>
                  <th className="text-right text-slate-400 font-semibold pb-3">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map(m => (
                  <tr key={m.id} className="border-b border-navy-900/30 table-row">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-900/40 border border-emerald-700/30 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                          {m.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-white font-medium">{m.name}</p>
                          <p className="text-slate-500 text-xs">{m.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-slate-300 font-mono text-xs hidden md:table-cell">{m.phone}</td>
                    <td className="py-3 pr-4"><Badge color={m.active ? 'green' : 'red'}>{m.active ? 'Activo' : 'Inactivo'}</Badge></td>
                    <td className="py-3 pr-4 hidden lg:table-cell"><Badge color={m.loans > 0 ? 'yellow' : 'gray'}>{m.loans}</Badge></td>
                    <td className="py-3 text-right">
                      {user?.role === 'admin' && (
                      <div className="flex gap-2 justify-end">
                        <button onClick={() => handleEdit(m)} className="px-2.5 py-1 rounded text-xs bg-navy-800 hover:bg-navy-700 text-navy-200">Editar</button>
                        <button onClick={() => handleDelete(m)} className="px-2.5 py-1 rounded text-xs bg-red-900/40 hover:bg-red-800 text-red-300">Eliminar</button>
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
      {showForm && <Modal title={editItem ? 'Editar Miembro' : 'Nuevo Miembro'} onClose={handleCancel}><MemberForm initial={editItem} onSubmit={handleSubmit} onCancel={handleCancel}/></Modal>}
      {confirmDelete && <ConfirmDialog message={`¿Eliminar a "${confirmDelete.name}"?`} onConfirm={confirmDeleteItem} onCancel={() => setConfirmDelete(null)}/>}
      <Toast notification={notification} onDismiss={dismiss}/>
    </div>
  );
}