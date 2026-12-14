import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { ROUTES } from '../../config/routes';
import { getCartLineKey, useStore } from '../../contexts/StoreContext';
import { PRODUCTS } from '../../data/catalog';
import { getProductEffectivePrice } from '../../services/catalogService';
import { calculateCartTotals } from '../../services/orderService';
import { formatBHD } from '../../utils/whatsapp';
import { SafeImage } from '../SafeImage';

export function CartDrawer() {
  const {
    lang,
    cart,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQty,
    removeCartItem,
    addToCart,
    clearCart,
    customerInfo,
    setCustomerInfo,
  } = useStore();

  useEffect(() => {
    if (!cartDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cartDrawerOpen, setCartDrawerOpen]);

  if (!cartDrawerOpen) return null;

  const totals = calculateCartTotals(cart);
  const cartIds = new Set(cart.map((entry) => entry.id));
  const upsellCandidates = ['arabic-coffee', 'national-day-box-2026', 'pecan-nuts-jars'];
  const upsellId = upsellCandidates.find((id) => !cartIds.has(id));
  const upsellProduct = upsellId ? PRODUCTS.find((p) => p.id === upsellId) : undefined;
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-[#231613]/55 backdrop-blur-xs"
        onClick={() => setCartDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-heading"
        className="absolute top-0 bottom-0 end-0 w-full max-w-[440px] bg-[#FAF6F0] shadow-2xl flex flex-col"
      >
        <header className="px-5 py-4 bg-white border-b border-[#33201B]/10 flex items-center justify-between gap-3">
          <div>
            <h2 id="cart-drawer-heading" className="font-editorial text-xl font-bold text-[#33201B]">
              {lang === 'ar' ? 'سلة التسوق' : 'Shopping Cart'}
            </h2>
            <p className="text-xs text-[#5D4C46]">
              {lang === 'ar'
                ? `${totals.totalUnits} قطعة مختارة`
                : `${totals.totalUnits} items selected`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            aria-label={lang === 'ar' ? 'إغلاق السلة' : 'Close Shopping Cart'}
            className="w-10 h-10 rounded-full bg-[#FAF6F0] hover:bg-[#F2EAE0] text-[#33201B] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="py-16 px-4 text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#F2EAE0] text-[#7A1C2E] inline-flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-editorial text-xl font-bold text-[#33201B]">
                {lang === 'ar' ? 'سلة التسوق فارغة' : 'Your Shopping Cart is Empty'}
              </h3>
              <p className="text-sm text-[#5D4C46] max-w-xs mx-auto">
                {lang === 'ar'
                  ? 'تصفحوا منتجات المتجر وأضيفوا الأصناف المرغوبة إلى السلة.'
                  : 'Browse the store catalog and add your preferred items to begin.'}
              </p>
              <div className="pt-2">
                <Link
                  to={ROUTES.shop}
                  onClick={() => setCartDrawerOpen(false)}
                  className="min-h-10 px-5 py-2 rounded-lg bg-[#7A1C2E] text-white text-sm font-semibold inline-flex items-center"
                >
                  {lang === 'ar' ? 'تسوّق الآن' : 'Explore Shop'}
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map((entry) => {
                  const product = PRODUCTS.find((p) => p.id === entry.id);
                  if (!product) return null;
                  const info = lang === 'ar' ? product.ar : product.en;
                  const variant = entry.variantId
                    ? product.variants?.find((v) => v.id === entry.variantId)
                    : undefined;
                  const unitPrice = getProductEffectivePrice(product, entry.variantId);

                  return (
                    <div
                      key={getCartLineKey(entry.id, entry.variantId)}
                      className="bg-white border border-[#33201B]/10 rounded-xl p-3.5 grid grid-cols-[68px_1fr] gap-3.5 items-center"
                    >
                      <Link
                        to={ROUTES.product(product.slug)}
                        onClick={() => setCartDrawerOpen(false)}
                        className="block"
                      >
                        <SafeImage
                          src={product.image}
                          alt={info.alt}
                          className="w-[68px] h-[68px] rounded-lg object-cover bg-[#F2EAE0]"
                        />
                      </Link>
                      <div className="min-w-0">
                        <Link
                          to={ROUTES.product(product.slug)}
                          onClick={() => setCartDrawerOpen(false)}
                          className="text-sm font-bold text-[#33201B] hover:text-[#7A1C2E] truncate block"
                        >
                          {info.name}
                        </Link>
                        {variant && (
                          <p className="text-[11px] font-medium text-[#7A1C2E] truncate">
                            {lang === 'ar' ? variant.ar.label : variant.en.label}
                          </p>
                        )}
                        <p className="text-xs font-bold text-[#7A1C2E] mt-1 mb-2 tabular-nums">
                          {unitPrice !== null
                            ? formatBHD(unitPrice * entry.qty, lang)
                            : lang === 'ar'
                              ? 'السعر عند التأكيد'
                              : 'Price on inquiry'}
                        </p>
                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-2 border border-[#33201B]/12 rounded-lg p-0.5 bg-[#FAF6F0]">
                            <button
                              type="button"
                              onClick={() => updateCartQty(entry.id, -1, entry.variantId)}
                              aria-label={lang === 'ar' ? 'إنقاص الكمية' : 'Decrease quantity'}
                              className="w-7 h-7 rounded-md bg-white text-[#7A1C2E] inline-flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="min-w-5 text-center text-xs font-bold tabular-nums">
                              {entry.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(entry.id, 1, entry.variantId)}
                              aria-label={lang === 'ar' ? 'زيادة الكمية' : 'Increase quantity'}
                              className="w-7 h-7 rounded-md bg-white text-[#7A1C2E] inline-flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeCartItem(entry.id, entry.variantId)}
                            className="text-xs font-semibold text-[#7A1C2E] hover:underline inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{lang === 'ar' ? 'إزالة' : 'Remove'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {upsellProduct && (
                <div className="p-3.5 rounded-xl bg-[#F2EAE0]/70 border border-[#B38B4D]/30">
                  <p className="text-[11px] font-bold text-[#7A1C2E] mb-2">
                    {lang === 'ar' ? 'إكمال الضيافة البحرينية' : 'Complete Your Hospitality'}
                  </p>
                  <div className="flex items-center gap-3">
                    <SafeImage
                      src={upsellProduct.image}
                      alt={lang === 'ar' ? upsellProduct.ar.alt : upsellProduct.en.alt}
                      className="w-12 h-12 rounded-lg object-cover bg-white shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#33201B] truncate">
                        {lang === 'ar' ? upsellProduct.ar.name : upsellProduct.en.name}
                      </p>
                      <p className="text-xs font-semibold text-[#7A1C2E] mt-0.5 tabular-nums">
                        {upsellProduct.priceBHD !== null
                          ? formatBHD(upsellProduct.priceBHD, lang)
                          : lang === 'ar'
                            ? 'السعر عند التأكيد'
                            : 'Price on inquiry'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(upsellProduct.id, 1, undefined, { silent: true })}
                      className="min-h-8 px-3 py-1.5 rounded-lg bg-white border border-[#7A1C2E] text-[#7A1C2E] hover:bg-[#7A1C2E] hover:text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
                    >
                      {lang === 'ar' ? '+ أضف' : '+ Add'}
                    </button>
                  </div>
                </div>
              )}

              <div className="p-3.5 rounded-xl bg-white border border-[#33201B]/10 space-y-1.5">
                <label
                  htmlFor="drawer-gift-note"
                  className="block text-xs font-bold text-[#33201B]"
                >
                  {lang === 'ar'
                    ? 'بطاقة إهداء مجانية أو ملاحظة للطلب'
                    : 'Complimentary Gift Card or Note'}
                </label>
                <input
                  id="drawer-gift-note"
                  type="text"
                  value={customerInfo.note}
                  onChange={(e) =>
                    setCustomerInfo({ ...customerInfo, note: e.target.value })
                  }
                  placeholder={
                    lang === 'ar'
                      ? 'اكتب عبارة الإهداء أو تفاصيل التغليف...'
                      : 'Add a gift message or packaging note...'
                  }
                  className="w-full min-h-9 px-3 py-1.5 rounded-lg border border-[#33201B]/12 bg-[#FAF6F0] text-xs focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                />
              </div>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <footer className="p-5 bg-white border-t border-[#33201B]/10 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-[#5D4C46]">
                {lang === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}
              </span>
              <span className="font-bold text-[#7A1C2E] text-base tabular-nums">
                {totals.pricedSubtotal > 0
                  ? formatBHD(totals.pricedSubtotal, lang)
                  : lang === 'ar'
                    ? 'يُؤكَّد عند الطلب'
                    : 'Confirmed on inquiry'}
              </span>
            </div>
            {totals.hasUnpricedItems && (
              <p className="text-[11px] text-[#5D4C46]">
                {lang === 'ar'
                  ? 'يشمل أصنافاً يُؤكَّد سعرها عند مراجعة الطلب.'
                  : 'Includes items priced on confirmation.'}
              </p>
            )}

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to={ROUTES.cart}
                onClick={() => setCartDrawerOpen(false)}
                className="min-h-11 px-4 py-2 rounded-lg border border-[#7A1C2E] text-[#7A1C2E] hover:bg-[#F5E6E9] text-xs sm:text-sm font-semibold inline-flex items-center justify-center transition-colors"
              >
                {lang === 'ar' ? 'صفحة السلة' : 'View Cart'}
              </Link>
              <Link
                to={ROUTES.checkout}
                onClick={() => setCartDrawerOpen(false)}
                className="min-h-11 px-4 py-2 rounded-lg bg-[#7A1C2E] hover:bg-[#58111F] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{lang === 'ar' ? 'إتمام الطلب' : 'Checkout'}</span>
                <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <button
              type="button"
              onClick={clearCart}
              className="w-full py-1.5 text-xs font-semibold text-[#5D4C46] hover:text-[#7A1C2E] transition-colors cursor-pointer"
            >
              {lang === 'ar' ? 'إفراغ السلة' : 'Clear Cart'}
            </button>
          </footer>
        )}
      </aside>
    </div>
  );
}
