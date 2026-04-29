import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export const showToast = (message, type = 'info') => {
  window.dispatchEvent(new CustomEvent('abhineta:toast', { detail: { message, type } }));
};

const toneClasses = {
  success: 'border-emerald-500/60 bg-emerald-500/10',
  error: 'border-red-500/60 bg-red-500/10',
  info: 'border-gold/60 bg-gold/10'
};

export default function Toast() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handler = (event) => {
      const id = Date.now() + Math.random();
      const toast = { id, ...event.detail };
      setToasts((current) => [...current, toast]);

      window.setTimeout(() => {
        setToasts((current) => current.filter((item) => item.id !== id));
      }, 3000);
    };

    window.addEventListener('abhineta:toast', handler);
    return () => window.removeEventListener('abhineta:toast', handler);
  }, []);

  return (
    <div className="fixed right-4 top-4 z-[100] space-y-3">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 80 }}
            className={`w-80 rounded-2xl border px-4 py-3 text-sm text-white shadow-card ${toneClasses[toast.type] || toneClasses.info}`}
          >
            {toast.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
