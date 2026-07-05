import React from 'react';

// ── Modal ──────────────────────────────────────────────────
export function Modal({ title, children, onClose, size = 'md' }) {
  const sizes = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative w-full ${sizes[size]} glass-card p-6 animate-fadeIn shadow-2xl`}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-bold text-white">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors text-xl font-bold leading-none">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ── ConfirmDialog ──────────────────────────────────────────
export function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <Modal title="⚠️ Confirmar eliminación" onClose={onCancel} size="sm">
      <p className="text-slate-300 mb-6">{message}</p>
      <div className="flex gap-3 justify-end">
        <button onClick={onCancel} className="btn-ghost">Cancelar</button>
        <button onClick={onConfirm} className="btn-danger">Sí, eliminar</button>
      </div>
    </Modal>
  );
}

// ── Toast Notification ─────────────────────────────────────
export function Toast({ notification, onDismiss }) {
  if (!notification) return null;
  const styles = {
    success: 'bg-emerald-600/90 border-emerald-400',
    error: 'bg-red-600/90 border-red-400',
    info: 'bg-navy-600/90 border-navy-400',
  };
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl border backdrop-blur-sm shadow-xl animate-fadeIn ${styles[notification.type] || styles.info}`}>
      <span className="text-white font-bold text-lg">{icons[notification.type] || icons.info}</span>
      <span className="text-white font-medium text-sm">{notification.message}</span>
      <button onClick={onDismiss} className="ml-3 text-white/70 hover:text-white text-sm">✕</button>
    </div>
  );
}

// ── Loading Spinner ────────────────────────────────────────
export function Spinner({ text = 'Cargando...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      <div className="w-10 h-10 border-4 border-navy-700 border-t-navy-400 rounded-full animate-spin" />
      <span className="text-slate-400 text-sm">{text}</span>
    </div>
  );
}

// ── Empty State ────────────────────────────────────────────
export function EmptyState({ icon, title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
      <div className="text-5xl mb-2">{icon}</div>
      <h3 className="text-white font-semibold text-lg">{title}</h3>
      <p className="text-slate-400 text-sm max-w-xs">{subtitle}</p>
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}

// ── Badge ──────────────────────────────────────────────────
export function Badge({ children, color = 'blue' }) {
  const colors = {
    blue: 'bg-navy-700 text-navy-200',
    green: 'bg-emerald-900/60 text-emerald-300',
    red: 'bg-red-900/60 text-red-300',
    yellow: 'bg-yellow-900/60 text-yellow-300',
    gray: 'bg-slate-700 text-slate-300',
    purple: 'bg-purple-900/60 text-purple-300',
  };
  return <span className={`badge ${colors[color] || colors.blue}`}>{children}</span>;
}

// ── Pagination ─────────────────────────────────────────────
export function Pagination({ page, totalPages, onPrev, onNext, onGoTo }) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-between mt-4 pt-4 border-t border-navy-900/50">
      <span className="text-slate-400 text-sm">Página {page} de {totalPages}</span>
      <div className="flex gap-2">
        <button onClick={onPrev} disabled={page === 1} className="btn-ghost text-sm px-3 py-1.5 disabled:opacity-40 disabled:cursor-not-allowed">← Anterior</button>
        {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
          <button key={p} onClick={() => onGoTo(p)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${p === page ? 'bg-navy-600 text-white' : 'text-slate-400 hover:text-white hover:bg-navy-900'}`}>
            {p}
          </button>
        ))}
        <button onClick={onNext} disabled={page === totalPages} className="btn-ghost text-sm px-3 py-1.5 disabled:opacity-40 disabled:cursor-not-allowed">Siguiente →</button>
      </div>
    </div>
  );
}

// ── Search Input ───────────────────────────────────────────
export function SearchInput({ value, onChange, placeholder = 'Buscar...' }) {
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">🔍</span>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-field pl-9"
      />
    </div>
  );
}

// ── Section Header ─────────────────────────────────────────
export function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        {subtitle && <p className="text-slate-400 text-sm mt-1">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
