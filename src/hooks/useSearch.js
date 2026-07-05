import { useState, useMemo } from 'react';

/**
 * useSearch - Custom Hook #2
 * Filtra un array de objetos por texto en múltiples campos.
 * @param {Array} items - Lista de objetos a filtrar
 * @param {string[]} fields - Campos del objeto donde buscar
 */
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
