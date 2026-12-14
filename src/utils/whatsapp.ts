import { BRAND_CONFIG } from '../config/brand';
import { BRANCHES } from '../data/branches';
import { PRODUCTS } from '../data/catalog';
import { getProductEffectivePrice } from '../services/catalogService';
import type { CartCustomerInfo, CartItem, CateringFormData, Language } from '../types';

export function formatBHD(amount: number, lang: Language): string {
  return `${amount.toFixed(3)} ${lang === 'ar' ? 'د.ب' : 'BHD'}`;
}

export function buildWhatsappOrderLink(
  items: CartItem[],
  customer: CartCustomerInfo,
  lang: Language,
  target: 'sweets' | 'cafe' = 'sweets',
): string {
  const phone = target === 'cafe' ? BRAND_CONFIG.cafeWhatsapp : BRAND_CONFIG.sweetsWhatsapp;
  const lines: string[] = [];

  if (lang === 'ar') {
    lines.push(
      target === 'cafe'
        ? 'السلام عليكم فريق شويطر كافيه،'
        : 'السلام عليكم فريق متجر شويطر ديلايتس،',
    );
    lines.push('أرغب في تأكيد الطلب التالي:');
    lines.push('');
  } else {
    lines.push(
      target === 'cafe'
        ? 'Hello Showaiter Café Team,'
        : 'Hello Showaiter Delights Store Team,',
    );
    lines.push('I would like to confirm the following store order:');
    lines.push('');
  }

  let pricedSubtotal = 0;
  let hasUnpriced = false;

  items.forEach((entry, index) => {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    if (!product) return;
    const baseLabel = lang === 'ar' ? product.ar.name : product.en.name;
    const variant = entry.variantId
      ? product.variants?.find((v) => v.id === entry.variantId)
      : undefined;
    const variantLabel = variant
      ? ` (${lang === 'ar' ? variant.ar.label : variant.en.label})`
      : '';
    const skuCode = variant?.skuSuffix ? `${product.sku}-${variant.skuSuffix}` : product.sku;
    const unitPrice = getProductEffectivePrice(product, entry.variantId);

    if (unitPrice !== null) {
      const lineTotal = unitPrice * entry.qty;
      pricedSubtotal += lineTotal;
      lines.push(
        `${index + 1}. ${baseLabel}${variantLabel} × ${entry.qty} (${formatBHD(lineTotal, lang)}) [SKU: ${skuCode}]`,
      );
    } else {
      hasUnpriced = true;
      lines.push(
        `${index + 1}. ${baseLabel}${variantLabel} × ${entry.qty} (${
          lang === 'ar' ? 'السعر عند التأكيد' : 'Price on confirmation'
        }) [SKU: ${skuCode}]`,
      );
    }
  });

  if (pricedSubtotal > 0) {
    lines.push('');
    lines.push(
      `${
        lang === 'ar' ? 'مجموع الأصناف المسعّرة' : 'Priced Items Subtotal'
      }: ${formatBHD(pricedSubtotal, lang)}${
        hasUnpriced
          ? lang === 'ar'
            ? ' + (أصناف يُؤكَّد سعرها عند الرد)'
            : ' + (unpriced items to be confirmed)'
          : ''
      }`,
    );
  }

  lines.push('');
  if (customer.customerName.trim()) {
    lines.push(`${lang === 'ar' ? 'الاسم' : 'Customer'}: ${customer.customerName.trim()}`);
  }
  if (customer.customerPhone.trim()) {
    lines.push(`${lang === 'ar' ? 'الهاتف' : 'Phone'}: ${customer.customerPhone.trim()}`);
  }
  if (customer.customerEmail?.trim()) {
    lines.push(`${lang === 'ar' ? 'البريد' : 'Email'}: ${customer.customerEmail.trim()}`);
  }

  if (customer.fulfillment === 'pickup') {
    const branch = BRANCHES.find((b) => b.id === customer.preferredBranch);
    const branchName = branch
      ? lang === 'ar'
        ? branch.ar.name
        : branch.en.name
      : customer.preferredBranch;
    lines.push(
      `${lang === 'ar' ? 'طريقة الاستلام' : 'Fulfillment'}: ${
        lang === 'ar' ? 'استلام من الفرع (البحرين)' : 'Branch Pickup (Bahrain)'
      } (${branchName})`,
    );
  } else if (customer.fulfillment === 'gcc_kuwait') {
    const addressBits = [customer.deliveryArea.trim(), customer.deliveryAddress?.trim()]
      .filter(Boolean)
      .join(' — ');
    lines.push(
      `${lang === 'ar' ? 'طريقة الاستلام' : 'Fulfillment'}: ${
        lang === 'ar'
          ? 'طلب تنسيق هدايا وشحن (الكويت ودول الخليج)'
          : 'Kuwait & GCC Gift / Travel Dispatch Inquiry'
      }${addressBits ? ` — ${addressBits}` : ''}`,
    );
    if (customer.deliveryTimePreference?.trim()) {
      lines.push(
        `${lang === 'ar' ? 'موعد أو تفاصيل المناسبة' : 'Timing / Occasion'}: ${customer.deliveryTimePreference.trim()}`,
      );
    }
  } else {
    const addressBits = [customer.deliveryArea.trim(), customer.deliveryAddress?.trim()]
      .filter(Boolean)
      .join(' — ');
    lines.push(
      `${lang === 'ar' ? 'طريقة الاستلام' : 'Fulfillment'}: ${
        lang === 'ar' ? 'التوصيل داخل البحرين' : 'Bahrain Delivery Inquiry'
      }${addressBits ? ` — ${addressBits}` : ''}`,
    );
    if (customer.deliveryTimePreference?.trim()) {
      lines.push(
        `${lang === 'ar' ? 'تفضيل التوصيل' : 'Delivery Window'}: ${customer.deliveryTimePreference.trim()}`,
      );
    }
  }

  if (customer.note.trim()) {
    lines.push(`${lang === 'ar' ? 'ملاحظات' : 'Notes'}: ${customer.note.trim()}`);
  }

  lines.push('');
  lines.push(
    lang === 'ar'
      ? 'تنويه: هذه الرسالة لطلب تأكيد الفاتورة النهائية والتوفر فقط، ولا يُعد الطلب مدفوعاً إلا بعد ردكم.'
      : 'Note: This message is an inquiry to confirm final invoice and availability—not a paid order until your team responds.',
  );

  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildCateringSummaryText(data: CateringFormData, lang: Language): string {
  if (lang === 'en') {
    return [
      'Showaiter Delights — Catering & Events Inquiry',
      `Client Type: ${data.clientType === 'corporate' ? 'Corporate / Organization' : 'Individual'}`,
      `Service Team Preference: ${data.serviceTeam}`,
      `Name: ${data.name}`,
      `Phone / WhatsApp: ${data.phone}`,
      `Email: ${data.email}`,
      `Occasion: ${data.occasion}`,
      `Event Date: ${data.eventDate}`,
      `Estimated Guests: ${data.attendees}`,
      `Location: ${data.location}`,
      data.notes.trim() ? `Notes: ${data.notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }

  const teamLabel =
    data.serviceTeam === 'female'
      ? 'فريق نسائي'
      : data.serviceTeam === 'male'
        ? 'فريق رجالي'
        : 'حسب توصية الفريق';

  return [
    'شويطر ديلايتس — طلب تموين وضيافة للفعاليات',
    `نوع العميل: ${data.clientType === 'corporate' ? 'شركات وجهات رسمية' : 'أفراد'}`,
    `تفضيل فريق الضيافة: ${teamLabel}`,
    `الاسم: ${data.name}`,
    `الهاتف / واتساب: ${data.phone}`,
    `البريد الإلكتروني: ${data.email}`,
    `المناسبة: ${data.occasion}`,
    `التاريخ: ${data.eventDate}`,
    `عدد الحضور التقريبي: ${data.attendees}`,
    `مكان المناسبة: ${data.location}`,
    data.notes.trim() ? `تفاصيل إضافية: ${data.notes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildBranchInquiryLink(branchName: string, lang: Language): string {
  const text =
    lang === 'ar'
      ? `السلام عليكم فريق شويطر ديلايتس، أود تأكيد الموقع الدقيق وساعات العمل لفرع: ${branchName}`
      : `Hello Showaiter Delights Team, I would like to confirm the exact location and hours for: ${branchName}`;
  return `https://wa.me/${BRAND_CONFIG.sweetsWhatsapp}?text=${encodeURIComponent(text)}`;
}
