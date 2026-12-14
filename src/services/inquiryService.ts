import { BRAND_CONFIG } from '../config/brand';
import type { CateringFormData, ContactFormData, Language } from '../types';
import { buildCateringSummaryText } from '../utils/whatsapp';

export function buildContactSummaryText(data: ContactFormData, lang: Language): string {
  const topicLabels =
    lang === 'ar'
      ? {
          general: 'استفسار عام',
          order: 'متابعة طلب',
          gifting: 'هدايا وشركات',
          cafe: 'شويطر كافيه',
          branches: 'الفروع وساعات العمل',
        }
      : {
          general: 'General Inquiry',
          order: 'Order Follow-up',
          gifting: 'Corporate & Gifting',
          cafe: 'Showaiter Café',
          branches: 'Branches & Hours',
        };

  if (lang === 'en') {
    return [
      'Showaiter Delights — Contact Inquiry',
      `Topic: ${topicLabels[data.topic]}`,
      `Name: ${data.name}`,
      `Phone / WhatsApp: ${data.phone}`,
      `Email: ${data.email}`,
      `Message: ${data.message}`,
    ].join('\n');
  }

  return [
    'شويطر ديلايتس — رسالة تواصل من المتجر',
    `الموضوع: ${topicLabels[data.topic]}`,
    `الاسم: ${data.name}`,
    `الهاتف / واتساب: ${data.phone}`,
    `البريد الإلكتروني: ${data.email}`,
    `الرسالة: ${data.message}`,
  ].join('\n');
}

export async function submitCateringRequest(
  form: CateringFormData,
  lang: Language,
): Promise<{ status: 'submitted' | 'ready_for_dispatch'; summary: string }> {
  const summary = buildCateringSummaryText(form, lang);
  if (BRAND_CONFIG.integrations.cateringEndpoint) {
    const res = await fetch(BRAND_CONFIG.integrations.cateringEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...form, lang }),
    });
    if (!res.ok) throw new Error('Catering webhook error');
    return { status: 'submitted', summary };
  }
  return { status: 'ready_for_dispatch', summary };
}

export async function submitContactRequest(
  form: ContactFormData,
  lang: Language,
): Promise<{ status: 'submitted' | 'ready_for_dispatch'; summary: string }> {
  const summary = buildContactSummaryText(form, lang);
  if (BRAND_CONFIG.integrations.contactEndpoint) {
    const res = await fetch(BRAND_CONFIG.integrations.contactEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...form, lang }),
    });
    if (!res.ok) throw new Error('Contact webhook error');
    return { status: 'submitted', summary };
  }
  return { status: 'ready_for_dispatch', summary };
}
