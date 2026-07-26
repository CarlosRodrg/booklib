import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers, updateUser, deleteUser } from '../../store/slices/usersSlice';
import { useNotification } from '../../hooks/useNotification';
import { useSearch } from '../../hooks/useSearch';
import { usePagination } from '../../hooks/usePagination';
import { Toast, Spinner, EmptyState, Badge, Pagination, SearchInput, SectionHeader, ConfirmDialog } from '../ui';
import { ShieldAlert, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

export default function AdminUsers() {
  const dispatch  = useDispatch();
  const allUsers  = useSelector(s => s.users.items);
  const status    = useSelector(s => s.users.status);
  const currentUser = useSelector(s => s.auth.user);
  const { notification, notify, dismiss } = useNotification();
  const [confirmDelete, setConfirmDelete] = useState(null);

  useEffect(() => { if (status === 'idle') dispatch(fetchUsers()); }, [status, dispatch]);

  const { query, setQuery, filtered } = useSearch(allUsers, ['name', 'email', 'role']);
  const { page, totalPages, paginated, nextPage, prevPage, goToPage } = usePagination(filtered, 5);

  const handleToggleRole = async (user) => {
    const newRole = user.role === 'admin' ? 'user' : 'admin';
    await dispatch(updateUser({ id: user.id, data: { ...user, role: newRole } }));
    notify({ type: 'success', message: `Rol actualizado a ${newRole}.` });
  };

  const handleToggleActive = async (user) => {
    await dispatch(updateUser({ id: user.id, data: { ...user, active: !user.active } }));
    notify({ type: 'success', message: `Usuario ${!user.active ? 'activado' : 'desactivado'}.` });
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    await dispatch(deleteUser(confirmDelete.id));
    notify({ type: 'success', message: 'Usuario eliminado.' });
    setConfirmDelete(null);
  };

  if (status === 'loading') return <Spinner text="Cargando usuarios..."/>;

  return (
    <div className="animate-fadeIn">
      <SectionHeader
        title="Panel de Usuarios"
        subtitle={`${allUsers.length} usuarios registrados — Solo visible para administradores`}
      />

      {/* Aviso */}
      <div className="flex items-center gap-3 p-4 rounded-xl bg-yellow-900/20 border border-yellow-700/30 mb-6">
        <ShieldAlert size={20} className="text-yellow-400 flex-shrink-0"/>
        <p className="text-yellow-300 text-sm">Esta sección es exclusiva del administrador. Los usuarios con rol estándar no pueden acceder ni verla en el menú.</p>
      </div>

      <div className="glass-card p-5">
        <div className="mb-4 max-w-sm">
          <SearchInput value={query} onChange={setQuery} placeholder="Buscar nombre, email, rol..."/>
        </div>

        {paginated.length === 0 ? (
          <EmptyState icon={<span className="text-4xl">👤</span>} title="Sin usuarios" subtitle="No se encontraron usuarios."/>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-900/60">
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4">Usuario</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4 hidden md:table-cell">Email</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4">Rol</th>
                  <th className="text-left text-slate-400 font-semibold pb-3 pr-4">Estado</th>
                  <th className="text-right text-slate-400 font-semibold pb-3">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map(user => (
                  <tr key={user.id} className="border-b border-navy-900/30 table-row">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-navy-700 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                          {user.name.charAt(0)}
                        </div>
                        <p className="text-white font-medium">{user.name}</p>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-slate-400 text-xs hidden md:table-cell">{user.email}</td>
                    <td className="py-3 pr-4">
                      <Badge color={user.role === 'admin' ? 'yellow' : 'blue'}>
                        {user.role === 'admin' ? 'Admin' : 'Usuario'}
                      </Badge>
                    </td>
                    <td className="py-3 pr-4">
                      <Badge color={user.active ? 'green' : 'red'}>
                        {user.active ? 'Activo' : 'Inactivo'}
                      </Badge>
                    </td>
                    <td className="py-3 text-right">
                      {user.id !== currentUser.id ? (
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => handleToggleRole(user)}
                            className="px-2.5 py-1 rounded text-xs bg-yellow-900/40 hover:bg-yellow-800 text-yellow-300 flex items-center gap-1"
                          >
                            <ShieldCheck size={12}/>
                            {user.role === 'admin' ? 'Quitar admin' : 'Hacer admin'}
                          </button>
                          <button
                            onClick={() => handleToggleActive(user)}
                            className="px-2.5 py-1 rounded text-xs bg-navy-800 hover:bg-navy-700 text-navy-200"
                          >
                            {user.active ? 'Desactivar' : 'Activar'}
                          </button>
                          <button
                            onClick={() => setConfirmDelete(user)}
                            className="px-2.5 py-1 rounded text-xs bg-red-900/40 hover:bg-red-800 text-red-300"
                          >
                            Eliminar
                          </button>
                        </div>
                      ) : (
                        <span className="text-slate-600 text-xs">Tu cuenta</span>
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

      {confirmDelete && (
        <ConfirmDialog
          message={`¿Eliminar al usuario "${confirmDelete.name}"? Esta acción no se puede deshacer.`}
          onConfirm={handleDelete}
          onCancel={() => setConfirmDelete(null)}
        />
      )}

      <Toast notification={notification} onDismiss={dismiss}/>
    </div>
  );
}