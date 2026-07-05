import { useState, useEffect, useCallback } from 'react';

/**
 * useNotification - Custom Hook #5
 * Gestiona notificaciones toast con auto-dismiss.
 * @param {number} duration - Tiempo en ms antes de desaparecer (default: 3500)
 */
export function useNotification(duration = 3500) {
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => setNotification(null), duration);
    return () => clearTimeout(timer);
  }, [notification, duration]);

  const notify = useCallback((payload) => {
    // payload: { type: 'success'|'error'|'info', message: string }
    setNotification(payload);
  }, []);

  const dismiss = useCallback(() => setNotification(null), []);

  return { notification, notify, dismiss };
}
