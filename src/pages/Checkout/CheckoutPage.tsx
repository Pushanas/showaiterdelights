import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Lock,
  MessageCircle,
  ShoppingBag,
  ShieldAlert,
} from 'lucide-react';
import { GeometricMotif } from '../../components/GeometricMotif';
import { SafeImage } from '../../components/SafeImage';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { EmptyState } from '../../components/ui/EmptyState';
import { getBackendCapabilities } from '../../config/brand';
import { ROUTES } from '../../config/routes';
import { getCartLineKey, useStore } from '../../contexts/StoreContext';
import { BRANCHES } from '../../data/branches';
import { PRODUCTS } from '../../data/catalog';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { getProductEffectivePrice } from '../../services/catalogService';
import {
  calculateCartTotals,
  submitOrderInquiry,
  type OrderSubmissionResult,
} from '../../services/orderService';
import type { FulfillmentType } from '../../types';
import { buildWhatsappOrderLink, formatBHD } from '../../utils/whatsapp';

export function CheckoutPage() {
  const { lang, cart, customerInfo, setCustomerInfo, pushToast } = useStore();
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<OrderSubmissionResult | null>(null);

  const capabilities = getBackendCapabilities();
  const totals = calculateCartTotals(cart);

  useDocumentMeta({
    title:
      lang === 'ar'
        ? 'إتمام الطلب | متجر شويطر ديلايتس'
        : 'Checkout | Showaiter Delights',
    description:
      lang === 'ar'
        ? 'أكمل بيانات التواصل والاستلام أو التوصيل لتأكيد طلبك مع فريق شويطر ديلايتس.'
        : 'Enter your contact and pickup or delivery details to confirm your Showaiter Delights order.',
    lang,
    canonicalPath: ROUTES.checkout,
  });

  const quickGiftNotes =
    lang === 'ar'
      ? [
          'تغليف سفر محكم ومناسب للهدايا',
          'إهداء خاص: ديوانية / مناسبة',
          'تغليف هدية فاخرة',
          'إهداء: عيدكم مبارك',
        ]
      : [
          'Travel-sealed gift packaging',
          'Diwaniya / Reception gift note',
          'Luxury gift wrapping',
          'Gift note: Eid Mubarak',
        ];

  const kuwaitAreas =
    lang === 'ar'
      ? ['الكويت — العاصمة', 'الكويت — حولي / السالمية', 'الكويت — الفروانية', 'الكويت — الأحمدي', 'الكويت — الجهراء', 'الكويت — مبارك الكبير']
      : ['Kuwait City', 'Hawalli / Salmiya', 'Farwaniya', 'Ahmadi', 'Jahra', 'Mubarak Al-Kabeer'];

  const handleApplyNotePreset = (preset: string) => {
    const trimmed = customerInfo.note.trim();
    if (trimmed.includes(preset)) return;
    setCustomerInfo({
      ...customerInfo,
      note: trimmed ? `${trimmed} · ${preset}` : preset,
    });
  };

  const handleCheckoutSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!customerInfo.customerName.trim() || !customerInfo.customerPhone.trim()) {
      const msg =
        lang === 'ar'
          ? 'يرجى إدخال الاسم الكامل ورقم الهاتف / الواتساب.'
          : 'Please enter your full name and phone / WhatsApp number.';
      setErrorMsg(msg);
      return;
    }

    if (
      customerInfo.customerEmail.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerInfo.customerEmail.trim())
    ) {
      setErrorMsg(
        lang === 'ar'
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.',
      );
      return;
    }

    if (
      (customerInfo.fulfillment === 'delivery' || customerInfo.fulfillment === 'gcc_kuwait') &&
      !customerInfo.deliveryArea.trim()
    ) {
      setErrorMsg(
        customerInfo.fulfillment === 'gcc_kuwait'
          ? lang === 'ar'
            ? 'يرجى تحديد المدينة أو المحافظة (مثل الكويت — السالمية أو المدينة الخليجية).'
            : 'Please select or enter your destination city/governorate (e.g. Kuwait — Salmiya).'
          : lang === 'ar'
            ? 'يرجى تحديد المنطقة أو العنوان المطلوب للتوصيل.'
            : 'Please enter your delivery area in Bahrain.',
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitOrderInquiry(cart, customerInfo, lang, 'sweets');
      setSubmissionResult(res);
      pushToast({
        type: 'success',
        message:
          res.mode === 'backend'
            ? lang === 'ar'
              ? 'تم تسجيل الطلب في النظام بنجاح'
              : 'Order submitted successfully'
            : lang === 'ar'
              ? 'تم تجهيز ملخص الطلب للتأكيد المباشر'
              : 'Order inquiry prepared for direct confirmation',
      });
    } catch {
      setErrorMsg(
        lang === 'ar'
          ? 'تعذر الاتصال بخادم الطلبات حالياً؛ يمكنك إرسال الطلب عبر الواتساب الرسمي أدناه.'
          : 'Could not reach the order server right now. Please dispatch via official WhatsApp below.',
      );
      setSubmissionResult({
        mode: 'whatsapp_inquiry',
        whatsappUrl: buildWhatsappOrderLink(cart, customerInfo, lang, 'sweets'),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-10 sm:py-14 bg-[#FAF6F0]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 space-y-8">
        <Breadcrumbs
          lang={lang}
          items={[
            { label: lang === 'ar' ? 'الرئيسية' : 'Home', to: ROUTES.home },
            { label: lang === 'ar' ? 'سلة التسوق' : 'Cart', to: ROUTES.cart },
            { label: lang === 'ar' ? 'إتمام الطلب' : 'Checkout' },
          ]}
        />

        <div>
          <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E] mb-1.5">
            <GeometricMotif />
            <span>{lang === 'ar' ? 'خطوة التأكيد الآمنة' : 'Order Confirmation'}</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#33201B]">
            {lang === 'ar' ? 'إتمام وتأكيد الطلب' : 'Checkout & Order Confirmation'}
          </h1>
        </div>

        {cart.length > 0 && (
          <nav
            aria-label={lang === 'ar' ? 'مراحل الطلب' : 'Order steps'}
            className="grid grid-cols-3 gap-2 sm:gap-4 bg-white border border-[#33201B]/12 rounded-xl p-3 sm:p-4 text-xs sm:text-sm"
          >
            <Link to={ROUTES.cart} className="flex items-center gap-2 font-medium text-[#1E5A3E]">
              <span className="w-6 h-6 rounded-full bg-[#1E5A3E] text-white text-xs font-bold inline-flex items-center justify-center shrink-0">
                ✓
              </span>
              <span className="truncate">{lang === 'ar' ? 'مراجعة السلة' : 'Review Cart'}</span>
            </Link>
            <div className="flex items-center gap-2 font-bold text-[#7A1C2E]">
              <span className="w-6 h-6 rounded-full bg-[#7A1C2E] text-white text-xs font-bold inline-flex items-center justify-center shrink-0 tabular-nums">
                2
              </span>
              <span className="truncate">{lang === 'ar' ? 'الاستلام والإهداء' : 'Delivery & Gift'}</span>
            </div>
            <div
              className={`flex items-center gap-2 ${
                submissionResult ? 'font-bold text-[#1E5A3E]' : 'font-medium text-[#5D4C46]'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0 tabular-nums ${
                  submissionResult ? 'bg-[#1E5A3E] text-white' : 'bg-[#F2EAE0] text-[#33201B]'
                }`}
              >
                {submissionResult ? '✓' : '3'}
              </span>
              <span className="truncate">{lang === 'ar' ? 'التأكيد المباشر' : 'Confirmation'}</span>
            </div>
          </nav>
        )}

        {cart.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="w-6 h-6" />}
            title={lang === 'ar' ? 'لا توجد منتجات لإتمام الطلب' : 'Your Cart is Empty'}
            description={
              lang === 'ar'
                ? 'أضف منتجات من المتجر أولاً للمتابعة إلى صفحة الدفع والتأكيد.'
                : 'Add sweets or gift boxes from the catalog before proceeding to checkout.'
            }
            actionLabel={lang === 'ar' ? 'تصفح المتجر' : 'Return to Shop'}
            actionTo={ROUTES.shop}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Column */}
            <form
              onSubmit={handleCheckoutSubmit}
              noValidate
              className="lg:col-span-7 space-y-6"
            >
              {/* 1. Customer Contact */}
              <section className="bg-white border border-[#33201B]/12 rounded-2xl p-6 space-y-4">
                <h2 className="font-editorial text-xl font-bold text-[#33201B]">
                  {lang === 'ar' ? '1. بيانات العميل' : '1. Customer Details'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="chk-name"
                      className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                    >
                      {lang === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      required
                      value={customerInfo.customerName}
                      onChange={(e) =>
                        setCustomerInfo({ ...customerInfo, customerName: e.target.value })
                      }
                      className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="chk-phone"
                      className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                    >
                      {lang === 'ar' ? 'رقم الهاتف / الواتساب *' : 'Phone / WhatsApp *'}
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      dir="ltr"
                      required
                      placeholder="+973 ..."
                      value={customerInfo.customerPhone}
                      onChange={(e) =>
                        setCustomerInfo({ ...customerInfo, customerPhone: e.target.value })
                      }
                      className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="chk-email"
                      className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                    >
                      {lang === 'ar'
                        ? 'البريد الإلكتروني (اختياري للمتابعة)'
                        : 'Email Address (optional)'}
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      dir="ltr"
                      placeholder="name@example.com"
                      value={customerInfo.customerEmail}
                      onChange={(e) =>
                        setCustomerInfo({ ...customerInfo, customerEmail: e.target.value })
                      }
                      className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                    />
                  </div>
                </div>
              </section>

              {/* 2. Delivery & Pickup Preferences */}
              <section className="bg-white border border-[#33201B]/12 rounded-2xl p-6 space-y-4">
                <h2 className="font-editorial text-xl font-bold text-[#33201B]">
                  {lang === 'ar' ? '2. طريقة الاستلام أو التوصيل' : '2. Pickup & Delivery'}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1 rounded-lg bg-[#FAF6F0] border border-[#33201B]/10">
                  {(['pickup', 'delivery', 'gcc_kuwait'] as FulfillmentType[]).map((mode) => {
                    const active = customerInfo.fulfillment === mode;
                    const label =
                      mode === 'pickup'
                        ? lang === 'ar'
                          ? 'استلام من الفرع (البحرين)'
                          : 'Branch Pickup'
                        : mode === 'delivery'
                          ? lang === 'ar'
                            ? 'التوصيل داخل البحرين'
                            : 'Bahrain Delivery'
                          : lang === 'ar'
                            ? 'الكويت ودول الخليج'
                            : 'Kuwait & GCC';
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() =>
                          setCustomerInfo({ ...customerInfo, fulfillment: mode })
                        }
                        className={`min-h-10 px-2.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#7A1C2E] text-white'
                            : 'text-[#5D4C46] hover:text-[#231613]'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                {customerInfo.fulfillment === 'pickup' ? (
                  <div>
                    <label
                      htmlFor="chk-branch"
                      className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                    >
                      {lang === 'ar' ? 'الفرع المختار للاستلام' : 'Preferred Pickup Branch'}
                    </label>
                    <select
                      id="chk-branch"
                      value={customerInfo.preferredBranch}
                      onChange={(e) =>
                        setCustomerInfo({ ...customerInfo, preferredBranch: e.target.value })
                      }
                      className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                    >
                      {BRANCHES.map((branch) => (
                        <option key={branch.id} value={branch.id}>
                          {lang === 'ar' ? branch.ar.name : branch.en.name}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {customerInfo.fulfillment === 'gcc_kuwait' && (
                      <div className="p-3.5 rounded-xl bg-[#FBF4E6] border border-[#B38B4D]/45 space-y-2">
                        <p className="text-xs font-semibold text-[#33201B]">
                          {lang === 'ar'
                            ? 'تنسيق طلبات الكويت ودول الخليج (هدايا السفر والديوانيات):'
                            : 'Kuwait & GCC Dispatch Coordination:'}
                        </p>
                        <p className="text-xs text-[#5D4C46] leading-relaxed">
                          {lang === 'ar'
                            ? 'اختر المحافظة أو اكتب المدينة الخليجية ليقوم فريقنا بتأكيد التغليف المحكم للسفر وخيارات التوصيل والتكلفة الفعلية عبر الواتساب.'
                            : 'Select a Kuwait governorate or enter any GCC destination—our concierge will confirm travel-sealed packaging and delivery coordination live via WhatsApp.'}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {kuwaitAreas.map((area) => {
                            const selected = customerInfo.deliveryArea === area;
                            return (
                              <button
                                key={area}
                                type="button"
                                onClick={() =>
                                  setCustomerInfo({ ...customerInfo, deliveryArea: area })
                                }
                                className={`px-2.5 py-1 rounded text-[11px] font-semibold border transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-[#7A1C2E] text-white border-[#7A1C2E]'
                                    : 'bg-white text-[#33201B] border-[#33201B]/15 hover:border-[#7A1C2E]'
                                }`}
                              >
                                {area}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="chk-area"
                          className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                        >
                          {customerInfo.fulfillment === 'gcc_kuwait'
                            ? lang === 'ar'
                              ? 'الدولة والمحافظة / المدينة *'
                              : 'Country & Governorate / City *'
                            : lang === 'ar'
                              ? 'المنطقة / المدينة *'
                              : 'Area / City *'}
                        </label>
                        <input
                          id="chk-area"
                          type="text"
                          placeholder={
                            customerInfo.fulfillment === 'gcc_kuwait'
                              ? lang === 'ar'
                                ? 'مثال: الكويت — السالمية / الرياض / دبي'
                                : 'e.g. Kuwait — Salmiya / Riyadh / Dubai'
                              : lang === 'ar'
                                ? 'المحرق، المنامة، الرفاع...'
                                : 'Muharraq, Manama, Riffa...'
                          }
                          value={customerInfo.deliveryArea}
                          onChange={(e) =>
                            setCustomerInfo({ ...customerInfo, deliveryArea: e.target.value })
                          }
                          className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="chk-window"
                          className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                        >
                          {customerInfo.fulfillment === 'gcc_kuwait'
                            ? lang === 'ar'
                              ? 'موعد السفر / المناسبة (اختياري)'
                              : 'Target Date / Occasion (optional)'
                            : lang === 'ar'
                              ? 'الوقت المفضل'
                              : 'Preferred Delivery Window'}
                        </label>
                        <input
                          id="chk-window"
                          type="text"
                          placeholder={
                            customerInfo.fulfillment === 'gcc_kuwait'
                              ? lang === 'ar'
                                ? 'مثال: غداً مساءً / قبل عطلة نهاية الأسبوع'
                                : 'e.g. Before Thursday / Evening arrival'
                              : lang === 'ar'
                                ? 'صباحاً / مساءً'
                                : 'Morning / Evening'
                          }
                          value={customerInfo.deliveryTimePreference}
                          onChange={(e) =>
                            setCustomerInfo({
                              ...customerInfo,
                              deliveryTimePreference: e.target.value,
                            })
                          }
                          className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="chk-address"
                          className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                        >
                          {customerInfo.fulfillment === 'gcc_kuwait'
                            ? lang === 'ar'
                              ? 'العنوان التفصيلي أو اسم المستلم / الديوانية'
                              : 'Detailed Address, Hotel, or Recipient Details'
                            : lang === 'ar'
                              ? 'العنوان التفصيلي (منزل / طريق / مجمع)'
                              : 'Street Address (Building / Road / Block)'}
                        </label>
                        <input
                          id="chk-address"
                          type="text"
                          value={customerInfo.deliveryAddress}
                          onChange={(e) =>
                            setCustomerInfo({
                              ...customerInfo,
                              deliveryAddress: e.target.value,
                            })
                          }
                          className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="chk-note"
                    className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                  >
                    {lang === 'ar'
                      ? 'ملاحظات الطلب أو بطاقة الإهداء'
                      : 'Gift Message & Special Notes'}
                  </label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {quickGiftNotes.map((preset) => {
                      const applied = customerInfo.note.includes(preset);
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handleApplyNotePreset(preset)}
                          className={`px-2.5 py-1 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                            applied
                              ? 'bg-[#7A1C2E] text-white border-[#7A1C2E]'
                              : 'bg-[#FAF6F0] text-[#5D4C46] border-[#33201B]/15 hover:border-[#7A1C2E]'
                          }`}
                        >
                          {applied ? '✓ ' : '+ '}
                          {preset}
                        </button>
                      );
                    })}
                  </div>
                  <textarea
                    id="chk-note"
                    rows={3}
                    value={customerInfo.note}
                    onChange={(e) =>
                      setCustomerInfo({ ...customerInfo, note: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                  />
                </div>
              </section>

              {/* 3. Payment Method Transparency */}
              <section className="bg-white border border-[#33201B]/12 rounded-2xl p-6 space-y-4">
                <h2 className="font-editorial text-xl font-bold text-[#33201B]">
                  {lang === 'ar' ? '3. آلية التأكيد والدفع' : '3. Confirmation & Payment Method'}
                </h2>

                <div className="p-4 rounded-xl bg-[#FAF6F0] border border-[#7A1C2E]/35 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#33201B]">
                      {lang === 'ar'
                        ? 'تأكيد الطلب مباشرة عبر فريق المتجر (واتساب)'
                        : 'Direct Store Confirmation Inquiry (WhatsApp)'}
                    </span>
                    <span className="text-xs font-semibold text-[#1E5A3E]">
                      {lang === 'ar' ? 'متاح ومفعّل' : 'Active'}
                    </span>
                  </div>
                  <p className="text-xs text-[#5D4C46] leading-relaxed">
                    {lang === 'ar'
                      ? 'يتم إرسال تفاصيل الأصناف والكميات إلى فريق المبيعات لتأكيد التوفر والفاتورة النهائية قبل ترتيب الدفع أو الاستلام.'
                      : 'Dispatches your itemized request to our store team to confirm live availability and final invoice before payment or pickup.'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF6F0]/60 border border-[#33201B]/12 flex items-start gap-3 opacity-85">
                  <Lock className="w-4 h-4 text-[#5D4C46] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-xs text-[#5D4C46] leading-relaxed">
                    <p className="font-semibold text-[#33201B] mb-0.5">
                      {lang === 'ar'
                        ? 'الدفع الإلكتروني بالبطاقات / BenefitPay (بانتظار ربط البوابة)'
                        : 'Online Card / BenefitPay Checkout (Awaiting Gateway Configuration)'}
                    </p>
                    <p>
                      {capabilities.paymentGateway
                        ? lang === 'ar'
                          ? 'بوابة الدفع متصلة.'
                          : 'Payment gateway configured.'
                        : lang === 'ar'
                          ? 'لم يتم ربط بوابة دفع إلكتروني حالياً، ولن يتم تحصيل أي مبلغ أو محاكاة عملية دفع عبر هذه الصفحة.'
                          : 'No live payment gateway is connected yet; this checkout prepares your verified order inquiry without simulating fake payments.'}
                    </p>
                  </div>
                </div>
              </section>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-4 rounded-xl bg-[#F5E6E9] border border-[#7A1C2E]/35 text-sm text-[#58111F] font-semibold flex items-center gap-2.5"
                >
                  <ShieldAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-12 px-6 py-3 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] disabled:opacity-60 text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
              >
                {submitting
                  ? lang === 'ar'
                    ? 'جاري تجهيز الطلب...'
                    : 'Preparing inquiry...'
                  : lang === 'ar'
                    ? 'مراجعة وتجهيز تأكيد الطلب'
                    : 'Review & Prepare Order Confirmation'}
              </button>

              {submissionResult && (
                <div
                  role="status"
                  className="p-5 sm:p-6 rounded-2xl bg-[#FBF4E6] border border-[#B38B4D]/55 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1E5A3E] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h3 className="font-editorial text-xl font-bold text-[#33201B]">
                        {submissionResult.mode === 'backend' && submissionResult.orderRecord
                          ? lang === 'ar'
                            ? `تم استلام طلبك #${submissionResult.orderRecord.orderId}`
                            : `Order #${submissionResult.orderRecord.orderId} Received`
                          : lang === 'ar'
                            ? 'ملخص الطلب جاهز للإرسال والتأكيد'
                            : 'Order Inquiry Ready for Confirmation'}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#6B4811] leading-relaxed">
                        {submissionResult.mode === 'backend'
                          ? lang === 'ar'
                            ? 'تم حفظ طلبك في نظام إدارة الطلبات وسيتواصل معك الفريق.'
                            : 'Your order was recorded in our order management system.'
                          : lang === 'ar'
                            ? 'اضغط على الزر أدناه لإرسال تفاصيل الطلب مباشرة إلى واتساب شويطر ديلايتس لتأكيد التوفر والفاتورة النهائية.'
                            : 'Click below to send your formatted order summary directly to Showaiter Delights WhatsApp for confirmation.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={submissionResult.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-11 px-5 py-2.5 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {lang === 'ar'
                          ? 'إرسال عبر واتساب المتجر (+973 3906 9363)'
                          : 'Send Store Order via WhatsApp (+973 3906 9363)'}
                      </span>
                    </a>
                    <a
                      href={buildWhatsappOrderLink(cart, customerInfo, lang, 'cafe')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-11 px-5 py-2.5 rounded-md border border-[#7A1C2E] text-[#7A1C2E] hover:bg-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {lang === 'ar'
                          ? 'إرسال عبر واتساب الكافيه (+973 3326 3933)'
                          : 'Send via Café WhatsApp (+973 3326 3933)'}
                      </span>
                    </a>
                  </div>
                </div>
              )}
            </form>

            {/* Sticky Order Summary Sidebar */}
            <aside className="lg:col-span-5 bg-white border border-[#33201B]/12 rounded-2xl p-6 space-y-4 lg:sticky lg:top-24">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-xl font-bold text-[#33201B]">
                  {lang === 'ar' ? 'ملخص الأصناف' : 'Order Items'}
                </h2>
                <Link
                  to={ROUTES.cart}
                  className="text-xs font-semibold text-[#7A1C2E] hover:underline"
                >
                  {lang === 'ar' ? 'تعديل السلة' : 'Edit Cart'}
                </Link>
              </div>

              <div className="space-y-3 max-h-[340px] overflow-y-auto pe-1">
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
                      className="flex items-center gap-3 py-2 border-b border-[#33201B]/8 last:border-b-0"
                    >
                      <SafeImage
                        src={product.image}
                        alt={info.alt}
                        className="w-12 h-12 rounded-lg object-cover bg-[#F2EAE0] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm font-bold text-[#33201B] truncate">
                          {info.name}
                        </p>
                        <p className="text-[11px] text-[#5D4C46]">
                          {variant
                            ? `${lang === 'ar' ? variant.ar.label : variant.en.label} · `
                            : ''}
                          × {entry.qty}
                        </p>
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-[#7A1C2E] tabular-nums shrink-0">
                        {unitPrice !== null
                          ? formatBHD(unitPrice * entry.qty, lang)
                          : lang === 'ar'
                            ? 'عند التأكيد'
                            : 'On inquiry'}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-[#33201B]/12 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#5D4C46]">
                    {lang === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}
                  </span>
                  <span className="font-bold text-[#33201B] tabular-nums">
                    {totals.pricedSubtotal > 0
                      ? formatBHD(totals.pricedSubtotal, lang)
                      : lang === 'ar'
                        ? 'عند التأكيد'
                        : 'On inquiry'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5D4C46]">
                    {lang === 'ar' ? 'التوصيل' : 'Delivery'}
                  </span>
                  <span className="text-xs text-[#5D4C46]">
                    {customerInfo.fulfillment === 'pickup'
                      ? lang === 'ar'
                        ? 'مجاني (استلام من الفرع)'
                        : 'Free (Branch Pickup)'
                      : lang === 'ar'
                        ? 'يُؤكَّد حسب المنطقة'
                        : 'Confirmed by area'}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#33201B]/10 text-base font-bold">
                  <span>{lang === 'ar' ? 'الإجمالي' : 'Total'}</span>
                  <span className="text-[#7A1C2E] tabular-nums">
                    {totals.totalBHD > 0
                      ? formatBHD(totals.totalBHD, lang)
                      : lang === 'ar'
                        ? 'يُؤكَّد عند المراجعة'
                        : 'Confirmed on review'}
                  </span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
