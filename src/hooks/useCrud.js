import { useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';

/**
 * useCrud - Custom Hook #1
 * Encapsula lógica de operaciones CRUD: abrir formulario,
 * confirmar eliminación, y despachar acciones de Redux.
 */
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
