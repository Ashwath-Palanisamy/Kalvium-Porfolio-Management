import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import ToastContext from "./ToastContext.js";
import "./toast.css";

const TOAST_DURATION = 5000;

const TOAST_ICONS = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertCircle,
  info: Info,
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);
  const timers = useRef(new Map());

  const dismissToast = useCallback((id) => {
    const timer = timers.current.get(id);
    if (timer) window.clearTimeout(timer);
    timers.current.delete(id);
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback((message, type = "info") => {
    const text = String(message ?? "").trim();
    if (!text) return;

    const id = ++nextId.current;
    setToasts((current) => [...current, { id, message: text, type }]);
    timers.current.set(
      id,
      window.setTimeout(() => dismissToast(id), TOAST_DURATION)
    );
    return id;
  }, [dismissToast]);

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
      timers.current.clear();
    },
    []
  );

  const value = useMemo(
    () => ({ showToast, dismissToast }),
    [showToast, dismissToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="app-toast-viewport" aria-live="polite" aria-relevant="additions">
        {toasts.map((toast) => {
          const Icon = TOAST_ICONS[toast.type] || Info;
          const isUrgent = toast.type === "error" || toast.type === "warning";
          return (
            <div
              key={toast.id}
              className={`app-toast app-toast-${toast.type}`}
              role={isUrgent ? "alert" : "status"}
            >
              <Icon className="app-toast-icon" size={19} aria-hidden="true" />
              <span className="app-toast-message">{toast.message}</span>
              <button
                type="button"
                className="app-toast-dismiss"
                aria-label="Dismiss notification"
                onClick={() => dismissToast(toast.id)}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}
