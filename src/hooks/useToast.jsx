import { useState, useCallback, createContext, useContext } from 'react';

const ToastContext = createContext();

let toastId = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success', duration = 4000) => {
    const id = ++toastId;
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDismiss={() => removeToast(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

function ToastItem({ toast, onDismiss }) {
  const colors = {
    success: { bg: 'rgba(57,255,20,0.12)', border: '#39FF14', icon: '\u2713' },
    error: { bg: 'rgba(255,92,92,0.12)', border: '#FF5C5C', icon: '\u2717' },
    info: { bg: 'rgba(0,163,255,0.12)', border: '#00A3FF', icon: '\u2139' },
    warn: { bg: 'rgba(255,178,63,0.12)', border: '#FFB23F', icon: '\u26A0' },
  };
  const c = colors[toast.type] || colors.success;

  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-xl text-sm font-medium shadow-lg animate-slide-up"
      style={{
        background: c.bg,
        borderColor: c.border,
        color: '#E8F4EF',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <span style={{ color: c.border }}>{c.icon}</span>
      <span className="flex-1">{toast.message}</span>
      <button onClick={onDismiss} className="opacity-50 hover:opacity-100 text-sm">
        \u2715
      </button>
    </div>
  );
}
