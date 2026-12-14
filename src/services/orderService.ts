import { BRAND_CONFIG, getBackendCapabilities } from '../config/brand';
import { PRODUCTS } from '../data/catalog';
import type { CartCustomerInfo, CartItem, Language, OrderRecord } from '../types';
import { buildWhatsappOrderLink } from '../utils/whatsapp';
import { getProductEffectivePrice } from './catalogService';

export interface CheckoutTotals {
  totalUnits: number;
  pricedSubtotal: number;
  hasUnpricedItems: boolean;
  shippingBHD: number | null;
  totalBHD: number;
}

export function calculateCartTotals(items: CartItem[]): CheckoutTotals {
  let totalUnits = 0;
  let pricedSubtotal = 0;
  let hasUnpricedItems = false;

  for (const entry of items) {
    totalUnits += entry.qty;
    const product = PRODUCTS.find((p) => p.id === entry.id);
    if (!product) continue;
    const unitPrice = getProductEffectivePrice(product, entry.variantId);
    if (unitPrice === null) {
      hasUnpricedItems = true;
    } else {
      pricedSubtotal += unitPrice * entry.qty;
    }
  }

  return {
    totalUnits,
    pricedSubtotal,
    hasUnpricedItems,
    // Shipping integration is unconfigured; null communicates "confirmed on inquiry" instead of fabricating a flat fee
    shippingBHD: null,
    totalBHD: pricedSubtotal,
  };
}

export interface OrderSubmissionResult {
  mode: 'backend' | 'whatsapp_inquiry';
  whatsappUrl: string;
  orderRecord?: OrderRecord;
}

/**
 * Dispatches an order to a real OMS backend if configured, or prepares a verified WhatsApp confirmation link.
 * Never fabricates a paid confirmation or fake order ID when payment/OMS backends are missing.
 */
export async function submitOrderInquiry(
  items: CartItem[],
  customer: CartCustomerInfo,
  lang: Language,
  target: 'sweets' | 'cafe' = 'sweets',
): Promise<OrderSubmissionResult> {
  const capabilities = getBackendCapabilities();
  const whatsappUrl = buildWhatsappOrderLink(items, customer, lang, target);

  if (capabilities.orderManagement && BRAND_CONFIG.integrations.ordersEndpoint) {
    const totals = calculateCartTotals(items);
    const res = await fetch(BRAND_CONFIG.integrations.ordersEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ items, customer, totals, lang, target }),
    });
    if (!res.ok) {
      throw new Error('Order service error');
    }
    const orderRecord = (await res.json()) as OrderRecord;
    return { mode: 'backend', whatsappUrl, orderRecord };
  }

  return {
    mode: 'whatsapp_inquiry',
    whatsappUrl,
  };
}

export async function lookupOrderByReference(
  orderId: string,
  contactPhoneOrEmail: string,
): Promise<OrderRecord | null> {
  if (!BRAND_CONFIG.integrations.ordersEndpoint) {
    return null;
  }
  const params = new URLSearchParams({
    orderId: orderId.trim(),
    contact: contactPhoneOrEmail.trim(),
  });
  const res = await fetch(`${BRAND_CONFIG.integrations.ordersEndpoint}?${params.toString()}`, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) return null;
  return (await res.json()) as OrderRecord;
}
