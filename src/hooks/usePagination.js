import { useState, useEffect, useMemo, useCallback } from 'react';

/**
 * usePagination - Custom Hook #4
 * Gestiona la paginación de listas de datos.
 * @param {Array} items - Lista completa de items
 * @param {number} pageSize - Cantidad de items por página
 */
export function usePagination(items = [], pageSize = 5) {
  const [page, setPage] = useState(1);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(items.length / pageSize)),
    [items.length, pageSize]
  );

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, page, pageSize]);

  const goToPage = useCallback(
    (p) => setPage(Math.min(Math.max(1, p), totalPages)),
    [totalPages]
  );

  const nextPage = useCallback(
    () => setPage((p) => Math.min(p + 1, totalPages)),
    [totalPages]
  );

  const prevPage = useCallback(() => setPage((p) => Math.max(p - 1, 1)), []);

  const reset = useCallback(() => setPage(1), []);

  // Reset a la primera página cuando cambia la longitud de la lista (ej: al filtrar)
  useEffect(() => { setPage(1); }, [items.length]);

  return { page, totalPages, paginated, goToPage, nextPage, prevPage, reset };
}
