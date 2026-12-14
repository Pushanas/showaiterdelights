import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Eye, Heart, Minus, Plus, ShoppingBag } from 'lucide-react';
import { ROUTES } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { getProductEffectivePrice } from '../../services/catalogService';
import type { Product, ViewMode } from '../../types';
import { formatBHD } from '../../utils/whatsapp';
import { SafeImage } from '../SafeImage';

interface ProductCardProps {
  product: Product;
  viewMode?: ViewMode;
}

export function ProductCard({ product, viewMode = 'grid' }: ProductCardProps) {
  const {
    lang,
    cart,
    wishlistIds,
    addToCart,
    updateCartQty,
    toggleWishlist,
    openQuickView,
  } = useStore();
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    product.variants?.[0]?.id,
  );
  const [justAdded, setJustAdded] = useState(false);
  const info = lang === 'ar' ? product.ar : product.en;

  const activeVariant = product.variants?.find((v) => v.id === selectedVariantId);
  const unitPrice = getProductEffectivePrice(product, selectedVariantId);
  const displaySku = activeVariant?.skuSuffix
    ? `${product.sku}-${activeVariant.skuSuffix}`
    : product.sku;

  const cartEntry = cart.find(
    (entry) => entry.id === product.id && entry.variantId === selectedVariantId,
  );
  const qtyInCart = cartEntry?.qty ?? 0;
  const isSaved = wishlistIds.includes(product.id);
  const secondaryImage =
    product.gallery.length > 1 && product.gallery[1] !== product.image
      ? product.gallery[1]
      : null;

  const productUrl = ROUTES.product(product.slug);

  const handleQuickAdd = () => {
    addToCart(product.id, 1, selectedVariantId);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  if (viewMode === 'list') {
    return (
      <article className="luxury-card group bg-white border border-[#33201B]/12 hover:border-[#B38B4D] rounded-xl overflow-hidden flex flex-col sm:flex-row">
        <div className="relative sm:w-64 aspect-[4/3] sm:aspect-auto bg-[#F2EAE0] overflow-hidden shrink-0">
          <Link to={productUrl} className="block w-full h-full">
            <SafeImage
              src={product.image}
              alt={info.alt}
              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
          </Link>
          <div className="absolute top-3 end-3 flex flex-col gap-1.5 z-10">
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-pressed={isSaved}
              aria-label={
                isSaved
                  ? lang === 'ar'
                    ? 'إزالة من المفضلة'
                    : 'Remove from wishlist'
                  : lang === 'ar'
                    ? 'حفظ في المفضلة'
                    : 'Save to wishlist'
              }
              className={`w-9 h-9 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#7A1C2E] text-white shadow-md'
                  : 'bg-white/90 text-[#33201B] hover:text-[#7A1C2E] border border-[#33201B]/12'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => openQuickView(product.id)}
              aria-label={lang === 'ar' ? 'معاينة سريعة' : 'Quick view'}
              className="w-9 h-9 rounded-full bg-white/90 text-[#33201B] hover:text-[#7A1C2E] border border-[#33201B]/12 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5D4C46]">
              <span className="font-semibold text-[#7A1C2E]">{info.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">#{displaySku}</span>
            </div>

            <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#33201B] leading-snug">
              <Link to={productUrl} className="hover:text-[#7A1C2E] transition-colors">
                {info.name}
              </Link>
            </h3>

            <p className="text-xs sm:text-sm text-[#5D4C46] font-medium">{info.packSpec}</p>
            <p className="text-sm text-[#5D4C46] leading-relaxed line-clamp-2">
              {info.description}
            </p>

            {product.variants && product.variants.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariantId;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      aria-pressed={active}
                      className={`px-2.5 py-1 rounded text-[11px] font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#7A1C2E] text-white border-[#7A1C2E]'
                          : 'bg-[#FAF6F0] text-[#33201B] border-[#33201B]/15 hover:border-[#7A1C2E]'
                      }`}
                    >
                      {lang === 'ar' ? variant.ar.label : variant.en.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#33201B]/10 flex flex-wrap items-center justify-between gap-3">
            <div>
              {unitPrice !== null ? (
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-[#7A1C2E] tabular-nums">
                    {formatBHD(unitPrice, lang)}
                  </span>
                  <span className="text-xs text-[#5D4C46]">
                    {lang === 'ar' ? 'سعر رسمي موثق' : 'Verified price'}
                  </span>
                </div>
              ) : (
                <span className="text-sm font-semibold text-[#5D4C46]">
                  {lang === 'ar' ? 'السعر يُؤكَّد عند الطلب' : 'Price confirmed on inquiry'}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <Link
                to={productUrl}
                className="min-h-10 px-4 py-2 rounded-md border border-[#33201B]/20 text-[#231613] hover:border-[#7A1C2E] hover:text-[#7A1C2E] text-xs sm:text-sm font-semibold inline-flex items-center justify-center transition-colors whitespace-nowrap"
              >
                {lang === 'ar' ? 'عرض التفاصيل' : 'Details'}
              </Link>

              {qtyInCart === 0 ? (
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="min-h-10 px-4 py-2 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'أُضيف' : 'Added'}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'أضف إلى السلة' : 'Add to Cart'}</span>
                    </>
                  )}
                </button>
              ) : (
                <div className="min-h-10 inline-flex items-center gap-2 border border-[#7A1C2E] rounded-md px-2 py-1 bg-[#FAF6F0]">
                  <button
                    type="button"
                    onClick={() => updateCartQty(product.id, -1, selectedVariantId)}
                    aria-label={lang === 'ar' ? 'إنقاص الكمية' : 'Decrease quantity'}
                    className="w-7 h-7 rounded bg-white text-[#7A1C2E] hover:bg-[#7A1C2E] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="min-w-5 text-center text-sm font-bold text-[#33201B] tabular-nums">
                    {qtyInCart}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateCartQty(product.id, 1, selectedVariantId)}
                    aria-label={lang === 'ar' ? 'زيادة الكمية' : 'Increase quantity'}
                    className="w-7 h-7 rounded bg-white text-[#7A1C2E] hover:bg-[#7A1C2E] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="luxury-card group bg-white border border-[#33201B]/10 hover:border-[#B38B4D]/80 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(35,22,19,0.08)]">
      <div className="relative aspect-[4/3] bg-[#F2EAE0] overflow-hidden">
        <Link to={productUrl} className="block w-full h-full">
          <SafeImage
            src={product.image}
            alt={info.alt}
            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
          {secondaryImage && (
            <img
              src={secondaryImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
            />
          )}
        </Link>

        {/* Quiet top-end action pair: Wishlist + Quick View */}
        <div className="absolute top-3 end-3 flex flex-col gap-1.5 z-10">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-pressed={isSaved}
            aria-label={
              isSaved
                ? lang === 'ar'
                  ? 'إزالة من المفضلة'
                  : 'Remove from wishlist'
                : lang === 'ar'
                  ? 'حفظ في المفضلة'
                  : 'Save to wishlist'
            }
            className={`w-9 h-9 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${
              isSaved
                ? 'bg-[#7A1C2E] text-white shadow-sm'
                : 'bg-white/92 text-[#33201B] hover:text-[#7A1C2E] shadow-xs'
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => openQuickView(product.id)}
            aria-label={lang === 'ar' ? `معاينة سريعة: ${info.name}` : `Quick view ${info.name}`}
            className="w-9 h-9 rounded-full bg-white/92 text-[#33201B] hover:text-[#7A1C2E] shadow-xs inline-flex items-center justify-center transition-all duration-200 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 cursor-pointer"
          >
            <Eye className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#5D4C46] mb-1.5">
          <span className="font-semibold text-[#7A1C2E] truncate">{info.categoryLabel}</span>
          <span className="tabular-nums opacity-75 shrink-0">#{displaySku}</span>
        </div>

        <h3 className="font-editorial text-xl font-bold text-[#33201B] leading-snug mb-1">
          <Link to={productUrl} className="hover:text-[#7A1C2E] transition-colors">
            {info.name}
          </Link>
        </h3>

        <p className="text-xs text-[#5D4C46] leading-relaxed flex-1 mb-3 line-clamp-2">
          {info.description}
        </p>

        {/* Direct Interactive Variant Selector on Card */}
        {product.variants && product.variants.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3.5">
            {product.variants.map((variant) => {
              const active = variant.id === selectedVariantId;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  aria-pressed={active}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#7A1C2E] text-white border-[#7A1C2E]'
                      : 'bg-[#FAF6F0] text-[#33201B] border-[#33201B]/10 hover:border-[#7A1C2E]'
                  }`}
                >
                  {lang === 'ar' ? variant.ar.label : variant.en.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="pt-3.5 border-t border-[#33201B]/8 flex items-center justify-between gap-2 mt-auto">
          <div>
            {unitPrice !== null ? (
              <span className="text-base font-bold text-[#7A1C2E] tabular-nums">
                {formatBHD(unitPrice, lang)}
              </span>
            ) : (
              <span className="text-xs font-semibold text-[#5D4C46]">
                {lang === 'ar' ? 'السعر عند التأكيد' : 'Price on inquiry'}
              </span>
            )}
          </div>

          {qtyInCart === 0 ? (
            <button
              type="button"
              onClick={handleQuickAdd}
              className="min-h-10 px-4 py-2 rounded-lg bg-[#7A1C2E] hover:bg-[#58111F] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'أُضيف' : 'Added'}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'أضف للسلة' : 'Add to Cart'}</span>
                </>
              )}
            </button>
          ) : (
            <div className="min-h-10 inline-flex items-center gap-2 border border-[#7A1C2E]/80 rounded-lg px-2 py-1 bg-[#FAF6F0]">
              <button
                type="button"
                onClick={() => updateCartQty(product.id, -1, selectedVariantId)}
                aria-label={lang === 'ar' ? 'إنقاص الكمية' : 'Decrease quantity'}
                className="w-7 h-7 rounded-md bg-white text-[#7A1C2E] hover:bg-[#7A1C2E] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="min-w-5 text-center text-sm font-bold text-[#33201B] tabular-nums">
                {qtyInCart}
              </span>
              <button
                type="button"
                onClick={() => updateCartQty(product.id, 1, selectedVariantId)}
                aria-label={lang === 'ar' ? 'زيادة الكمية' : 'Increase quantity'}
                className="w-7 h-7 rounded-md bg-white text-[#7A1C2E] hover:bg-[#7A1C2E] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
