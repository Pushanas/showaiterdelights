import { useMemo, useState } from 'react';
import { Link, NavLink, useParams } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { GeometricMotif } from '../../components/GeometricMotif';
import { SafeImage } from '../../components/SafeImage';
import { ProductCard } from '../../components/product/ProductCard';
import { ProductFilters } from '../../components/product/ProductFilters';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { EmptyState } from '../../components/ui/EmptyState';
import { ROUTES, getCategoryIdBySlug } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { COLLECTIONS } from '../../data/catalog';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { queryProducts } from '../../services/catalogService';
import type {
  AvailabilityFilter,
  ProductTypeFilter,
  SortOption,
  ViewMode,
} from '../../types';

export function CategoryPage() {
  const { slug } = useParams();
  const { lang, wishlistIds } = useStore();
  const categoryId = getCategoryIdBySlug(slug);
  const collection = COLLECTIONS.find((c) => c.slug === slug || c.id === categoryId);

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [availability, setAvailability] = useState<AvailabilityFilter>('all');
  const [productType, setProductType] = useState<ProductTypeFilter>('all');
  const [maxPriceBHD, setMaxPriceBHD] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const copy = collection ? (lang === 'ar' ? collection.ar : collection.en) : null;

  useDocumentMeta({
    title: copy
      ? `${copy.title} | ${lang === 'ar' ? 'شويطر ديلايتس' : 'Showaiter Delights'}`
      : lang === 'ar'
        ? 'الأقسام | شويطر ديلايتس'
        : 'Categories | Showaiter Delights',
    description:
      copy?.description ??
      (lang === 'ar'
        ? 'استكشف أقسام متجر شويطر ديلايتس الرسمية.'
        : 'Explore official Showaiter Delights collections.'),
    lang,
    canonicalPath: slug ? ROUTES.category(slug) : ROUTES.shop,
    ogImage: collection?.image,
  });

  const products = useMemo(() => {
    if (!categoryId) return [];
    return queryProducts({
      category: categoryId,
      search: searchQuery,
      sortBy,
      availability,
      productType,
      maxPriceBHD,
      savedIds: wishlistIds,
      lang,
    });
  }, [categoryId, searchQuery, sortBy, availability, productType, maxPriceBHD, wishlistIds, lang]);

  const handleReset = () => {
    setSearchQuery('');
    setSortBy('featured');
    setAvailability('all');
    setProductType('all');
    setMaxPriceBHD(null);
  };

  if (!categoryId || !collection || !copy) {
    return (
      <div className="py-16 px-4 bg-[#FAF6F0]">
        <EmptyState
          icon={<ShoppingBag className="w-6 h-6" />}
          title={lang === 'ar' ? 'القسم غير موجود' : 'Category Not Found'}
          description={
            lang === 'ar'
              ? 'يمكنكم تصفح جميع أقسام الحلويات والهدايا المتاحة من صفحة المتجر.'
              : 'Browse all available Bahraini sweet and gift categories in our storefront.'
          }
          actionLabel={lang === 'ar' ? 'تصفح المتجر' : 'Return to Shop'}
          actionTo={ROUTES.shop}
        />
      </div>
    );
  }

  return (
    <div className="bg-[#FAF6F0]">
      {/* Category Editorial Banner */}
      <section className="bg-[#241612] text-[#FAF6F0] border-b border-[#B38B4D]/35">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Breadcrumbs
              lang={lang}
              light
              items={[
                { label: lang === 'ar' ? 'الرئيسية' : 'Home', to: ROUTES.home },
                { label: lang === 'ar' ? 'المتجر' : 'Shop', to: ROUTES.shop },
                { label: copy.title },
              ]}
            />
            <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#C7A266]">
              <GeometricMotif light />
              <span>{copy.subtitle}</span>
            </div>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-balance">
              {copy.title}
            </h1>
            <p className="text-[#FAF6F0]/85 text-base sm:text-lg max-w-2xl leading-relaxed">
              {copy.description}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#B38B4D]/45 shadow-xl bg-[#33201B]">
              <SafeImage
                src={collection.image}
                alt={copy.alt}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sibling Category Links */}
      <div className="bg-white border-b border-[#33201B]/12">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 overflow-x-auto">
          <Link
            to={ROUTES.shop}
            className="px-3.5 py-1.5 rounded-md text-xs font-semibold border border-[#33201B]/15 text-[#5D4C46] hover:border-[#7A1C2E] hover:text-[#7A1C2E] whitespace-nowrap shrink-0"
          >
            {lang === 'ar' ? 'جميع المنتجات' : 'All Shop'}
          </Link>
          {COLLECTIONS.map((col) => (
            <NavLink
              key={col.id}
              to={ROUTES.category(col.slug)}
              className={({ isActive }) =>
                `px-3.5 py-1.5 rounded-md text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#7A1C2E] text-white border-[#7A1C2E]'
                    : 'bg-[#FAF6F0] text-[#33201B] border-[#33201B]/12 hover:border-[#7A1C2E]'
                }`
              }
            >
              {lang === 'ar' ? col.ar.title : col.en.title}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Category Products & Filters */}
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
        <ProductFilters
          activeCategory={categoryId}
          hideCategoryTabs
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          availability={availability}
          onAvailabilityChange={setAvailability}
          productType={productType}
          onProductTypeChange={setProductType}
          maxPriceBHD={maxPriceBHD}
          onMaxPriceChange={setMaxPriceBHD}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          resultCount={products.length}
          onResetAll={handleReset}
        />

        {products.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="w-6 h-6" />}
            title={lang === 'ar' ? 'لا توجد نتائج في هذا القسم' : 'No matching items in this category'}
            description={
              lang === 'ar'
                ? 'يمكنك إعادة ضبط فلاتر البحث أو عرض كل منتجات المتجر.'
                : 'Reset filters to view all items in this category or explore the full catalog.'
            }
            actionLabel={lang === 'ar' ? 'إعادة ضبط الفلاتر' : 'Reset Filters'}
            onAction={handleReset}
          />
        ) : (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'space-y-4'
            }
          >
            {products.map((product) => (
              <ProductCard key={product.id} product={product} viewMode={viewMode} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
