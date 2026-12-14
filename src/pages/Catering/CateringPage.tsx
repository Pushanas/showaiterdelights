import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { GeometricMotif } from '../../components/GeometricMotif';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { BRAND_CONFIG } from '../../config/brand';
import { ROUTES } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { getCopy } from '../../data/i18n';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { submitCateringRequest } from '../../services/inquiryService';
import type { CateringFormData } from '../../types';

const INITIAL_FORM: CateringFormData = {
  clientType: 'individual',
  serviceTeam: 'any',
  name: '',
  phone: '',
  email: '',
  occasion: '',
  eventDate: '',
  attendees: '',
  location: '',
  notes: '',
};

export function CateringPage() {
  const { lang, pushToast } = useStore();
  const t = getCopy(lang);
  const [form, setForm] = useState<CateringFormData>(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [serverStatus, setServerStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [preparedSummary, setPreparedSummary] = useState('');
  const [copied, setCopied] = useState(false);

  const todayISO = new Date().toISOString().split('T')[0];

  useDocumentMeta({
    title:
      lang === 'ar'
        ? 'الضيافة والتموين للفعاليات | شويطر ديلايتس'
        : 'Catering & Hospitality Services | Showaiter Delights',
    description:
      lang === 'ar'
        ? 'اطلب خدمة الضيافة والتموين للفعاليات، الأعراس، والاجتماعات المؤسسية في البحرين من شويطر ديلايتس.'
        : 'Request bespoke Showaiter Delights catering for corporate meetings, weddings, and private receptions across Bahrain.',
    lang,
    canonicalPath: ROUTES.catering,
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setServerStatus('idle');
    setCopied(false);

    const attendeesNum = Number(form.attendees);
    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.email.trim() ||
      !form.occasion.trim() ||
      !form.eventDate ||
      !form.location.trim()
    ) {
      setErrorMsg(t.catering.errors.required);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMsg(t.catering.errors.email);
      return;
    }

    if (form.eventDate < todayISO) {
      setErrorMsg(t.catering.errors.date);
      return;
    }

    if (!Number.isFinite(attendeesNum) || attendeesNum < 1) {
      setErrorMsg(t.catering.errors.attendees);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitCateringRequest(form, lang);
      if (result.status === 'submitted') {
        setServerStatus('success');
        setForm(INITIAL_FORM);
        setPreparedSummary('');
        pushToast({ type: 'success', message: t.catering.serverSuccess });
      } else {
        setPreparedSummary(result.summary);
        pushToast({
          type: 'info',
          message:
            lang === 'ar'
              ? 'ملخص التموين جاهز للإرسال عبر القنوات الرسمية'
              : 'Catering summary prepared for official dispatch',
        });
      }
    } catch {
      setServerStatus('error');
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
      // Ignore clipboard permissions
    }
  };

  const whatsappUrl = preparedSummary
    ? `https://wa.me/${BRAND_CONFIG.sweetsWhatsapp}?text=${encodeURIComponent(preparedSummary)}`
    : '#';

  const mailtoUrl = preparedSummary
    ? `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(
        `Showaiter Delights Catering — ${form.occasion} (${form.eventDate})`,
      )}&body=${encodeURIComponent(preparedSummary)}`
    : '#';

  return (
    <div className="py-10 sm:py-14 bg-[#FAF6F0]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 space-y-8">
        <Breadcrumbs
          lang={lang}
          items={[
            { label: lang === 'ar' ? 'الرئيسية' : 'Home', to: ROUTES.home },
            { label: lang === 'ar' ? 'الضيافة والتموين' : 'Catering' },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E] mb-2">
                <GeometricMotif />
                <span>{t.catering.kicker}</span>
              </div>
              <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#33201B] mb-3 text-balance">
                {t.catering.title}
              </h1>
              <p className="text-[#5D4C46] text-base leading-relaxed">{t.catering.desc}</p>
            </div>

            <ol className="space-y-3.5">
              {t.catering.steps.map((step) => (
                <li
                  key={step.num}
                  className="p-4 bg-white border border-[#33201B]/12 rounded-xl flex items-start gap-4"
                >
                  <span className="w-9 h-9 rounded-full bg-[#F5E6E9] text-[#7A1C2E] text-xs font-bold inline-flex items-center justify-center shrink-0 tabular-nums">
                    {step.num}
                  </span>
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-[#33201B] mb-0.5">
                      {step.title}
                    </h2>
                    <p className="text-sm text-[#5D4C46]">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <a
              href={BRAND_CONFIG.cateringUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A1C2E] hover:underline"
            >
              <span>
                {lang === 'ar'
                  ? 'صفحة خدمات الضيافة على الموقع الرسمي'
                  : 'Official Showaiter Delights Catering Page'}
              </span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#33201B]/12 rounded-2xl p-6 sm:p-8 shadow-[0_10px_30px_rgba(35,22,19,0.05)]">
            <h2 className="font-editorial text-2xl font-bold text-[#33201B] mb-1">
              {t.catering.formTitle}
            </h2>
            <p className="text-sm text-[#5D4C46] mb-6">{t.catering.formSubtitle}</p>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cat-client-type"
                    className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                  >
                    {t.catering.fields.clientType}
                  </label>
                  <select
                    id="cat-client-type"
                    value={form.clientType}
                    onChange={(e) =>
                      setForm({ ...form, clientType: e.target.value as 'individual' | 'corporate' })
                    }
                    className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                  >
                    <option value="individual">{t.catering.fields.individual}</option>
                    <option value="corporate">{t.catering.fields.corporate}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cat-service-team"
                    className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                  >
                    {t.catering.fields.serviceTeam}
                  </label>
                  <select
                    id="cat-service-team"
                    value={form.serviceTeam}
                    onChange={(e) =>
                      setForm({ ...form, serviceTeam: e.target.value as 'any' | 'female' | 'male' })
                    }
                    className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                  >
                    <option value="any">{t.catering.fields.teamAny}</option>
                    <option value="female">{t.catering.fields.teamFemale}</option>
                    <option value="male">{t.catering.fields.teamMale}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cat-name"
                    className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                  >
                    {t.catering.fields.name}
                  </label>
                  <input
                    id="cat-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cat-phone"
                    className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                  >
                    {t.catering.fields.phone}
                  </label>
                  <input
                    id="cat-phone"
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
                    htmlFor="cat-email"
                    className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                  >
                    {t.catering.fields.email}
                  </label>
                  <input
                    id="cat-email"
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
                    htmlFor="cat-occasion"
                    className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                  >
                    {t.catering.fields.occasion}
                  </label>
                  <input
                    id="cat-occasion"
                    type="text"
                    required
                    placeholder={t.catering.fields.occasionPlaceholder}
                    value={form.occasion}
                    onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                    className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cat-date"
                    className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                  >
                    {t.catering.fields.date}
                  </label>
                  <input
                    id="cat-date"
                    type="date"
                    min={todayISO}
                    required
                    value={form.eventDate}
                    onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                    className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cat-attendees"
                    className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                  >
                    {t.catering.fields.attendees}
                  </label>
                  <input
                    id="cat-attendees"
                    type="number"
                    min={1}
                    required
                    placeholder="50"
                    value={form.attendees}
                    onChange={(e) => setForm({ ...form, attendees: e.target.value })}
                    className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm tabular-nums focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="cat-location"
                    className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                  >
                    {t.catering.fields.location}
                  </label>
                  <input
                    id="cat-location"
                    type="text"
                    required
                    placeholder={t.catering.fields.locationPlaceholder}
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full min-h-11 px-3.5 py-2 rounded-md border border-[#33201B]/15 bg-[#FAF6F0] text-sm focus:bg-white focus:border-[#7A1C2E] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="cat-notes"
                    className="block text-xs sm:text-sm font-semibold text-[#33201B] mb-1.5"
                  >
                    {t.catering.fields.notes}
                  </label>
                  <textarea
                    id="cat-notes"
                    rows={3}
                    placeholder={t.catering.fields.notesPlaceholder}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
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

              {serverStatus === 'success' && (
                <div
                  role="status"
                  className="p-3.5 rounded-md bg-[#EBF5EE] border border-[#1E5A3E]/30 text-sm text-[#1E5A3E] font-medium"
                >
                  {t.catering.serverSuccess}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-12 px-5 py-3 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] disabled:opacity-60 text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
              >
                {submitting ? t.catering.submitting : t.catering.submit}
              </button>
            </form>

            {preparedSummary && (
              <div
                className="mt-5 p-4 rounded-xl bg-[#FBF4E6] border border-[#B38B4D]/50 space-y-3"
                role="status"
              >
                <p className="text-sm text-[#6B4811] leading-relaxed">
                  {serverStatus === 'error' ? t.catering.serverError : t.catering.dispatchNote}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-10 px-4 py-2 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{t.catering.sendWhatsapp}</span>
                  </a>
                  <a
                    href={mailtoUrl}
                    className="min-h-10 px-4 py-2 rounded-md border border-[#7A1C2E] text-[#7A1C2E] hover:bg-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{t.catering.sendEmail}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="min-h-10 px-4 py-2 rounded-md border border-[#33201B]/20 bg-white text-[#231613] hover:border-[#7A1C2E] text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-[#1E5A3E]" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? t.catering.copied : t.catering.copySummary}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
