import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Heart, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { ROUTES } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { PRODUCTS } from '../../data/catalog';
import { getProductEffectivePrice } from '../../services/catalogService';
import { formatBHD } from '../../utils/whatsapp';
import { SafeImage } from '../SafeImage';

export function ProductQuickViewModal() {
  const {
    lang,
    quickViewProductId,
    closeQuickView,
    addToCart,
    wishlistIds,
    toggleWishlist,
  } = useStore();

  const product = quickViewProductId
    ? PRODUCTS.find((p) => p.id === quickViewProductId) ?? null
    : null;

  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(undefined);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedVariantId(product.variants?.[0]?.id);
    setActiveImageIdx(0);
    setQty(1);
    setJustAdded(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, closeQuickView]);

  if (!product) return null;

  const info = lang === 'ar' ? product.ar : product.en;
  const secondary = lang === 'ar' ? product.en : product.ar;
  const activeVariant = product.variants?.find((v) => v.id === selectedVariantId);
  const unitPrice = getProductEffectivePrice(product, selectedVariantId);
  const displaySku = activeVariant?.skuSuffix
    ? `${product.sku}-${activeVariant.skuSuffix}`
    : product.sku;
  const isSaved = wishlistIds.includes(product.id);
  const activeImage = product.gallery[activeImageIdx] ?? product.image;
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const handleAdd = () => {
    addToCart(product.id, qty, selectedVariantId);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#231613]/60 backdrop-blur-xs"
        onClick={closeQuickView}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        className="relative z-10 w-full max-w-3xl bg-[#FAF6F0] border border-[#B38B4D]/45 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
      >
        <div className="px-5 py-3.5 bg-white border-b border-[#33201B]/12 flex items-center justify-between gap-3">
          <div className="text-xs text-[#5D4C46] flex items-center gap-2">
            <span className="font-bold text-[#7A1C2E]">{info.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">SKU: {displaySku}</span>
          </div>
          <button
            type="button"
            onClick={closeQuickView}
            aria-label={lang === 'ar' ? 'إغلاق المعاينة السريعة' : 'Close Quick View'}
            className="w-9 h-9 rounded-full border border-[#33201B]/15 bg-[#FAF6F0] hover:border-[#7A1C2E] inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Gallery */}
          <div className="md:col-span-5 space-y-2.5">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-white border border-[#33201B]/12">
              <SafeImage
                src={activeImage}
                alt={info.alt}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            {product.gallery.length > 1 && (
              <div className="flex gap-2">
                {product.gallery.map((src, idx) => (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`${info.name} ${idx + 1}`}
                    className={`w-14 h-12 rounded-lg overflow-hidden border-2 cursor-pointer transition-opacity ${
                      idx === activeImageIdx
                        ? 'border-[#7A1C2E] opacity-100'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <SafeImage src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info & Purchase Controls */}
          <div className="md:col-span-7 space-y-4">
            <div>
              <h2
                id="quick-view-title"
                className="font-editorial text-2xl sm:text-3xl font-bold text-[#33201B] leading-tight"
              >
                {info.name}
              </h2>
              <p className="text-xs text-[#5D4C46] mt-0.5" dir={lang === 'ar' ? 'ltr' : 'rtl'}>
                {secondary.name}
              </p>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-2 py-3 border-y border-[#33201B]/10">
              {unitPrice !== null ? (
                <span className="text-2xl font-bold text-[#7A1C2E] tabular-nums">
                  {formatBHD(unitPrice, lang)}
                </span>
              ) : (
                <span className="text-sm font-bold text-[#5D4C46]">
                  {lang === 'ar' ? 'السعر يُؤكَّد عند الطلب' : 'Price confirmed on inquiry'}
                </span>
              )}
              <span className="text-xs font-medium text-[#5D4C46]">{info.packSpec}</span>
            </div>

            <p className="text-sm text-[#5D4C46] leading-relaxed">{info.description}</p>

            {product.variants && product.variants.length > 0 && (
              <div className="space-y-2">
                <span className="block text-xs font-bold text-[#33201B]">
                  {lang === 'ar' ? 'اختر الحجم أو النكهة' : 'Select Size / Variant'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const active = variant.id === selectedVariantId;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        aria-pressed={active}
                        className={`min-h-9 px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#7A1C2E] text-white border-[#7A1C2E]'
                            : 'bg-white text-[#33201B] border-[#33201B]/15 hover:border-[#7A1C2E]'
                        }`}
                      >
                        {lang === 'ar' ? variant.ar.label : variant.en.label}
                        {variant.priceBHD !== null && (
                          <span className="ms-1 opacity-85 tabular-nums">
                            ({formatBHD(variant.priceBHD, lang)})
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <div className="inline-flex items-center gap-2 border border-[#33201B]/20 rounded-md px-2.5 py-1 bg-white">
                <button
                  type="button"
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                  aria-label={lang === 'ar' ? 'إنقاص الكمية' : 'Decrease quantity'}
                  className="w-7 h-7 rounded bg-[#FAF6F0] text-[#7A1C2E] inline-flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="min-w-5 text-center text-sm font-bold tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((prev) => prev + 1)}
                  aria-label={lang === 'ar' ? 'زيادة الكمية' : 'Increase quantity'}
                  className="w-7 h-7 rounded bg-[#FAF6F0] text-[#7A1C2E] inline-flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 min-w-[160px] min-h-11 px-5 py-2.5 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'تمت الإضافة' : 'Added'}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'أضف إلى السلة' : 'Add to Cart'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-pressed={isSaved}
                aria-label={lang === 'ar' ? 'حفظ في المفضلة' : 'Save to wishlist'}
                className={`w-11 h-11 rounded-md border inline-flex items-center justify-center cursor-pointer transition-colors ${
                  isSaved
                    ? 'bg-[#F5E6E9] border-[#7A1C2E] text-[#7A1C2E]'
                    : 'bg-white border-[#33201B]/20 text-[#33201B] hover:border-[#7A1C2E]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-[#33201B]/10">
              <Link
                to={ROUTES.product(product.slug)}
                onClick={closeQuickView}
                className="text-xs sm:text-sm font-semibold text-[#7A1C2E] hover:underline inline-flex items-center gap-1.5"
              >
                <span>{lang === 'ar' ? 'فتح صفحة المنتج الكاملة' : 'View Full Product Details'}</span>
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
