import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search, ShieldCheck } from 'lucide-react';
import { GeometricMotif } from '../../components/GeometricMotif';
import { ProductCard } from '../../components/product/ProductCard';
import { ProductFilters } from '../../components/product/ProductFilters';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { EmptyState } from '../../components/ui/EmptyState';
import { BRAND_CONFIG } from '../../config/brand';
import { ROUTES } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { PRODUCTS } from '../../data/catalog';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { queryProducts } from '../../services/catalogService';
import type {
  AvailabilityFilter,
  CatalogFilterId,
  ProductTypeFilter,
  SortOption,
  ViewMode,
} from '../../types';

const PAGE_SIZE = 9;

export function ShopPage() {
  const { lang, wishlistIds, recentlyViewedIds } = useStore();
  const [activeCategory, setActiveCategory] = useState<CatalogFilterId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [availability, setAvailability] = useState<AvailabilityFilter>('all');
  const [productType, setProductType] = useState<ProductTypeFilter>('all');
  const [maxPriceBHD, setMaxPriceBHD] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [page, setPage] = useState(1);

  useDocumentMeta({
    title:
      lang === 'ar'
        ? 'تسوق المنتجات | متجر شويطر ديلايتس الرسمي'
        : 'Shop All Sweets & Gifts | Showaiter Delights',
    description:
      lang === 'ar'
        ? 'تصفح كتالوج شويطر ديلايتس الكامل: الحلوى البحرينية، الرهش، صناديق الهدايا، السناكس، ومنتجات شويطر كافيه.'
        : 'Explore the complete Showaiter Delights store catalog: Bahraini Halwa, Rahash, luxury Gift Boxes, Savory Snacks, and Showaiter Café.',
    lang,
    canonicalPath: ROUTES.shop,
  });

  const filteredProducts = useMemo(
    () =>
      queryProducts({
        category: activeCategory,
        search: searchQuery,
        sortBy,
        availability,
        productType,
        maxPriceBHD,
        savedIds: wishlistIds,
        lang,
      }),
    [activeCategory, searchQuery, sortBy, availability, productType, maxPriceBHD, wishlistIds, lang],
  );

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const recentProducts = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
        .slice(0, 3),
    [recentlyViewedIds],
  );

  const handleResetAll = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setSortBy('featured');
    setAvailability('all');
    setProductType('all');
    setMaxPriceBHD(null);
    setPage(1);
  };

  return (
    <div className="py-10 sm:py-14 bg-[#FAF6F0]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-4">
          <Breadcrumbs
            lang={lang}
            items={[
              { label: lang === 'ar' ? 'الرئيسية' : 'Home', to: ROUTES.home },
              { label: lang === 'ar' ? 'تسوق المنتجات' : 'Shop' },
            ]}
          />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E] mb-2">
                <GeometricMotif />
                <span>{lang === 'ar' ? 'الكتالوج الرسمي' : 'Official Catalog'}</span>
              </div>
              <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#33201B] text-balance">
                {lang === 'ar'
                  ? 'متجر الحلويات البحرينية والهدايا'
                  : 'Showaiter Delights Online Store'}
              </h1>
              <p className="text-[#5D4C46] text-base leading-relaxed mt-2">
                {lang === 'ar'
                  ? 'استخدم فلاتر التصنيف، النطاق السعري، والتوافر للوصول السريع إلى الأصناف المطلوبة.'
                  : 'Filter by collection, verified BHD price range, availability, or retail vs. café assortment.'}
              </p>
            </div>
            <a
              href={BRAND_CONFIG.shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start md:self-auto min-h-10 px-4 py-2 rounded-md border border-[#33201B]/20 bg-white hover:border-[#7A1C2E] hover:text-[#7A1C2E] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <span>{lang === 'ar' ? 'المتجر الإلكتروني الرسمي' : 'Official External Shop'}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <ProductFilters
          activeCategory={activeCategory}
          onCategoryChange={(cat) => {
            setActiveCategory(cat);
            setPage(1);
          }}
          searchQuery={searchQuery}
          onSearchChange={(q) => {
            setSearchQuery(q);
            setPage(1);
          }}
          sortBy={sortBy}
          onSortChange={setSortBy}
          availability={availability}
          onAvailabilityChange={(a) => {
            setAvailability(a);
            setPage(1);
          }}
          productType={productType}
          onProductTypeChange={(pt) => {
            setProductType(pt);
            setPage(1);
          }}
          maxPriceBHD={maxPriceBHD}
          onMaxPriceChange={(price) => {
            setMaxPriceBHD(price);
            setPage(1);
          }}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          resultCount={filteredProducts.length}
          onResetAll={handleResetAll}
        />

        {paginatedProducts.length === 0 ? (
          <EmptyState
            icon={<Search className="w-6 h-6" />}
            title={lang === 'ar' ? 'لا توجد منتجات مطابقة' : 'No matching products'}
            description={
              lang === 'ar'
                ? 'جرّب تعديل الفلاتر أو إعادة ضبط البحث لعرض جميع منتجات المتجر.'
                : 'Try adjusting your price range or search filters to explore all catalog items.'
            }
            actionLabel={lang === 'ar' ? 'إعادة ضبط الفلاتر' : 'Reset All Filters'}
            onAction={handleResetAll}
          />
        ) : (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'space-y-4'
            }
          >
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} viewMode={viewMode} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label={lang === 'ar' ? 'صفحات المنتجات' : 'Catalog pagination'}
            className="flex items-center justify-center gap-2 pt-2"
          >
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              const active = safePage === pageNum;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => {
                    setPage(pageNum);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`w-10 h-10 rounded-md text-sm font-bold tabular-nums transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#7A1C2E] text-white'
                      : 'bg-white border border-[#33201B]/15 text-[#33201B] hover:border-[#7A1C2E]'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </nav>
        )}

        {/* Pricing Transparency */}
        <div className="p-4 sm:p-5 rounded-xl bg-white border border-[#B38B4D]/40 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#7A1C2E] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#5D4C46] leading-relaxed">
            {lang === 'ar'
              ? 'الشفافية في التسعير: الأسعار المعروضة مطابقة للبيانات الرسمية الموثقة بالدينار البحريني، بينما تُؤكَّد الأصناف ذات الخيارات المتعددة أو رسوم التوصيل عند مراجعة الطلب مع فريق خدمة العملاء.'
              : 'Pricing transparency: Verified official BHD prices are shown directly, while multi-variant items and delivery fees are confirmed live by our store team prior to any payment.'}
          </p>
        </div>

        {/* Recently Viewed Products */}
        {recentProducts.length > 0 && (
          <section className="pt-6 border-t border-[#33201B]/12 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-editorial text-2xl font-bold text-[#33201B]">
                {lang === 'ar' ? 'شاهدته مؤخراً' : 'Recently Viewed'}
              </h2>
              <Link
                to={ROUTES.wishlist}
                className="text-xs sm:text-sm font-semibold text-[#7A1C2E] hover:underline"
              >
                {lang === 'ar' ? 'عرض المفضلة' : 'View Wishlist'}
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {recentProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
