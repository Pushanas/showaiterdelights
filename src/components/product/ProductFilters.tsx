import { useState } from 'react';
import {
  ArrowUpDown,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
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
  const activeAdvancedCount =
    (maxPriceBHD !== null ? 1 : 0) +
    (availability !== 'all' ? 1 : 0) +
    (productType !== 'all' ? 1 : 0);

  const [showAdvanced, setShowAdvanced] = useState(activeAdvancedCount > 0);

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

  const hasAnyFilter =
    Boolean(searchQuery) || activeAdvancedCount > 0 || activeCategory !== 'all';

  return (
    <div className="bg-white border border-[#33201B]/10 rounded-2xl p-4 sm:p-5 space-y-4">
      {/* Clean Horizontal Category Tabs */}
      {!hideCategoryTabs && onCategoryChange && (
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-[#33201B]/8"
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
                className={`min-h-9 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#7A1C2E] text-white'
                    : 'text-[#5D4C46] hover:bg-[#FAF6F0] hover:text-[#33201B]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Streamlined Primary Row: Search + Sort + Filter Drawer Toggle + View Switch */}
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        <div className="flex-1 relative flex items-center">
          <Search
            className="w-4 h-4 text-[#5D4C46] absolute start-3.5 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={
              lang === 'ar'
                ? 'ابحث باسم المنتج أو الكود...'
                : 'Search sweets, boxes, or SKU...'
            }
            aria-label={lang === 'ar' ? 'بحث في المنتجات' : 'Filter products'}
            className="w-full min-h-10 ps-10 pe-9 py-1.5 rounded-lg border border-[#33201B]/12 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label={lang === 'ar' ? 'مسح البحث' : 'Clear search'}
              className="absolute end-3 text-[#5D4C46] hover:text-[#7A1C2E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="relative flex items-center">
            <ArrowUpDown
              className="w-3.5 h-3.5 text-[#7A1C2E] absolute start-3 pointer-events-none"
              aria-hidden="true"
            />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label={lang === 'ar' ? 'ترتيب العرض' : 'Sort products'}
              className="min-h-10 ps-8 pe-7 py-1.5 rounded-lg border border-[#33201B]/12 bg-[#FAF6F0] text-xs sm:text-sm font-medium text-[#231613] focus:bg-white focus:border-[#7A1C2E] focus:outline-none cursor-pointer"
            >
              <option value="featured">{lang === 'ar' ? 'المختارة أولاً' : 'Featured'}</option>
              <option value="price-asc">{lang === 'ar' ? 'السعر: الأقل أولاً' : 'Price: Low to High'}</option>
              <option value="price-desc">{lang === 'ar' ? 'السعر: الأعلى أولاً' : 'Price: High to Low'}</option>
              <option value="name-asc">{lang === 'ar' ? 'الاسم (أ – ي)' : 'Name (A–Z)'}</option>
              <option value="category">{lang === 'ar' ? 'حسب التصنيف' : 'Category'}</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className={`min-h-10 px-3.5 py-1.5 rounded-lg border text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
              showAdvanced || activeAdvancedCount > 0
                ? 'border-[#7A1C2E] bg-[#F5E6E9]/45 text-[#7A1C2E]'
                : 'border-[#33201B]/12 bg-[#FAF6F0] text-[#33201B] hover:border-[#7A1C2E]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'تصفية' : 'Filters'}</span>
            {activeAdvancedCount > 0 && (
              <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#7A1C2E] text-white text-[10px] font-bold inline-flex items-center justify-center tabular-nums">
                {activeAdvancedCount}
              </span>
            )}
          </button>

          <div className="inline-flex items-center gap-0.5 p-1 rounded-lg bg-[#FAF6F0] border border-[#33201B]/10">
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-pressed={viewMode === 'grid'}
              aria-label={lang === 'ar' ? 'عرض شبكي' : 'Grid view'}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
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
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                viewMode === 'list' ? 'bg-white text-[#7A1C2E] shadow-xs' : 'text-[#5D4C46]'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Secondary Filters (Hidden by default for visual calm) */}
      {showAdvanced && (
        <div className="pt-3 border-t border-[#33201B]/8 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <select
            value={maxPriceBHD ?? ''}
            onChange={(e) =>
              onMaxPriceChange(e.target.value ? Number(e.target.value) : null)
            }
            aria-label={lang === 'ar' ? 'نطاق السعر' : 'Price range'}
            className="w-full min-h-10 px-3 py-1.5 rounded-lg border border-[#33201B]/12 bg-[#FAF6F0] text-xs sm:text-sm font-medium text-[#231613] focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
          >
            <option value="">{lang === 'ar' ? 'كل الأسعار' : 'All Prices'}</option>
            <option value="2.5">{lang === 'ar' ? 'حتى 2.500 د.ب' : 'Up to 2.500 BHD'}</option>
            <option value="5">{lang === 'ar' ? 'حتى 5.000 د.ب' : 'Up to 5.000 BHD'}</option>
            <option value="15">{lang === 'ar' ? 'حتى 15.000 د.ب' : 'Up to 15.000 BHD'}</option>
          </select>

          <select
            value={availability}
            onChange={(e) => onAvailabilityChange(e.target.value as AvailabilityFilter)}
            aria-label={lang === 'ar' ? 'التسعير والتوفر' : 'Pricing & Availability'}
            className="w-full min-h-10 px-3 py-1.5 rounded-lg border border-[#33201B]/12 bg-[#FAF6F0] text-xs sm:text-sm font-medium text-[#231613] focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
          >
            <option value="all">{lang === 'ar' ? 'جميع الأصناف' : 'All Availability'}</option>
            <option value="verified-price">
              {lang === 'ar' ? 'سعر رسمي موثق' : 'Verified BHD Price'}
            </option>
            <option value="inquire">
              {lang === 'ar' ? 'يُؤكَّد عند الطلب' : 'Price on Inquiry'}
            </option>
          </select>

          <select
            value={productType}
            onChange={(e) => onProductTypeChange(e.target.value as ProductTypeFilter)}
            aria-label={lang === 'ar' ? 'نوع المنتج' : 'Product Type'}
            className="w-full min-h-10 px-3 py-1.5 rounded-lg border border-[#33201B]/12 bg-[#FAF6F0] text-xs sm:text-sm font-medium text-[#231613] focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
          >
            <option value="all">{lang === 'ar' ? 'المتجر والكافيه' : 'Store & Café'}</option>
            <option value="retail">{lang === 'ar' ? 'منتجات المتجر فقط' : 'Retail Store Only'}</option>
            <option value="cafe">{lang === 'ar' ? 'شويطر كافيه فقط' : 'Showaiter Café Only'}</option>
          </select>
        </div>
      )}

      {/* Quiet Count & Reset Line */}
      <div className="flex items-center justify-between gap-3 text-xs text-[#5D4C46]">
        <span className="tabular-nums font-medium">
          {resultCount}{' '}
          {lang === 'ar' ? 'منتج معروض' : resultCount === 1 ? 'product' : 'products'}
        </span>
        {hasAnyFilter && (
          <button
            type="button"
            onClick={onResetAll}
            className="text-[#7A1C2E] font-semibold hover:underline cursor-pointer"
          >
            {lang === 'ar' ? 'إعادة ضبط الكل' : 'Reset filters'}
          </button>
        )}
      </div>
    </div>
  );
}
