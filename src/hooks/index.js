// =============================================
// CUSTOM HOOK 1: useCrud
// Maneja operaciones CRUD genéricas con estado local
// =============================================
import { useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';

export function useCrud(addAction, updateAction, deleteAction, notifyFn) {
  const dispatch = useDispatch();
  const [editItem, setEditItem] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const handleAdd = useCallback(() => {
    setEditItem(null);
    setShowForm(true);
  }, []);

  const handleEdit = useCallback((item) => {
    setEditItem(item);
    setShowForm(true);
  }, []);

  const handleDelete = useCallback((item) => {
    setConfirmDelete(item);
  }, []);

  const confirmDeleteItem = useCallback(async () => {
    if (!confirmDelete) return;
    await dispatch(deleteAction(confirmDelete.id));
    notifyFn && notifyFn({ type: 'success', message: 'Registro eliminado exitosamente.' });
    setConfirmDelete(null);
  }, [confirmDelete, dispatch, deleteAction, notifyFn]);

  const handleSubmit = useCallback(async (data) => {
    if (editItem) {
      await dispatch(updateAction({ id: editItem.id, data }));
      notifyFn && notifyFn({ type: 'success', message: 'Registro actualizado exitosamente.' });
    } else {
      await dispatch(addAction(data));
      notifyFn && notifyFn({ type: 'success', message: 'Registro creado exitosamente.' });
    }
    setShowForm(false);
    setEditItem(null);
  }, [editItem, dispatch, addAction, updateAction, notifyFn]);

  const handleCancel = useCallback(() => {
    setShowForm(false);
    setEditItem(null);
  }, []);

  return {
    editItem, showForm, confirmDelete,
    handleAdd, handleEdit, handleDelete,
    confirmDeleteItem, handleSubmit, handleCancel,
    setConfirmDelete,
  };
}

// =============================================
// CUSTOM HOOK 2: useSearch
// Filtra arrays por texto en múltiples campos
// =============================================
import { useState, useMemo } from 'react';

export function useSearch(items = [], fields = []) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter(item =>
      fields.some(f => String(item[f] ?? '').toLowerCase().includes(q))
    );
  }, [items, query, fields]);

  return { query, setQuery, filtered };
}

// =============================================
// CUSTOM HOOK 3: useLocalStorage
// Sincroniza estado con localStorage de forma reactiva
// =============================================
import { useState as useStateLS, useEffect as useEffectLS } from 'react';

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useStateLS(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffectLS(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {}
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

// =============================================
// CUSTOM HOOK 4: usePagination
// Maneja paginación de listas
// =============================================
import { useState as useStateP, useMemo as useMemoP } from 'react';

export function usePagination(items = [], pageSize = 5) {
  const [page, setPage] = useStateP(1);

  const totalPages = useMemoP(() => Math.max(1, Math.ceil(items.length / pageSize)), [items.length, pageSize]);

  const paginated = useMemoP(() => {
    const start = (page - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, page, pageSize]);

  const goToPage = useCallback((p) => setPage(Math.min(Math.max(1, p), totalPages));, [totalPages]);
  const nextPage = useCallback(() => setPage(p => Math.min(p + 1, totalPages)), [totalPages]);
  const prevPage = useCallback(() => setPage(p => Math.max(p - 1, 1)), []);
  const reset = useCallback(() => setPage(1), []);

  return { page, totalPages, paginated, goToPage, nextPage, prevPage, reset };
}

// =============================================
// CUSTOM HOOK 5: useNotification
// Gestiona notificaciones toast con auto-dismiss
// =============================================
import { useState as useStateN, useEffect as useEffectN, useCallback as useCallbackN } from 'react';

export function useNotification(duration = 3000) {
  const [notification, setNotification] = useStateN(null);

  useEffectN(() => {
    if (!notification) return;
    const timer = setTimeout(() => setNotification(null), duration);
    return () => clearTimeout(timer);
  }, [notification, duration]);

  const notify = useCallbackN((msg) => {
    setNotification(msg);
  }, []);

  const dismiss = useCallbackN(() => setNotification(null), []);

  return { notification, notify, dismiss };
}
