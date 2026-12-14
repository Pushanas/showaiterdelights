export type Language = 'ar' | 'en';

export type CategoryId =
  | 'all'
  | 'halwa'
  | 'rahash'
  | 'gifts'
  | 'sweets'
  | 'snacks'
  | 'coffee'
  | 'seasonal';

export type CatalogFilterId = CategoryId | 'saved';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc' | 'category';

export type AvailabilityFilter = 'all' | 'verified-price' | 'inquire';

export type ProductTypeFilter = 'all' | 'retail' | 'cafe';

export type PolicyKey = 'privacy' | 'terms' | 'faq';

export type FulfillmentType = 'pickup' | 'delivery' | 'gcc_kuwait';

export type ViewMode = 'grid' | 'list';

export interface ProductVariant {
  id: string;
  skuSuffix?: string;
  priceBHD: number | null;
  ar: {
    label: string;
  };
  en: {
    label: string;
  };
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  category: Exclude<CategoryId, 'all' | 'seasonal'>;
  isSeasonal?: boolean;
  image: string;
  gallery: string[];
  officialUrl?: string;
  isCafeItem: boolean;
  priceBHD: number | null;
  currency: 'BHD';
  inStock: boolean | null;
  variants?: ProductVariant[];
  relatedIds?: string[];
  ar: {
    name: string;
    categoryLabel: string;
    packSpec: string;
    description: string;
    details: string[];
    alt: string;
  };
  en: {
    name: string;
    categoryLabel: string;
    packSpec: string;
    description: string;
    details: string[];
    alt: string;
  };
  tags: string[];
}

export interface CollectionMeta {
  id: Exclude<CategoryId, 'all'>;
  slug: string;
  image: string;
  externalUrl?: string;
  ar: {
    title: string;
    subtitle: string;
    description: string;
    alt: string;
  };
  en: {
    title: string;
    subtitle: string;
    description: string;
    alt: string;
  };
}

export interface Branch {
  id: string;
  mapVerified: boolean;
  mapUrl: string | null;
  ar: {
    name: string;
    address: string;
    hours: string;
    verificationNote?: string;
  };
  en: {
    name: string;
    address: string;
    hours: string;
    verificationNote?: string;
  };
}

export interface CartItem {
  id: string;
  variantId?: string;
  qty: number;
}

export interface CartCustomerInfo {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  fulfillment: FulfillmentType;
  preferredBranch: string;
  deliveryArea: string;
  deliveryAddress: string;
  deliveryTimePreference: string;
  note: string;
}

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export type OrderStatus =
  | 'pending_whatsapp_confirmation'
  | 'awaiting_backend'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'completed';

export type PaymentStatus = 'unpaid_inquiry' | 'awaiting_gateway' | 'paid' | 'cod';

export interface OrderRecord {
  orderId: string;
  customer: CustomerProfile;
  items: CartItem[];
  subtotalBHD: number;
  shippingBHD: number | null;
  totalBHD: number;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  createdAt: string;
}

export interface CateringFormData {
  clientType: 'individual' | 'corporate';
  serviceTeam: 'any' | 'female' | 'male';
  name: string;
  phone: string;
  email: string;
  occasion: string;
  eventDate: string;
  attendees: string;
  location: string;
  notes: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  topic: 'general' | 'order' | 'gifting' | 'cafe' | 'branches';
  message: string;
}

export interface ToastNotification {
  id: string;
  type: 'success' | 'info' | 'error';
  message: string;
  actionLabel?: string;
  actionHref?: string;
}

export interface BackendCapabilityStatus {
  catalogSync: boolean;
  authentication: boolean;
  orderManagement: boolean;
  paymentGateway: boolean;
  shippingCalculator: boolean;
  promotionsEngine: boolean;
  newsletter: boolean;
  cateringWebhook: boolean;
  contactWebhook: boolean;
}
