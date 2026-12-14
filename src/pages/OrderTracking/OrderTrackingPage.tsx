import { useState, type FormEvent } from 'react';
import { MessageCircle, PackageSearch, ShieldAlert } from 'lucide-react';
import { GeometricMotif } from '../../components/GeometricMotif';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { BRAND_CONFIG, getBackendCapabilities } from '../../config/brand';
import { ROUTES } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { lookupOrderByReference } from '../../services/orderService';
import type { OrderRecord } from '../../types';
import { formatBHD } from '../../utils/whatsapp';

export function OrderTrackingPage() {
  const { lang } = useStore();
  const [orderRef, setOrderRef] = useState('');
  const [contact, setContact] = useState('');
  const [loading, setLoading] = useState(false);
  const [orderResult, setOrderResult] = useState<OrderRecord | null>(null);
  const [statusNotice, setStatusNotice] = useState('');

  const capabilities = getBackendCapabilities();

  useDocumentMeta({
    title:
      lang === 'ar'
        ? 'تتبع الطلب | شويطر ديلايتس'
        : 'Track Your Order | Showaiter Delights',
    description:
      lang === 'ar'
        ? 'استعلم عن حالة طلبك لدى متجر شويطر ديلايتس في البحرين.'
        : 'Look up your Showaiter Delights order status or follow up directly with our store team.',
    lang,
    canonicalPath: ROUTES.orderTracking,
  });

  const handleTrackSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusNotice('');
    setOrderResult(null);

    if (!orderRef.trim() || !contact.trim()) {
      setStatusNotice(
        lang === 'ar'
          ? 'يرجى إدخال رقم الطلب ورقم الهاتف أو البريد المستخدم عند الطلب.'
          : 'Please enter both your order reference and phone or email.',
      );
      return;
    }

    if (!capabilities.orderManagement) {
      setStatusNotice(
        lang === 'ar'
          ? 'خدمة التتبع التلقائي بانتظار ربط نظام إدارة الطلبات (VITE_ORDERS_API_URL). يمكنك الاستعلام المباشر عبر الواتساب بالبيانات التي أدخلتها أدناه.'
          : 'Automated live tracking requires connecting the Order Management backend (VITE_ORDERS_API_URL). Use the verified WhatsApp inquiry button below to check status with our team.',
      );
      return;
    }

    setLoading(true);
    try {
      const record = await lookupOrderByReference(orderRef, contact);
      if (!record) {
        setStatusNotice(
          lang === 'ar'
            ? 'لم نجد طلباً مطابقاً لهذه البيانات.'
            : 'No matching order was found for those details.',
        );
      } else {
        setOrderResult(record);
      }
    } catch {
      setStatusNotice(
        lang === 'ar'
          ? 'تعذر الوصول إلى خدمة الطلبات حالياً.'
          : 'Unable to reach the order tracking service right now.',
      );
    } finally {
      setLoading(false);
    }
  };

  const whatsappLookupText =
    lang === 'ar'
      ? `السلام عليكم فريق شويطر ديلايتس، أود الاستفسار عن حالة الطلب رقم: ${orderRef || '(غير محدد)'} — بيانات التواصل: ${contact || '(غير محدد)'}`
      : `Hello Showaiter Delights Team, I would like to check the status of Order: ${orderRef || '(N/A)'} — Contact: ${contact || '(N/A)'}`;

  const whatsappLookupUrl = `https://wa.me/${BRAND_CONFIG.sweetsWhatsapp}?text=${encodeURIComponent(
    whatsappLookupText,
  )}`;

  return (
    <div className="py-10 sm:py-14 bg-[#FAF6F0]">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 space-y-8">
        <Breadcrumbs
          lang={lang}
          items={[
            { label: lang === 'ar' ? 'الرئيسية' : 'Home', to: ROUTES.home },
            { label: lang === 'ar' ? 'تتبع الطلب' : 'Order Tracking' },
          ]}
        />

        <div className="space-y-2">
          <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E]">
            <GeometricMotif />
            <span>{lang === 'ar' ? 'متابعة الطلبات' : 'Order Status'}</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#33201B]">
            {lang === 'ar' ? 'تتبع حالة طلبك' : 'Order Tracking'}
          </h1>
          <p className="text-sm sm:text-base text-[#5D4C46]">
            {lang === 'ar'
              ? 'أدخل رقم الطلب وبيانات التواصل للتحقق من الحالة أو الاستفسار مباشرة عبر خدمة العملاء.'
              : 'Enter your order reference and phone/email to look up your order or message customer support.'}
          </p>
        </div>

        <form
          onSubmit={handleTrackSubmit}
          noValidate
          className="bg-white border border-[#33201B]/12 rounded-2xl p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="trk-id"
                className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
              >
                {lang === 'ar' ? 'رقم الطلب المرجعي *' : 'Order Reference *'}
              </label>
              <input
                id="trk-id"
                type="text"
                dir="ltr"
                placeholder="e.g. SD-2026-1042"
                value={orderRef}
                onChange={(e) => setOrderRef(e.target.value)}
                className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="trk-contact"
                className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
              >
                {lang === 'ar' ? 'رقم الهاتف أو البريد *' : 'Phone or Email *'}
              </label>
              <input
                id="trk-contact"
                type="text"
                dir="ltr"
                placeholder="+973 ..."
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="min-h-11 px-6 py-2.5 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <PackageSearch className="w-4 h-4" aria-hidden="true" />
            <span>
              {loading
                ? lang === 'ar'
                  ? 'جاري التحقق...'
                  : 'Checking...'
                : lang === 'ar'
                  ? 'التحقق من حالة الطلب'
                  : 'Check Order Status'}
            </span>
          </button>

          {statusNotice && (
            <div
              role="status"
              className="p-4 rounded-xl bg-[#FBF4E6] border border-[#B38B4D]/45 text-xs sm:text-sm text-[#6B4811] space-y-3"
            >
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-[#7A1C2E] shrink-0 mt-0.5" />
                <p className="leading-relaxed">{statusNotice}</p>
              </div>
              <a
                href={whatsappLookupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-10 px-4 py-2 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>
                  {lang === 'ar'
                    ? 'الاستعلام عن الطلب عبر واتساب (+973 3906 9363)'
                    : 'Inquire via Official WhatsApp (+973 3906 9363)'}
                </span>
              </a>
            </div>
          )}

          {orderResult && (
            <div className="p-5 rounded-xl bg-[#EBF5EE] border border-[#1E5A3E]/30 space-y-2 text-sm">
              <p className="font-bold text-[#1E5A3E]">
                {lang === 'ar'
                  ? `الطلب #${orderResult.orderId} — الحالة: ${orderResult.orderStatus}`
                  : `Order #${orderResult.orderId} — Status: ${orderResult.orderStatus}`}
              </p>
              <p className="text-[#33201B] tabular-nums">
                {lang === 'ar' ? 'الإجمالي:' : 'Total:'} {formatBHD(orderResult.totalBHD, lang)}
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
