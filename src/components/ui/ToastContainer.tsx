import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';

export function ToastContainer() {
  const { toasts, dismissToast, cartDrawerOpen } = useStore();

  if (toasts.length === 0 || cartDrawerOpen) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 start-5 z-50 flex flex-col gap-2 max-w-[min(92vw,380px)]"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'error'
            ? AlertCircle
            : toast.type === 'info'
              ? Info
              : CheckCircle2;

        return (
          <div
            key={toast.id}
            role="status"
            className="bg-[#231613] text-[#FAF6F0] px-4 py-3 rounded-lg shadow-xl border border-[#B38B4D]/45 flex items-center gap-3"
          >
            <Icon className="w-4 h-4 text-[#B38B4D] shrink-0" aria-hidden="true" />
            <span className="text-xs font-medium leading-snug flex-1 line-clamp-2">
              {toast.message}
            </span>
            {toast.actionLabel && toast.actionHref && (
              <Link
                to={toast.actionHref}
                onClick={() => dismissToast(toast.id)}
                className="px-2.5 py-1 rounded bg-[#7A1C2E] hover:bg-[#58111F] text-white text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors"
              >
                {toast.actionLabel}
              </Link>
            )}
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss"
              className="text-[#FAF6F0]/70 hover:text-white p-1 cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
