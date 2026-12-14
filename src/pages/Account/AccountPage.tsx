import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Check, Info, UserCheck } from 'lucide-react';
import { GeometricMotif } from '../../components/GeometricMotif';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { getBackendCapabilities } from '../../config/brand';
import { ROUTES } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { isAuthConfigured } from '../../services/authService';

export function AccountPage() {
  const { lang, customerInfo, setCustomerInfo, wishlistIds, totalCartUnits, pushToast } =
    useStore();
  const [savedFeedback, setSavedFeedback] = useState(false);

  const authReady = isAuthConfigured();
  const capabilities = getBackendCapabilities();

  useDocumentMeta({
    title:
      lang === 'ar'
        ? 'حساب العميل | شويطر ديلايتس'
        : 'Customer Account | Showaiter Delights',
    description:
      lang === 'ar'
        ? 'إدارة بيانات التواصل المحفوظة ومتابعة حالة ربط حسابات العملاء وسجل الطلبات.'
        : 'Manage your saved customer preferences and check account authentication availability.',
    lang,
    canonicalPath: ROUTES.account,
  });

  const handleSaveProfileDraft = (e: FormEvent) => {
    e.preventDefault();
    setSavedFeedback(true);
    pushToast({
      type: 'success',
      message:
        lang === 'ar'
          ? 'تم حفظ بيانات التواصل محلياً في متصفحك'
          : 'Contact details saved locally for faster checkout',
    });
    window.setTimeout(() => setSavedFeedback(false), 2000);
  };

  return (
    <div className="py-10 sm:py-14 bg-[#FAF6F0]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 space-y-8">
        <Breadcrumbs
          lang={lang}
          items={[
            { label: lang === 'ar' ? 'الرئيسية' : 'Home', to: ROUTES.home },
            { label: lang === 'ar' ? 'حساب العميل' : 'Account' },
          ]}
        />

        <div>
          <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E] mb-1.5">
            <GeometricMotif />
            <span>{lang === 'ar' ? 'ملف العميل' : 'Customer Hub'}</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#33201B]">
            {lang === 'ar' ? 'حساب العميل وسجل الطلبات' : 'Customer Account & Order History'}
          </h1>
        </div>

        {/* Auth & Order History Backend Status Transparency */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#FBF4E6] border border-[#B38B4D]/50 flex items-start gap-3.5">
          <Info className="w-5 h-5 text-[#7A1C2E] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5 text-sm text-[#6B4811]">
            <h2 className="font-bold text-[#33201B]">
              {authReady
                ? lang === 'ar'
                  ? 'خدمة تسجيل الدخول مفعّلة'
                  : 'Authentication Service Active'
                : lang === 'ar'
                  ? 'نظام تسجيل الدخول وسجل الطلبات بانتظار الربط الخادمي'
                  : 'Customer Login & Cloud Order History Require Backend Configuration'}
            </h2>
            <p className="leading-relaxed text-xs sm:text-sm">
              {authReady
                ? lang === 'ar'
                  ? 'يمكنك تسجيل الدخول ومتابعة طلباتك المسجلة.'
                  : 'Sign in to access your verified order history and profile.'
                : lang === 'ar'
                  ? 'لم يتم ربط خادم المصادقة (VITE_AUTH_API_URL) أو قاعدة بيانات الطلبات (VITE_ORDERS_API_URL) بعد؛ لذا لا نعرض بيانات دخول وهمية. يمكنك التسوق كضيف وحفظ المفضلة وبيانات التوصيل محلياً أدناه.'
                  : 'Because no authentication server (VITE_AUTH_API_URL) or order database (VITE_ORDERS_API_URL) is currently connected, account registration and login are paused rather than simulated. You can still shop seamlessly as a guest and save delivery defaults locally below.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Local Profile Draft */}
          <form
            onSubmit={handleSaveProfileDraft}
            className="lg:col-span-7 bg-white border border-[#33201B]/12 rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center gap-2.5">
              <UserCheck className="w-5 h-5 text-[#7A1C2E]" aria-hidden="true" />
              <h2 className="font-editorial text-2xl font-bold text-[#33201B]">
                {lang === 'ar'
                  ? 'بيانات التواصل المحفوظة لتسريع الطلب'
                  : 'Saved Contact & Delivery Defaults'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="acc-name"
                  className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                >
                  {lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                </label>
                <input
                  id="acc-name"
                  type="text"
                  value={customerInfo.customerName}
                  onChange={(e) =>
                    setCustomerInfo({ ...customerInfo, customerName: e.target.value })
                  }
                  className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="acc-phone"
                  className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                >
                  {lang === 'ar' ? 'رقم الهاتف / الواتساب' : 'Phone / WhatsApp'}
                </label>
                <input
                  id="acc-phone"
                  type="tel"
                  dir="ltr"
                  value={customerInfo.customerPhone}
                  onChange={(e) =>
                    setCustomerInfo({ ...customerInfo, customerPhone: e.target.value })
                  }
                  className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="acc-email"
                  className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                >
                  {lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                </label>
                <input
                  id="acc-email"
                  type="email"
                  dir="ltr"
                  value={customerInfo.customerEmail}
                  onChange={(e) =>
                    setCustomerInfo({ ...customerInfo, customerEmail: e.target.value })
                  }
                  className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="acc-area"
                  className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                >
                  {lang === 'ar' ? 'المنطقة الافتراضية' : 'Default Area'}
                </label>
                <input
                  id="acc-area"
                  type="text"
                  value={customerInfo.deliveryArea}
                  onChange={(e) =>
                    setCustomerInfo({ ...customerInfo, deliveryArea: e.target.value })
                  }
                  className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="acc-address"
                  className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                >
                  {lang === 'ar' ? 'العنوان الافتراضي للتوصيل' : 'Default Street Address'}
                </label>
                <input
                  id="acc-address"
                  type="text"
                  value={customerInfo.deliveryAddress}
                  onChange={(e) =>
                    setCustomerInfo({ ...customerInfo, deliveryAddress: e.target.value })
                  }
                  className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="min-h-11 px-6 py-2.5 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              {savedFeedback && <Check className="w-4 h-4" />}
              <span>
                {savedFeedback
                  ? lang === 'ar'
                    ? 'تم الحفظ'
                    : 'Saved Locally'
                  : lang === 'ar'
                    ? 'حفظ التفضيلات محلياً'
                    : 'Save Preferences Locally'}
              </span>
            </button>
          </form>

          {/* Local Activity & Shortcuts */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-[#33201B]/12 rounded-2xl p-6 space-y-4">
              <h2 className="font-editorial text-xl font-bold text-[#33201B]">
                {lang === 'ar' ? 'ملخص نشاطك المحلي' : 'Your Session Summary'}
              </h2>
              <div className="grid grid-cols-2 gap-3 text-center">
                <Link
                  to={ROUTES.cart}
                  className="p-4 rounded-xl bg-[#FAF6F0] border border-[#33201B]/12 hover:border-[#7A1C2E] transition-colors"
                >
                  <span className="block text-2xl font-bold text-[#7A1C2E] tabular-nums">
                    {totalCartUnits}
                  </span>
                  <span className="text-xs font-semibold text-[#5D4C46]">
                    {lang === 'ar' ? 'في سلة التسوق' : 'Items in Cart'}
                  </span>
                </Link>
                <Link
                  to={ROUTES.wishlist}
                  className="p-4 rounded-xl bg-[#FAF6F0] border border-[#33201B]/12 hover:border-[#7A1C2E] transition-colors"
                >
                  <span className="block text-2xl font-bold text-[#7A1C2E] tabular-nums">
                    {wishlistIds.length}
                  </span>
                  <span className="text-xs font-semibold text-[#5D4C46]">
                    {lang === 'ar' ? 'في المفضلة' : 'Saved Wishlist'}
                  </span>
                </Link>
              </div>
            </div>

            <div className="bg-white border border-[#33201B]/12 rounded-2xl p-6 space-y-3">
              <h2 className="font-editorial text-xl font-bold text-[#33201B]">
                {lang === 'ar' ? 'سجل الطلبات' : 'Order History'}
              </h2>
              <p className="text-xs sm:text-sm text-[#5D4C46] leading-relaxed">
                {capabilities.orderManagement
                  ? lang === 'ar'
                    ? 'يمكنك متابعة طلباتك من صفحة تتبع الطلب.'
                    : 'Track your confirmed orders in the Order Tracking page.'
                  : lang === 'ar'
                    ? 'لا يتوفر سجل طلبات سحابي قبل ربط قاعدة بيانات الطلبات. لمتابعة طلب حالي أرسلته عبر الواتساب، استخدم صفحة تتبع الطلب.'
                    : 'Cloud order history is awaiting OMS backend wiring. If you submitted an inquiry via WhatsApp, use Order Tracking to follow up directly.'}
              </p>
              <Link
                to={ROUTES.orderTracking}
                className="min-h-10 px-4 py-2 rounded-md border border-[#7A1C2E] text-[#7A1C2E] hover:bg-[#7A1C2E] hover:text-white text-xs sm:text-sm font-semibold inline-flex items-center transition-colors"
              >
                {lang === 'ar' ? 'الذهاب إلى تتبع الطلب' : 'Go to Order Tracking'}
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
