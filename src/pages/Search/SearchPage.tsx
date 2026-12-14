import { useMemo, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { GeometricMotif } from '../../components/GeometricMotif';
import { ProductCard } from '../../components/product/ProductCard';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { EmptyState } from '../../components/ui/EmptyState';
import { ROUTES } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { COLLECTIONS } from '../../data/catalog';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { queryProducts } from '../../services/catalogService';

export function SearchPage() {
  const { lang } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  useDocumentMeta({
    title: query
      ? `${lang === 'ar' ? 'نتائج البحث' : 'Search'}: ${query} | Showaiter Delights`
      : lang === 'ar'
        ? 'البحث في المتجر | شويطر ديلايتس'
        : 'Search Store | Showaiter Delights',
    description:
      lang === 'ar'
        ? 'ابحث عن الحلوى البحرينية، الرهش، صناديق الهدايا، السناكس، والقهوة بالعربية والإنجليزية.'
        : 'Search Showaiter Delights products in Arabic or English by name, SKU, or category.',
    lang,
    canonicalPath: ROUTES.search,
  });

  const results = useMemo(
    () => queryProducts({ search: query, lang }),
    [query, lang],
  );

  const quickTerms =
    lang === 'ar'
      ? ['الحلوى الملكية', 'رهش', 'العيد الوطني', 'نشاب', 'بيكان', 'القهوة العربية']
      : ['Royal Halwa', 'Rahash', 'National Day', 'Nashab', 'Pecan', 'Arabic Coffee'];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="py-10 sm:py-14 bg-[#FAF6F0]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 space-y-8">
        <Breadcrumbs
          lang={lang}
          items={[
            { label: lang === 'ar' ? 'الرئيسية' : 'Home', to: ROUTES.home },
            { label: lang === 'ar' ? 'البحث' : 'Search' },
          ]}
        />

        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E]">
            <GeometricMotif />
            <span>{lang === 'ar' ? 'البحث الذكي ثنائي اللغة' : 'Bilingual Store Search'}</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#33201B]">
            {lang === 'ar' ? 'ابحث في منتجات شويطر ديلايتس' : 'Search Showaiter Delights'}
          </h1>

          <form onSubmit={handleSubmit} className="relative flex items-center">
            <Search
              className="w-5 h-5 text-[#7A1C2E] absolute start-4 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                const next = e.target.value;
                setSearchParams(next ? { q: next } : {});
              }}
              placeholder={
                lang === 'ar'
                  ? 'ابحث بالاسم العربي أو الإنجليزي أو الرقم المرجعي (SKU)...'
                  : 'Search by Arabic/English name, category, or SKU...'
              }
              className="w-full min-h-12 ps-12 pe-11 py-3 rounded-xl border border-[#33201B]/20 bg-white text-sm sm:text-base shadow-xs focus:border-[#7A1C2E] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setSearchParams({})}
                aria-label={lang === 'ar' ? 'مسح البحث' : 'Clear search'}
                className="absolute end-3.5 text-[#5D4C46] hover:text-[#7A1C2E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-semibold text-[#5D4C46]">
              {lang === 'ar' ? 'بحث مقترح:' : 'Suggestions:'}
            </span>
            {quickTerms.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setSearchParams({ q: term })}
                className="px-3 py-1 rounded-md bg-white border border-[#33201B]/12 hover:border-[#7A1C2E] hover:text-[#7A1C2E] text-xs font-medium text-[#33201B] transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {results.length === 0 ? (
          <div className="space-y-6">
            <EmptyState
              icon={<Search className="w-6 h-6" />}
              title={
                lang === 'ar'
                  ? `لم نجد نتائج مطابقة لـ "${query}"`
                  : `No products found matching "${query}"`
              }
              description={
                lang === 'ar'
                  ? 'جرّب استخدام كلمة بحث أقصر أو تصفح أحد الأقسام الرسمية أدناه.'
                  : 'Try a broader keyword or jump straight into one of our collections below.'
              }
              actionLabel={lang === 'ar' ? 'مسح البحث وعرض الكل' : 'Clear Search'}
              onAction={() => setSearchParams({})}
            />

            <div className="flex flex-wrap justify-center gap-2.5">
              {COLLECTIONS.map((col) => (
                <Link
                  key={col.id}
                  to={ROUTES.category(col.slug)}
                  className="px-4 py-2 rounded-md bg-white border border-[#33201B]/15 hover:border-[#7A1C2E] text-xs sm:text-sm font-semibold text-[#33201B]"
                >
                  {lang === 'ar' ? col.ar.title : col.en.title}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm font-semibold text-[#5D4C46] tabular-nums">
              {results.length}{' '}
              {lang === 'ar'
                ? 'منتج مطابق'
                : results.length === 1
                  ? 'matching product'
                  : 'matching products'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
