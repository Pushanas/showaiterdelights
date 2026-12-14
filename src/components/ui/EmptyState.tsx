import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  actionTo?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  actionTo,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="bg-white border border-[#33201B]/12 rounded-2xl p-10 sm:p-14 text-center max-w-xl mx-auto space-y-4">
      <div className="w-14 h-14 mx-auto rounded-full bg-[#F2EAE0] text-[#7A1C2E] inline-flex items-center justify-center">
        {icon}
      </div>
      <h2 className="font-editorial text-2xl font-bold text-[#33201B] text-balance">{title}</h2>
      <p className="text-sm sm:text-base text-[#5D4C46] leading-relaxed">{description}</p>
      {actionLabel && actionTo && (
        <div className="pt-2">
          <Link
            to={actionTo}
            className="min-h-11 px-6 py-2.5 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors"
          >
            {actionLabel}
          </Link>
        </div>
      )}
      {actionLabel && onAction && !actionTo && (
        <div className="pt-2">
          <button
            type="button"
            onClick={onAction}
            className="min-h-11 px-6 py-2.5 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            {actionLabel}
          </button>
        </div>
      )}
    </div>
  );
}
