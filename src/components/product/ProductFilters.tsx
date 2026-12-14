import { ArrowUpDown, LayoutGrid, List, Search, X } from 'lucide-react';
import { COLLECTIONS } from '../../data/catalog';
import { useStore } from '../../contexts/StoreContext';
import type {
  AvailabilityFilter,
  CatalogFilterId,
  ProductTypeFilter,
  SortOption,
  ViewMode,
} from '../../types';

interface ProductFiltersProps {
  activeCategory: CatalogFilterId;
  onCategoryChange?: (cat: CatalogFilterId) => void;
  hideCategoryTabs?: boolean;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  availability: AvailabilityFilter;
  onAvailabilityChange: (a: AvailabilityFilter) => void;
  productType: ProductTypeFilter;
  onProductTypeChange: (pt: ProductTypeFilter) => void;
  maxPriceBHD: number | null;
  onMaxPriceChange: (price: number | null) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  resultCount: number;
  onResetAll: () => void;
}

export function ProductFilters({
  activeCategory,
  onCategoryChange,
  hideCategoryTabs = false,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  availability,
  onAvailabilityChange,
  productType,
  onProductTypeChange,
  maxPriceBHD,
  onMaxPriceChange,
  viewMode,
  onViewModeChange,
  resultCount,
  onResetAll,
}: ProductFiltersProps) {
  const { lang, wishlistIds } = useStore();

  const categoryTabs: { id: CatalogFilterId; label: string }[] = [
    { id: 'all', label: lang === 'ar' ? 'الكل' : 'All' },
    ...COLLECTIONS.map((col) => ({
      id: col.id as CatalogFilterId,
      label: lang === 'ar' ? col.ar.title : col.en.title,
    })),
    ...(wishlistIds.length > 0
      ? [
          {
            id: 'saved' as CatalogFilterId,
            label:
              lang === 'ar'
                ? `المفضلة (${wishlistIds.length})`
                : `Wishlist (${wishlistIds.length})`,
          },
        ]
      : []),
  ];

  return (
    <div className="bg-white border border-[#33201B]/12 rounded-2xl p-4 sm:p-5 space-y-4">
      {!hideCategoryTabs && onCategoryChange && (
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label={lang === 'ar' ? 'تصفية حسب القسم' : 'Filter by category'}
        >
          {categoryTabs.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(tab.id)}
                className={`min-h-9 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#7A1C2E] text-white border-[#7A1C2E]'
                    : 'bg-[#FAF6F0] text-[#33201B] border-[#33201B]/12 hover:border-[#7A1C2E]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        {/* Search */}
        <div className="md:col-span-4 relative flex items-center">
          <Search
            className="w-4 h-4 text-[#5D4C46] absolute start-3 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={
              lang === 'ar' ? 'بحث في المنتجات...' : 'Filter products by keyword or SKU...'
            }
            aria-label={lang === 'ar' ? 'بحث في المنتجات' : 'Filter products'}
            className="w-full min-h-10 ps-9 pe-8 py-1.5 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label={lang === 'ar' ? 'مسح البحث' : 'Clear search'}
              className="absolute end-2.5 text-[#5D4C46] hover:text-[#7A1C2E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Price range */}
        <div className="md:col-span-2">
          <select
            value={maxPriceBHD ?? ''}
            onChange={(e) =>
              onMaxPriceChange(e.target.value ? Number(e.target.value) : null)
            }
            aria-label={lang === 'ar' ? 'نطاق السعر' : 'Price range'}
            className="w-full min-h-10 px-3 py-1.5 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-xs sm:text-sm font-medium text-[#231613] focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
          >
            <option value="">{lang === 'ar' ? 'كل الأسعار' : 'All Prices'}</option>
            <option value="2.5">{lang === 'ar' ? 'حتى 2.500 د.ب' : 'Up to 2.500 BHD'}</option>
            <option value="5">{lang === 'ar' ? 'حتى 5.000 د.ب' : 'Up to 5.000 BHD'}</option>
            <option value="15">{lang === 'ar' ? 'حتى 15.000 د.ب' : 'Up to 15.000 BHD'}</option>
          </select>
        </div>

        {/* Availability */}
        <div className="md:col-span-2">
          <select
            value={availability}
            onChange={(e) => onAvailabilityChange(e.target.value as AvailabilityFilter)}
            aria-label={lang === 'ar' ? 'التسعير والتوفر' : 'Pricing & Availability'}
            className="w-full min-h-10 px-3 py-1.5 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-xs sm:text-sm font-medium text-[#231613] focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
          >
            <option value="all">{lang === 'ar' ? 'جميع الأصناف' : 'All Availability'}</option>
            <option value="verified-price">
              {lang === 'ar' ? 'سعر رسمي موثق' : 'Verified BHD Price'}
            </option>
            <option value="inquire">
              {lang === 'ar' ? 'يُؤكَّد عند الطلب' : 'Price on Inquiry'}
            </option>
          </select>
        </div>

        {/* Product Type */}
        <div className="md:col-span-2">
          <select
            value={productType}
            onChange={(e) => onProductTypeChange(e.target.value as ProductTypeFilter)}
            aria-label={lang === 'ar' ? 'نوع المنتج' : 'Product Type'}
            className="w-full min-h-10 px-3 py-1.5 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-xs sm:text-sm font-medium text-[#231613] focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
          >
            <option value="all">{lang === 'ar' ? 'المتجر والكافيه' : 'Store & Café'}</option>
            <option value="retail">{lang === 'ar' ? 'منتجات المتجر فقط' : 'Retail Store Only'}</option>
            <option value="cafe">{lang === 'ar' ? 'شويطر كافيه فقط' : 'Showaiter Café Only'}</option>
          </select>
        </div>

        {/* Sort */}
        <div className="md:col-span-2 flex items-center gap-1.5">
          <ArrowUpDown className="w-4 h-4 text-[#7A1C2E] shrink-0" aria-hidden="true" />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label={lang === 'ar' ? 'ترتيب العرض' : 'Sort products'}
            className="w-full min-h-10 px-2.5 py-1.5 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-xs sm:text-sm font-medium text-[#231613] focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
          >
            <option value="featured">{lang === 'ar' ? 'المختارة أولاً' : 'Featured'}</option>
            <option value="price-asc">{lang === 'ar' ? 'السعر: الأقل أولاً' : 'Price: Low to High'}</option>
            <option value="price-desc">{lang === 'ar' ? 'السعر: الأعلى أولاً' : 'Price: High to Low'}</option>
            <option value="name-asc">{lang === 'ar' ? 'الاسم (أ – ي)' : 'Name (A–Z)'}</option>
            <option value="category">{lang === 'ar' ? 'حسب التصنيف' : 'Category'}</option>
          </select>
        </div>
      </div>

      {/* Summary & View Switcher Row */}
      <div className="pt-2 border-t border-[#33201B]/8 flex flex-wrap items-center justify-between gap-3 text-xs text-[#5D4C46]">
        <div className="flex items-center gap-3">
          <span className="tabular-nums font-semibold text-[#33201B]">
            {resultCount} {lang === 'ar' ? 'منتج متطابق' : resultCount === 1 ? 'product' : 'products'}
          </span>
          {(searchQuery || availability !== 'all' || productType !== 'all' || maxPriceBHD !== null || activeCategory !== 'all') && (
            <button
              type="button"
              onClick={onResetAll}
              className="text-[#7A1C2E] font-semibold hover:underline cursor-pointer"
            >
              {lang === 'ar' ? 'إعادة ضبط الفلاتر' : 'Reset filters'}
            </button>
          )}
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-md bg-[#FAF6F0] border border-[#33201B]/10">
          <button
            type="button"
            onClick={() => onViewModeChange('grid')}
            aria-pressed={viewMode === 'grid'}
            aria-label={lang === 'ar' ? 'عرض شبكي' : 'Grid view'}
            className={`p-1.5 rounded transition-colors cursor-pointer ${
              viewMode === 'grid' ? 'bg-white text-[#7A1C2E] shadow-xs' : 'text-[#5D4C46]'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('list')}
            aria-pressed={viewMode === 'list'}
            aria-label={lang === 'ar' ? 'عرض قائمة' : 'List view'}
            className={`p-1.5 rounded transition-colors cursor-pointer ${
              viewMode === 'list' ? 'bg-white text-[#7A1C2E] shadow-xs' : 'text-[#5D4C46]'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
