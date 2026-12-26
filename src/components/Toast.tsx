import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';

export interface ToastState {
  id: number;
  type: 'success' | 'info' | 'error';
  title: string;
  message: string;
}

interface ToastProps {
  toast: ToastState | null;
  onDismiss: () => void;
}

const styles = {
  success: {
    border: 'border-emerald-400/35',
    bg: 'bg-[#061312]/90',
    iconWrap: 'bg-emerald-500/15 text-emerald-300',
    Icon: CheckCircle2,
  },
  info: {
    border: 'border-cyan-400/35',
    bg: 'bg-[#07111e]/90',
    iconWrap: 'bg-cyan-500/15 text-cyan-300',
    Icon: Info,
  },
  error: {
    border: 'border-rose-400/35',
    bg: 'bg-[#1a0b12]/90',
    iconWrap: 'bg-rose-500/15 text-rose-300',
    Icon: AlertCircle,
  },
};

export function Toast({ toast, onDismiss }: ToastProps) {
  return (
    <div
      className="pointer-events-none fixed right-4 bottom-4 z-[60] w-[calc(100vw-2rem)] max-w-sm sm:right-6 sm:bottom-6"
      role="status"
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-auto flex items-start gap-3 rounded-2xl border p-4 shadow-[0_18px_48px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl ${styles[toast.type].border} ${styles[toast.type].bg}`}
          >
            <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${styles[toast.type].iconWrap}`}>
              {(() => {
                const Icon = styles[toast.type].Icon;
                return <Icon className="h-4 w-4" />;
              })()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white">{toast.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
