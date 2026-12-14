import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  Share2,
  ShoppingBag,
} from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';
import { ProductCard } from '../../components/product/ProductCard';
import { ProductGallery } from '../../components/product/ProductGallery';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { EmptyState } from '../../components/ui/EmptyState';
import { CATEGORY_SLUG_MAP, ROUTES } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { PRODUCTS } from '../../data/catalog';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import {
  getProductBySlug,
  getProductEffectivePrice,
  getRelatedProducts,
} from '../../services/catalogService';
import { formatBHD } from '../../utils/whatsapp';

export function ProductDetailsPage() {
  const { slug } = useParams();
  const {
    lang,
    wishlistIds,
    recentlyViewedIds,
    addToCart,
    toggleWishlist,
    recordRecentlyViewed,
    pushToast,
  } = useStore();

  const product = getProductBySlug(slug);
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    product?.variants?.[0]?.id,
  );
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'craft' | 'dispatch' | null>('craft');

  useEffect(() => {
    if (!product) return;
    setSelectedVariantId(product.variants?.[0]?.id);
    setQty(1);
    setJustAdded(false);
    recordRecentlyViewed(product.id);
  }, [product?.id, recordRecentlyViewed]);

  const primaryInfo = product ? (lang === 'ar' ? product.ar : product.en) : null;
  const secondaryInfo = product ? (lang === 'ar' ? product.en : product.ar) : null;

  useDocumentMeta({
    title: primaryInfo
      ? `${primaryInfo.name} | ${lang === 'ar' ? 'شويطر ديلايتس' : 'Showaiter Delights'}`
      : lang === 'ar'
        ? 'المنتج غير متوفر | شويطر ديلايتس'
        : 'Product Not Found | Showaiter Delights',
    description:
      primaryInfo?.description ??
      (lang === 'ar'
        ? 'تصفح حلويات وهدايا شويطر ديلايتس الرسمية.'
        : 'Browse authentic Showaiter Delights sweets and gifts.'),
    lang,
    canonicalPath: product ? ROUTES.product(product.slug) : ROUTES.shop,
    ogImage: product?.image,
    productSchema: product ?? null,
  });

  const relatedProducts = useMemo(
    () => (product ? getRelatedProducts(product, 3) : []),
    [product],
  );

  const recentProducts = useMemo(
    () =>
      recentlyViewedIds
        .filter((id) => id !== product?.id)
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
        .slice(0, 3),
    [recentlyViewedIds, product?.id],
  );

  if (!product || !primaryInfo || !secondaryInfo) {
    return (
      <div className="py-16 px-4 bg-[#FAF6F0]">
        <EmptyState
          icon={<ShoppingBag className="w-6 h-6" />}
          title={lang === 'ar' ? 'المنتج غير موجود' : 'Product Not Found'}
          description={
            lang === 'ar'
              ? 'تعذر العثور على هذا المنتج. يمكنكم استكشاف كامل التشكيلة في المتجر.'
              : 'This product URL could not be matched. Explore our complete collection in the Shop.'
          }
          actionLabel={lang === 'ar' ? 'العودة إلى المتجر' : 'Browse Shop'}
          actionTo={ROUTES.shop}
        />
      </div>
    );
  }

  const activeVariant = product.variants?.find((v) => v.id === selectedVariantId);
  const unitPrice = getProductEffectivePrice(product, selectedVariantId);
  const displaySku = activeVariant?.skuSuffix
    ? `${product.sku}-${activeVariant.skuSuffix}`
    : product.sku;
  const isSaved = wishlistIds.includes(product.id);
  const categorySlug = CATEGORY_SLUG_MAP[product.category];

  const handleAdd = () => {
    addToCart(product.id, qty, selectedVariantId);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: primaryInfo.name,
          text: primaryInfo.description,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      pushToast({
        type: 'info',
        message: lang === 'ar' ? 'تم نسخ رابط المنتج بنجاح' : 'Product link copied to clipboard',
      });
    } catch {
      // Ignore restricted clipboard context
    }
  };

  return (
    <div className="py-8 sm:py-12 bg-[#FAF6F0]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 space-y-12">
        <Breadcrumbs
          lang={lang}
          items={[
            { label: lang === 'ar' ? 'الرئيسية' : 'Home', to: ROUTES.home },
            { label: lang === 'ar' ? 'المتجر' : 'Shop', to: ROUTES.shop },
            { label: primaryInfo.categoryLabel.split('·')[0].trim(), to: ROUTES.category(categorySlug) },
            { label: primaryInfo.name },
          ]}
        />

        {/* Contiguous PDP Split: Sticky Gallery + Sticky Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <ProductGallery images={product.gallery} alt={primaryInfo.alt} />
          </div>

          <div className="lg:col-span-6 bg-white border border-[#33201B]/12 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5D4C46]">
                <span className="font-bold text-[#7A1C2E]">{primaryInfo.categoryLabel}</span>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(displaySku);
                      pushToast({
                        type: 'info',
                        message:
                          lang === 'ar'
                            ? `تم نسخ رمز المنتج: ${displaySku}`
                            : `Copied SKU: ${displaySku}`,
                      });
                    } catch {
                      // Ignore restricted clipboard
                    }
                  }}
                  title={lang === 'ar' ? 'نسخ رمز المنتج' : 'Copy SKU'}
                  className="tabular-nums font-medium hover:text-[#7A1C2E] transition-colors cursor-pointer"
                >
                  SKU: {displaySku}
                </button>
              </div>

              <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#33201B] leading-tight text-balance">
                {primaryInfo.name}
              </h1>

              {/* Dual-language clarity: show secondary official name right beneath */}
              <p className="text-sm font-medium text-[#5D4C46]" dir={lang === 'ar' ? 'ltr' : 'rtl'}>
                {secondaryInfo.name}
              </p>
            </div>

            {/* Verified Price & Availability */}
            <div className="py-4 border-y border-[#33201B]/10 flex flex-wrap items-baseline justify-between gap-3">
              <div>
                {unitPrice !== null ? (
                  <span className="text-2xl sm:text-3xl font-bold text-[#7A1C2E] tabular-nums">
                    {formatBHD(unitPrice, lang)}
                  </span>
                ) : (
                  <span className="text-lg font-bold text-[#5D4C46]">
                    {lang === 'ar' ? 'السعر يُؤكَّد عند الطلب' : 'Price confirmed on inquiry'}
                  </span>
                )}
              </div>
              <span
                className={`text-xs font-semibold ${
                  product.inStock === false ? 'text-[#7A1C2E]' : 'text-[#1E5A3E]'
                }`}
              >
                {product.inStock === true
                  ? lang === 'ar'
                    ? 'متوفر على المتجر الرسمي'
                    : 'In Stock on Official Store'
                  : lang === 'ar'
                    ? 'متاح للطلب وتأكيد التوفر عبر المتجر'
                    : 'Available for order & live stock confirmation'}
              </span>
            </div>

            {/* Pack Spec & Description */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#33201B]">{primaryInfo.packSpec}</p>
              <p className="text-sm sm:text-base text-[#5D4C46] leading-relaxed">
                {primaryInfo.description}
              </p>
            </div>

            {/* Variants Selector (only rendered when verified variants exist) */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-2.5">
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
                        className={`min-h-10 px-4 py-2 rounded-md text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#7A1C2E] text-white border-[#7A1C2E]'
                            : 'bg-[#FAF6F0] text-[#33201B] border-[#33201B]/15 hover:border-[#7A1C2E]'
                        }`}
                      >
                        {lang === 'ar' ? variant.ar.label : variant.en.label}
                        {variant.priceBHD !== null && (
                          <span className="ms-1.5 opacity-85 tabular-nums">
                            ({formatBHD(variant.priceBHD, lang)})
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity + Purchase Actions */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-3 border border-[#33201B]/20 rounded-md px-3 py-1.5 bg-[#FAF6F0]">
                  <button
                    type="button"
                    onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                    aria-label={lang === 'ar' ? 'إنقاص الكمية' : 'Decrease quantity'}
                    className="w-8 h-8 rounded bg-white text-[#7A1C2E] inline-flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="min-w-6 text-center text-sm font-bold tabular-nums">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((prev) => prev + 1)}
                    aria-label={lang === 'ar' ? 'زيادة الكمية' : 'Increase quantity'}
                    className="w-8 h-8 rounded bg-white text-[#7A1C2E] inline-flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 min-w-[200px] min-h-12 px-6 py-3 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'تمت الإضافة إلى السلة' : 'Added to Cart'}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'أضف إلى السلة' : 'Add to Cart'}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-pressed={isSaved}
                  className={`flex-1 min-h-11 px-4 py-2 rounded-md border text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    isSaved
                      ? 'bg-[#F5E6E9] border-[#7A1C2E] text-[#7A1C2E]'
                      : 'border-[#33201B]/20 text-[#33201B] hover:border-[#7A1C2E] hover:text-[#7A1C2E]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
                  <span>
                    {isSaved
                      ? lang === 'ar'
                        ? 'محفوظ في المفضلة'
                        : 'Saved in Wishlist'
                      : lang === 'ar'
                        ? 'أضف إلى المفضلة'
                        : 'Add to Wishlist'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="min-h-11 px-4 py-2 rounded-md border border-[#33201B]/20 text-[#33201B] hover:border-[#7A1C2E] hover:text-[#7A1C2E] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'مشاركة' : 'Share'}</span>
                </button>
              </div>
            </div>

            {/* Verified Details & Official Link */}
            <div className="pt-4 border-t border-[#33201B]/10 space-y-3">
              <h2 className="text-sm font-bold text-[#33201B]">
                {lang === 'ar' ? 'تفاصيل ومواصفات المنتج' : 'Product Information & Specifications'}
              </h2>
              <ul className="space-y-2 text-sm text-[#5D4C46]">
                {primaryInfo.details.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="text-[#B38B4D] mt-0.5" aria-hidden="true">◆</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`https://wa.me/${
                    product.isCafeItem ? BRAND_CONFIG.cafeWhatsapp : BRAND_CONFIG.sweetsWhatsapp
                  }?text=${encodeURIComponent(
                    lang === 'ar'
                      ? `السلام عليكم، أستفسر عن: ${primaryInfo.name} [SKU: ${displaySku}]`
                      : `Hello, I have an inquiry regarding: ${primaryInfo.name} [SKU: ${displaySku}]`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#7A1C2E] hover:underline"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {lang === 'ar'
                      ? 'استفسار فوري عن المنتج أو طلبات الكميات'
                      : 'Concierge inquiry on WhatsApp'}
                  </span>
                </a>

                {product.officialUrl && (
                  <a
                    href={product.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#5D4C46] hover:text-[#7A1C2E] hover:underline"
                  >
                    <span>
                      {lang === 'ar' ? 'الصفحة الرسمية' : 'Official Store Page'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              {/* Maison Quality & GCC/Kuwait Dispatch Accordion */}
              <div className="pt-3 border-t border-[#33201B]/10 divide-y divide-[#33201B]/10">
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion((prev) => (prev === 'craft' ? null : 'craft'))
                    }
                    aria-expanded={openAccordion === 'craft'}
                    className="w-full py-2.5 flex items-center justify-between gap-2 text-start text-xs sm:text-sm font-bold text-[#33201B] cursor-pointer"
                  >
                    <span>
                      {lang === 'ar'
                        ? 'الجودة والتغليف المحكم للهدايا'
                        : 'Craftsmanship & Gift Packaging Standards'}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        openAccordion === 'craft' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openAccordion === 'craft' && (
                    <p className="pb-3 text-xs sm:text-sm text-[#5D4C46] leading-relaxed">
                      {lang === 'ar'
                        ? 'تُجهّز حلويات ومنتجات شويطر ديلايتس بعناية من المكونات الطبيعية والزعفران والهيل، مع تغليف فاخر ومحكم يحافظ على النكهة والجودة أثناء الضيافة أو السفر.'
                        : 'Prepared with natural ingredients, select saffron, and cardamom, sealed in luxury Showaiter packaging built to preserve freshness for hosting and travel.'}
                    </p>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion((prev) => (prev === 'dispatch' ? null : 'dispatch'))
                    }
                    aria-expanded={openAccordion === 'dispatch'}
                    className="w-full py-2.5 flex items-center justify-between gap-2 text-start text-xs sm:text-sm font-bold text-[#33201B] cursor-pointer"
                  >
                    <span>
                      {lang === 'ar'
                        ? 'الاستلام في البحرين وتنسيق طلبات الكويت والخليج'
                        : 'Bahrain Pickup & Kuwait / GCC Dispatch'}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        openAccordion === 'dispatch' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openAccordion === 'dispatch' && (
                    <p className="pb-3 text-xs sm:text-sm text-[#5D4C46] leading-relaxed">
                      {lang === 'ar'
                        ? 'متاح للاستلام المباشر من فروعنا في مملكة البحرين أو التوصيل، مع إمكانية تنسيق طلبات الهدايا والديوانيات إلى الكويت ودول الخليج عبر صفحة إتمام الطلب والواتساب الرسمي.'
                        : 'Available for branch pickup or delivery across Bahrain, plus bespoke travel-sealed gift and diwaniya dispatch coordination to Kuwait and GCC destinations via checkout.'}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="pt-8 border-t border-[#33201B]/12 space-y-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#33201B]">
                {lang === 'ar' ? 'منتجات قد تعجبك أيضاً' : 'Related Selections'}
              </h2>
              <Link
                to={ROUTES.category(categorySlug)}
                className="text-sm font-semibold text-[#7A1C2E] hover:underline"
              >
                {lang === 'ar' ? 'عرض كامل القسم' : 'View category'}
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}

        {/* Recently Viewed */}
        {recentProducts.length > 0 && (
          <section className="pt-8 border-t border-[#33201B]/12 space-y-6">
            <h2 className="font-editorial text-2xl font-bold text-[#33201B]">
              {lang === 'ar' ? 'شاهدته مؤخراً' : 'Recently Viewed'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
