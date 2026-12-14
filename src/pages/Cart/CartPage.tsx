import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
} from 'lucide-react';
import { GeometricMotif } from '../../components/GeometricMotif';
import { SafeImage } from '../../components/SafeImage';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { EmptyState } from '../../components/ui/EmptyState';
import { getBackendCapabilities } from '../../config/brand';
import { ROUTES } from '../../config/routes';
import { getCartLineKey, useStore } from '../../contexts/StoreContext';
import { PRODUCTS } from '../../data/catalog';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { getProductEffectivePrice } from '../../services/catalogService';
import { calculateCartTotals } from '../../services/orderService';
import { formatBHD } from '../../utils/whatsapp';

export function CartPage() {
  const { lang, cart, updateCartQty, removeCartItem, clearCart, addToCart } = useStore();
  const [couponInput, setCouponInput] = useState('');
  const [couponNotice, setCouponNotice] = useState('');

  const capabilities = getBackendCapabilities();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  useDocumentMeta({
    title:
      lang === 'ar'
        ? 'سلة التسوق | متجر شويطر ديلايتس'
        : 'Shopping Cart | Showaiter Delights',
    description:
      lang === 'ar'
        ? 'راجع المنتجات المختارة والكميات قبل إتمام الطلب في متجر شويطر ديلايتس.'
        : 'Review selected Bahraini sweets, gift boxes, and quantities in your Showaiter Delights shopping cart.',
    lang,
    canonicalPath: ROUTES.cart,
  });

  const totals = calculateCartTotals(cart);
  const cartIds = new Set(cart.map((e) => e.id));
  const pairing = ['arabic-coffee', 'national-day-box-2026', 'pecan-nuts-jars']
    .filter((id) => !cartIds.has(id))
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .find(Boolean);

  const handleCouponSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    if (!capabilities.promotionsEngine) {
      setCouponNotice(
        lang === 'ar'
          ? 'لا توجد كوبونات خصم فعّالة حالياً، كما أن خدمة الكوبونات تتطلب ربط نظام الترويج الخادمي.'
          : 'No active promo codes are currently configured; automated coupon validation awaits promotions backend integration.',
      );
      return;
    }
  };

  return (
    <div className="py-10 sm:py-14 bg-[#FAF6F0]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 space-y-8">
        <Breadcrumbs
          lang={lang}
          items={[
            { label: lang === 'ar' ? 'الرئيسية' : 'Home', to: ROUTES.home },
            { label: lang === 'ar' ? 'سلة التسوق' : 'Shopping Cart' },
          ]}
        />

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E] mb-1.5">
              <GeometricMotif />
              <span>{lang === 'ar' ? 'مراجعة السلة' : 'Order Review'}</span>
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#33201B]">
              {lang === 'ar' ? 'سلة التسوق' : 'Shopping Cart'}
            </h1>
          </div>

          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs sm:text-sm font-semibold text-[#7A1C2E] hover:underline cursor-pointer"
            >
              {lang === 'ar' ? 'إفراغ السلة بالكامل' : 'Clear Cart'}
            </button>
          )}
        </div>

        {cart.length > 0 && (
          <nav
            aria-label={lang === 'ar' ? 'مراحل الطلب' : 'Order steps'}
            className="grid grid-cols-3 gap-2 sm:gap-4 bg-white border border-[#33201B]/12 rounded-xl p-3 sm:p-4 text-xs sm:text-sm"
          >
            <div className="flex items-center gap-2 font-bold text-[#7A1C2E]">
              <span className="w-6 h-6 rounded-full bg-[#7A1C2E] text-white text-xs font-bold inline-flex items-center justify-center shrink-0 tabular-nums">
                1
              </span>
              <span className="truncate">{lang === 'ar' ? 'مراجعة السلة' : 'Review Cart'}</span>
            </div>
            <div className="flex items-center gap-2 font-medium text-[#5D4C46]">
              <span className="w-6 h-6 rounded-full bg-[#F2EAE0] text-[#33201B] text-xs font-bold inline-flex items-center justify-center shrink-0 tabular-nums">
                2
              </span>
              <span className="truncate">{lang === 'ar' ? 'الاستلام والإهداء' : 'Delivery & Gift'}</span>
            </div>
            <div className="flex items-center gap-2 font-medium text-[#5D4C46]">
              <span className="w-6 h-6 rounded-full bg-[#F2EAE0] text-[#33201B] text-xs font-bold inline-flex items-center justify-center shrink-0 tabular-nums">
                3
              </span>
              <span className="truncate">{lang === 'ar' ? 'التأكيد المباشر' : 'Confirmation'}</span>
            </div>
          </nav>
        )}

        {cart.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="w-6 h-6" />}
            title={lang === 'ar' ? 'سلة التسوق فارغة' : 'Your Shopping Cart is Empty'}
            description={
              lang === 'ar'
                ? 'أضف الحلويات البحرينية، بوكسات الرهش، أو صناديق الهدايا من المتجر لتبدأ طلبك.'
                : 'Add Bahraini halwa, rahash boxes, or curated gift boxes from the store to begin.'
            }
            actionLabel={lang === 'ar' ? 'استعراض المتجر' : 'Continue Shopping'}
            actionTo={ROUTES.shop}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {cart.map((entry) => {
                const product = PRODUCTS.find((p) => p.id === entry.id);
                if (!product) return null;
                const info = lang === 'ar' ? product.ar : product.en;
                const variant = entry.variantId
                  ? product.variants?.find((v) => v.id === entry.variantId)
                  : undefined;
                const unitPrice = getProductEffectivePrice(product, entry.variantId);
                const skuCode = variant?.skuSuffix
                  ? `${product.sku}-${variant.skuSuffix}`
                  : product.sku;

                return (
                  <article
                    key={getCartLineKey(entry.id, entry.variantId)}
                    className="bg-white border border-[#33201B]/12 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:items-center"
                  >
                    <Link
                      to={ROUTES.product(product.slug)}
                      className="w-full sm:w-28 aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden bg-[#F2EAE0] shrink-0"
                    >
                      <SafeImage
                        src={product.image}
                        alt={info.alt}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 space-y-1">
                      <p className="text-xs font-semibold text-[#7A1C2E]">
                        {info.categoryLabel} · <span className="tabular-nums">#{skuCode}</span>
                      </p>
                      <h2 className="font-editorial text-xl font-bold text-[#33201B]">
                        <Link
                          to={ROUTES.product(product.slug)}
                          className="hover:text-[#7A1C2E] transition-colors"
                        >
                          {info.name}
                        </Link>
                      </h2>
                      {variant && (
                        <p className="text-xs font-semibold text-[#5D4C46]">
                          {lang === 'ar' ? 'الخيار:' : 'Variant:'}{' '}
                          {lang === 'ar' ? variant.ar.label : variant.en.label}
                        </p>
                      )}
                      <p className="text-xs text-[#5D4C46] line-clamp-1">{info.packSpec}</p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#33201B]/10 shrink-0">
                      <div className="text-base font-bold text-[#7A1C2E] tabular-nums">
                        {unitPrice !== null
                          ? formatBHD(unitPrice * entry.qty, lang)
                          : lang === 'ar'
                            ? 'عند التأكيد'
                            : 'On inquiry'}
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center gap-2 border border-[#33201B]/15 rounded-md p-1 bg-[#FAF6F0]">
                          <button
                            type="button"
                            onClick={() => updateCartQty(entry.id, -1, entry.variantId)}
                            aria-label={lang === 'ar' ? 'إنقاص الكمية' : 'Decrease quantity'}
                            className="w-7 h-7 rounded bg-white text-[#7A1C2E] inline-flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="min-w-5 text-center text-sm font-bold tabular-nums">
                            {entry.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(entry.id, 1, entry.variantId)}
                            aria-label={lang === 'ar' ? 'زيادة الكمية' : 'Increase quantity'}
                            className="w-7 h-7 rounded bg-white text-[#7A1C2E] inline-flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeCartItem(entry.id, entry.variantId)}
                          aria-label={lang === 'ar' ? 'إزالة المنتج' : 'Remove item'}
                          className="p-2 text-[#7A1C2E] hover:bg-[#F5E6E9] rounded-md transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}

              {pairing && (
                <div className="p-4 rounded-xl bg-[#F2EAE0] border border-[#B38B4D]/40 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <SafeImage
                      src={pairing.image}
                      alt={lang === 'ar' ? pairing.ar.alt : pairing.en.alt}
                      className="w-14 h-14 rounded-lg object-cover bg-white shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#7A1C2E]">
                        {lang === 'ar' ? 'إكمال الضيافة البحرينية' : 'Complete Your Hospitality'}
                      </p>
                      <p className="text-sm font-bold text-[#33201B] truncate">
                        {lang === 'ar' ? pairing.ar.name : pairing.en.name}
                      </p>
                      <p className="text-xs font-semibold text-[#7A1C2E] tabular-nums">
                        {pairing.priceBHD !== null ? formatBHD(pairing.priceBHD, lang) : ''}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(pairing.id, 1)}
                    className="min-h-10 px-4 py-2 rounded-md bg-white border border-[#7A1C2E] text-[#7A1C2E] hover:bg-[#7A1C2E] hover:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {lang === 'ar' ? '+ أضف للسلة' : '+ Add to Cart'}
                  </button>
                </div>
              )}
            </div>

            {/* Order Summary Column */}
            <aside className="lg:col-span-4 bg-white border border-[#33201B]/12 rounded-2xl p-6 space-y-5 lg:sticky lg:top-24">
              <h2 className="font-editorial text-2xl font-bold text-[#33201B]">
                {lang === 'ar' ? 'ملخص الطلب' : 'Order Summary'}
              </h2>

              <div className="space-y-3 text-sm border-y border-[#33201B]/10 py-4">
                <div className="flex items-center justify-between">
                  <span className="text-[#5D4C46]">
                    {lang === 'ar' ? 'إجمالي القطع' : 'Total Items'}
                  </span>
                  <span className="font-bold text-[#33201B] tabular-nums">
                    {totals.totalUnits}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#5D4C46]">
                    {lang === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}
                  </span>
                  <span className="font-bold text-[#33201B] tabular-nums">
                    {totals.pricedSubtotal > 0
                      ? formatBHD(totals.pricedSubtotal, lang)
                      : lang === 'ar'
                        ? 'يُؤكَّد عند الطلب'
                        : 'On inquiry'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#5D4C46]">
                    {lang === 'ar' ? 'رسوم التوصيل' : 'Shipping'}
                  </span>
                  <span className="text-xs font-medium text-[#5D4C46]">
                    {capabilities.shippingCalculator
                      ? lang === 'ar'
                        ? 'يُحسب في الخطوة التالية'
                        : 'Calculated at checkout'
                      : lang === 'ar'
                        ? 'يُؤكَّد حسب المنطقة (إن وجد)'
                        : 'Confirmed by area if delivery'}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#33201B]/10 text-base">
                  <span className="font-bold text-[#33201B]">
                    {lang === 'ar' ? 'الإجمالي التقديري' : 'Estimated Total'}
                  </span>
                  <span className="font-bold text-[#7A1C2E] tabular-nums">
                    {totals.totalBHD > 0
                      ? formatBHD(totals.totalBHD, lang)
                      : lang === 'ar'
                        ? 'يُؤكَّد عند المراجعة'
                        : 'Confirmed on review'}
                  </span>
                </div>
              </div>

              {totals.hasUnpricedItems && (
                <p className="text-xs text-[#5D4C46] leading-relaxed">
                  {lang === 'ar'
                    ? 'تحتوي السلة على أصناف يُؤكَّد سعرها اليومي مباشرة عند مراجعة الطلب.'
                    : 'Cart includes items whose live price will be confirmed by our team.'}
                </p>
              )}

              {/* Promo Code Preparation (Honest Integration Check) */}
              <form onSubmit={handleCouponSubmit} className="space-y-2">
                <label
                  htmlFor="cart-coupon-input"
                  className="text-xs font-semibold text-[#33201B] flex items-center gap-1.5"
                >
                  <Tag className="w-3.5 h-3.5 text-[#7A1C2E]" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'رمز ترويجي / كوبون' : 'Promotional Code'}</span>
                </label>
                <div className="flex gap-2">
                  <input
                    id="cart-coupon-input"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder={lang === 'ar' ? 'أدخل الرمز إن وجد' : 'Enter promo code'}
                    className="flex-1 min-w-0 min-h-10 px-3 py-1.5 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-xs sm:text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="min-h-10 px-3.5 py-1.5 rounded-md border border-[#33201B]/20 text-xs font-semibold text-[#33201B] hover:border-[#7A1C2E] hover:text-[#7A1C2E] cursor-pointer"
                  >
                    {lang === 'ar' ? 'تطبيق' : 'Apply'}
                  </button>
                </div>
                {couponNotice && (
                  <p className="text-xs text-[#6B4811] bg-[#FBF4E6] p-2.5 rounded-md border border-[#B38B4D]/40">
                    {couponNotice}
                  </p>
                )}
              </form>

              <div className="space-y-2.5 pt-1">
                <Link
                  to={ROUTES.checkout}
                  className="w-full min-h-12 px-5 py-3 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>{lang === 'ar' ? 'المتابعة لإتمام الطلب' : 'Proceed to Checkout'}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to={ROUTES.shop}
                  className="w-full min-h-11 px-5 py-2.5 rounded-md border border-[#33201B]/20 text-[#33201B] hover:border-[#7A1C2E] hover:text-[#7A1C2E] text-sm font-semibold inline-flex items-center justify-center transition-colors"
                >
                  {lang === 'ar' ? 'مواصلة التسوق' : 'Continue Shopping'}
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
