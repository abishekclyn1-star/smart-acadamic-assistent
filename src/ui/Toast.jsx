import React, { createContext, useCallback, useContext, useMemo, useState } from 'react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const remove = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), [])
  const push = useCallback((payload) => {
    const id = Math.random().toString(36).slice(2)
    const toast = { id, ttl: 4200, ...payload }
    setToasts((t) => [...t, toast])
    setTimeout(() => remove(id), toast.ttl)
  }, [remove])
  const api = useMemo(() => ({
    success: (msg) => push({ type: 'success', msg }),
    error: (msg) => push({ type: 'error', msg }),
    info: (msg) => push({ type: 'info', msg }),
  }), [push])

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="toasts">
        {toasts.map(t => (
          <div key={t.id} className={`toast ${t.type || 'info'}`}>{t.msg}</div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

