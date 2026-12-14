import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Language } from '../../types';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  lang: Language;
  light?: boolean;
}

export function Breadcrumbs({ items, lang, light = false }: BreadcrumbsProps) {
  const Separator = lang === 'ar' ? ChevronLeft : ChevronRight;

  return (
    <nav
      aria-label={lang === 'ar' ? 'مسار التنقل' : 'Breadcrumb'}
      className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm ${
        light ? 'text-[#FAF6F0]/80' : 'text-[#5D4C46]'
      }`}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            {idx > 0 && (
              <Separator
                className={`w-3.5 h-3.5 shrink-0 ${
                  light ? 'text-[#C7A266]' : 'text-[#B38B4D]'
                }`}
                aria-hidden="true"
              />
            )}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className={`transition-colors hover:underline ${
                  light ? 'hover:text-white' : 'hover:text-[#7A1C2E]'
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current={isLast ? 'page' : undefined}
                className={`font-semibold ${
                  light ? 'text-[#FAF6F0]' : 'text-[#33201B]'
                }`}
              >
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
