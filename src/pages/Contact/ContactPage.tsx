import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { GeometricMotif } from '../../components/GeometricMotif';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { BRAND_CONFIG } from '../../config/brand';
import { ROUTES } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { getCopy } from '../../data/i18n';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { submitContactRequest } from '../../services/inquiryService';
import type { ContactFormData } from '../../types';

const INITIAL_CONTACT: ContactFormData = {
  name: '',
  phone: '',
  email: '',
  topic: 'general',
  message: '',
};

export function ContactPage() {
  const { lang, pushToast } = useStore();
  const t = getCopy(lang);
  const [form, setForm] = useState<ContactFormData>(INITIAL_CONTACT);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedOk, setSubmittedOk] = useState(false);
  const [preparedSummary, setPreparedSummary] = useState('');
  const [copied, setCopied] = useState(false);

  useDocumentMeta({
    title:
      lang === 'ar'
        ? 'تواصل معنا | شويطر ديلايتس'
        : 'Contact Us | Showaiter Delights',
    description:
      lang === 'ar'
        ? 'تواصل مع خدمة عملاء شويطر ديلايتس لطلبات الحلويات والكافيه والهدايا في البحرين.'
        : 'Contact Showaiter Delights store, Showaiter Café, or customer service via WhatsApp, email, or our inquiry form.',
    lang,
    canonicalPath: ROUTES.contact,
  });

  const socialItems = [
    { name: 'Instagram — Showaiter Delights', handle: '@showaiterdelights', href: BRAND_CONFIG.socials.instagram },
    { name: 'Instagram — Showaiter Café', handle: '@showaiter.cafe', href: BRAND_CONFIG.socials.instagramCafe },
    { name: 'TikTok', handle: '@showaiterdelights', href: BRAND_CONFIG.socials.tiktok },
    { name: 'Snapchat', handle: lang === 'ar' ? 'الحساب الرسمي' : 'Official Account', href: BRAND_CONFIG.socials.snapchat },
    { name: 'Linktree', handle: lang === 'ar' ? 'دليل الروابط والفروع' : 'Official Links & Branches', href: BRAND_CONFIG.linktreeUrl },
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmittedOk(false);
    setPreparedSummary('');

    if (!form.name.trim() || !form.phone.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMsg(
        lang === 'ar'
          ? 'يرجى استكمال الاسم ورقم التواصل والبريد والرسالة.'
          : 'Please complete your name, phone, email, and message.',
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMsg(t.catering.errors.email);
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitContactRequest(form, lang);
      if (res.status === 'submitted') {
        setSubmittedOk(true);
        setForm(INITIAL_CONTACT);
        pushToast({
          type: 'success',
          message: lang === 'ar' ? 'تم إرسال رسالتك بنجاح' : 'Your inquiry has been sent',
        });
      } else {
        setPreparedSummary(res.summary);
      }
    } catch {
      setErrorMsg(
        lang === 'ar'
          ? 'تعذر الإرسال عبر الخادم؛ يمكنك استخدام الواتساب أو البريد الرسمي أدناه.'
          : 'Unable to send to server right now. Use official WhatsApp or Email below.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  return (
    <div className="py-10 sm:py-14 bg-[#FAF6F0]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 space-y-10">
        <Breadcrumbs
          lang={lang}
          items={[
            { label: lang === 'ar' ? 'الرئيسية' : 'Home', to: ROUTES.home },
            { label: lang === 'ar' ? 'تواصل معنا' : 'Contact' },
          ]}
        />

        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E]">
            <GeometricMotif />
            <span>{t.contact.kicker}</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#33201B]">
            {t.contact.title}
          </h1>
          <p className="text-[#5D4C46] text-base leading-relaxed">{t.contact.desc}</p>
        </div>

        {/* Direct Official Channels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <a
            href={`https://wa.me/${BRAND_CONFIG.sweetsWhatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-2xl border border-[#33201B]/12 bg-white hover:border-[#7A1C2E] transition-colors flex flex-col justify-between gap-2"
          >
            <span className="text-xs font-medium text-[#5D4C46]">{t.contact.sweetsTitle}</span>
            <strong dir="ltr" className="text-xl font-bold text-[#33201B] text-start tabular-nums">
              {BRAND_CONFIG.sweetsPhoneDisplay}
            </strong>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A1C2E] mt-1">
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{t.contact.whatsappAction}</span>
            </span>
          </a>

          <a
            href={`https://wa.me/${BRAND_CONFIG.cafeWhatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-2xl border border-[#33201B]/12 bg-white hover:border-[#7A1C2E] transition-colors flex flex-col justify-between gap-2"
          >
            <span className="text-xs font-medium text-[#5D4C46]">{t.contact.cafeTitle}</span>
            <strong dir="ltr" className="text-xl font-bold text-[#33201B] text-start tabular-nums">
              {BRAND_CONFIG.cafePhoneDisplay}
            </strong>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A1C2E] mt-1">
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{t.contact.whatsappAction}</span>
            </span>
          </a>

          <a
            href={`mailto:${BRAND_CONFIG.email}`}
            className="p-6 rounded-2xl border border-[#33201B]/12 bg-white hover:border-[#7A1C2E] transition-colors flex flex-col justify-between gap-2"
          >
            <span className="text-xs font-medium text-[#5D4C46]">{t.contact.emailTitle}</span>
            <strong dir="ltr" className="text-base sm:text-lg font-bold text-[#33201B] text-start break-all">
              {BRAND_CONFIG.email}
            </strong>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A1C2E] mt-1">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{t.contact.emailAction}</span>
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Validated Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white border border-[#33201B]/12 rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <h2 className="font-editorial text-2xl font-bold text-[#33201B]">
              {lang === 'ar' ? 'نموذج المراسلة السريع' : 'Send an Inquiry'}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="cnt-name"
                  className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                >
                  {lang === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
                </label>
                <input
                  id="cnt-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cnt-phone"
                  className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                >
                  {lang === 'ar' ? 'رقم الهاتف / الواتساب *' : 'Phone / WhatsApp *'}
                </label>
                <input
                  id="cnt-phone"
                  type="tel"
                  dir="ltr"
                  required
                  placeholder="+973 ..."
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cnt-email"
                  className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                >
                  {lang === 'ar' ? 'البريد الإلكتروني *' : 'Email Address *'}
                </label>
                <input
                  id="cnt-email"
                  type="email"
                  dir="ltr"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cnt-topic"
                  className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                >
                  {lang === 'ar' ? 'موضوع الرسالة' : 'Topic'}
                </label>
                <select
                  id="cnt-topic"
                  value={form.topic}
                  onChange={(e) =>
                    setForm({ ...form, topic: e.target.value as ContactFormData['topic'] })
                  }
                  className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                >
                  <option value="general">{lang === 'ar' ? 'استفسار عام' : 'General Inquiry'}</option>
                  <option value="order">{lang === 'ar' ? 'متابعة طلب' : 'Order Follow-up'}</option>
                  <option value="gifting">{lang === 'ar' ? 'هدايا وشركات' : 'Corporate & Gifting'}</option>
                  <option value="cafe">{lang === 'ar' ? 'شويطر كافيه' : 'Showaiter Café'}</option>
                  <option value="branches">{lang === 'ar' ? 'الفروع وساعات العمل' : 'Branches & Hours'}</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="cnt-msg"
                  className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                >
                  {lang === 'ar' ? 'نص الرسالة *' : 'Message *'}
                </label>
                <textarea
                  id="cnt-msg"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                />
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-3.5 rounded-md bg-[#F5E6E9] border border-[#7A1C2E]/30 text-sm text-[#58111F] font-medium"
              >
                {errorMsg}
              </div>
            )}

            {submittedOk && (
              <div
                role="status"
                className="p-3.5 rounded-md bg-[#EBF5EE] border border-[#1E5A3E]/30 text-sm text-[#1E5A3E] font-medium"
              >
                {lang === 'ar'
                  ? 'تم استلام رسالتك وسيتواصل معك الفريق قريباً.'
                  : 'Your message was received. Our team will respond shortly.'}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-12 px-5 py-3 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
            >
              {submitting
                ? lang === 'ar'
                  ? 'جاري التحضير...'
                  : 'Preparing...'
                : lang === 'ar'
                  ? 'تجهيز وإرسال الرسالة'
                  : 'Prepare & Send Inquiry'}
            </button>

            {preparedSummary && (
              <div
                role="status"
                className="p-4 rounded-xl bg-[#FBF4E6] border border-[#B38B4D]/50 space-y-3"
              >
                <p className="text-xs sm:text-sm text-[#6B4811] leading-relaxed">
                  {lang === 'ar'
                    ? 'تم تنسيق رسالتك! لحين ربط نموذج الإرسال الخادمي، أرسلها مباشرة عبر البريد أو الواتساب الرسمي:'
                    : 'Your message is ready! Dispatch directly via our official WhatsApp or Email below:'}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={`https://wa.me/${BRAND_CONFIG.sweetsWhatsapp}?text=${encodeURIComponent(
                      preparedSummary,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-10 px-4 py-2 rounded-md bg-[#7A1C2E] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.contact.whatsappAction}</span>
                  </a>
                  <a
                    href={`mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(
                      `Showaiter Delights Contact — ${form.name}`,
                    )}&body=${encodeURIComponent(preparedSummary)}`}
                    className="min-h-10 px-4 py-2 rounded-md border border-[#7A1C2E] text-[#7A1C2E] text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{t.contact.emailAction}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="min-h-10 px-4 py-2 rounded-md border border-[#33201B]/20 bg-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-[#1E5A3E]" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? t.catering.copied : t.catering.copySummary}</span>
                  </button>
                </div>
              </div>
            )}
          </form>

          {/* Official Social Accounts */}
          <aside className="lg:col-span-5 bg-white border border-[#33201B]/12 rounded-2xl p-6 space-y-4">
            <h2 className="font-editorial text-xl font-bold text-[#33201B]">
              {t.contact.socialsHeading}
            </h2>
            <div className="space-y-2.5">
              {socialItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl border border-[#33201B]/12 bg-[#FAF6F0] hover:border-[#7A1C2E] transition-colors flex flex-col gap-0.5"
                >
                  <span className="text-xs font-bold text-[#7A1C2E]">{item.name}</span>
                  <span className="text-xs text-[#5D4C46]">{item.handle}</span>
                </a>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
