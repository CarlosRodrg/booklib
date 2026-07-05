import { useState, useEffect } from 'react';

/**
 * useLocalStorage - Custom Hook #3
 * Sincroniza un valor de estado con localStorage.
 * Persiste preferencias del usuario entre sesiones.
 * @param {string} key - Clave en localStorage
 * @param {*} initialValue - Valor inicial si no existe en storage
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error('Error guardando en localStorage:', error);
    }
  }, [key, storedValue]);

  const removeValue = () => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch {}
  };

  return [storedValue, setStoredValue, removeValue];
}
