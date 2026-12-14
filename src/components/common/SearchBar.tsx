import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { ROUTES } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { getSearchSuggestions } from '../../services/catalogService';
import { formatBHD } from '../../utils/whatsapp';
import { SafeImage } from '../SafeImage';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const { lang } = useStore();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const suggestions = useMemo(() => getSearchSuggestions(query, lang, 5), [query, lang]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    onClose();
    navigate(q ? `${ROUTES.search}?q=${encodeURIComponent(q)}` : ROUTES.search);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div
        className="absolute inset-0 bg-[#231613]/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'ar' ? 'البحث في المتجر' : 'Search Store'}
        className="relative w-full max-w-2xl bg-[#FAF6F0] rounded-2xl shadow-2xl border border-[#B38B4D]/45 overflow-hidden"
      >
        <form
          onSubmit={handleSubmit}
          className="p-4 bg-white border-b border-[#33201B]/12 flex items-center gap-3"
        >
          <Search className="w-5 h-5 text-[#7A1C2E] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'ar'
                ? 'ابحث باسم المنتج، التصنيف، أو الرقم المرجعي (مثال: الحلوى الملكية، رهش، نشاب)...'
                : 'Search by product name, category, or SKU (e.g. Royal Halwa, Rahash, Nashab)...'
            }
            className="flex-1 min-w-0 bg-transparent text-sm sm:text-base text-[#231613] placeholder:text-[#5D4C46]/70 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={lang === 'ar' ? 'مسح البحث' : 'Clear search'}
              className="p-1.5 rounded-md text-[#5D4C46] hover:text-[#7A1C2E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="submit"
            className="min-h-10 px-4 py-2 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {lang === 'ar' ? 'بحث' : 'Search'}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="w-9 h-9 rounded-full border border-[#33201B]/15 bg-[#FAF6F0] hover:border-[#7A1C2E] inline-flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        <div className="p-4 sm:p-5 max-h-[65vh] overflow-y-auto space-y-5">
          {!query.trim() && (
            <div>
              <h3 className="text-xs font-bold text-[#7A1C2E] mb-2">
                {lang === 'ar' ? 'الأكثر بحثاً' : 'Popular Searches'}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {(lang === 'ar'
                  ? ['الحلوى الملكية', 'رهش', 'صندوق الهدايا', 'جوز البيكان', 'متاي', 'القهوة العربية']
                  : ['Royal Halwa', 'Rahash', 'Gift Box', 'Pecan Nuts', 'Mattai', 'Arabic Coffee']
                ).map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-2.5 py-1 rounded-md bg-[#FAF6F0] border border-[#33201B]/12 hover:border-[#7A1C2E] hover:text-[#7A1C2E] text-xs font-medium text-[#33201B] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {suggestions.collections.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-[#7A1C2E] mb-2.5">
                {lang === 'ar' ? 'الأقسام المقترحة' : 'Suggested Categories'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {suggestions.collections.map((col) => (
                  <Link
                    key={col.id}
                    to={ROUTES.category(col.slug)}
                    onClick={onClose}
                    className="px-3 py-1.5 rounded-md bg-white border border-[#33201B]/12 hover:border-[#7A1C2E] hover:text-[#7A1C2E] text-xs font-semibold text-[#33201B] transition-colors"
                  >
                    {lang === 'ar' ? col.ar.title : col.en.title}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <h3 className="text-xs font-bold text-[#7A1C2E]">
                {query.trim()
                  ? lang === 'ar'
                    ? 'نتائج سريعة'
                    : 'Matching Products'
                  : lang === 'ar'
                    ? 'مختارات المتجر'
                    : 'Featured Products'}
              </h3>
              <Link
                to={
                  query.trim()
                    ? `${ROUTES.search}?q=${encodeURIComponent(query.trim())}`
                    : ROUTES.shop
                }
                onClick={onClose}
                className="text-xs font-semibold text-[#7A1C2E] hover:underline inline-flex items-center gap-1"
              >
                <span>{lang === 'ar' ? 'عرض جميع النتائج' : 'View all results'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            {suggestions.products.length === 0 ? (
              <p className="text-sm text-[#5D4C46] py-6 text-center bg-white rounded-xl border border-[#33201B]/10">
                {lang === 'ar'
                  ? 'لا توجد منتجات مطابقة لهذه العبارة. جرّب البحث باسم الصنف أو التصنيف.'
                  : 'No products match that term. Try searching by sweet name or category.'}
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {suggestions.products.map((product) => {
                  const info = lang === 'ar' ? product.ar : product.en;
                  return (
                    <Link
                      key={product.id}
                      to={ROUTES.product(product.slug)}
                      onClick={onClose}
                      className="p-2.5 rounded-xl bg-white border border-[#33201B]/12 hover:border-[#B38B4D] flex items-center gap-3 transition-colors group"
                    >
                      <SafeImage
                        src={product.image}
                        alt={info.alt}
                        className="w-14 h-14 rounded-lg object-cover bg-[#F2EAE0] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-[#5D4C46] truncate">{info.categoryLabel}</p>
                        <p className="text-sm font-bold text-[#33201B] group-hover:text-[#7A1C2E] truncate">
                          {info.name}
                        </p>
                        <p className="text-xs font-bold text-[#7A1C2E] mt-0.5 tabular-nums">
                          {product.priceBHD !== null
                            ? formatBHD(product.priceBHD, lang)
                            : lang === 'ar'
                              ? 'السعر عند الطلب'
                              : 'Price on inquiry'}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
