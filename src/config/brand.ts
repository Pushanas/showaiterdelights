import type { BackendCapabilityStatus } from '../types';

export const BRAND_CONFIG = {
  brandNameAr: 'شويطر ديلايتس',
  brandNameEn: 'Showaiter Delights',
  heritageTagAr: 'حكاية بحرينية منذ 1850',
  heritageTagEn: 'A Bahraini story since 1850',
  officialSiteUrl: 'https://www.showaiterdelights.com/',
  aboutUrl: 'https://www.showaiterdelights.com/about-us',
  shopUrl: 'https://www.showaiterdelights.com/ar/shop',
  cateringUrl: 'https://www.showaiterdelights.com/catering-services',
  linktreeUrl: 'https://linktr.ee/Showaiterdelights',
  email: 'info@showaiterdelights.com',
  sweetsWhatsapp: '97339069363',
  sweetsPhoneDisplay: '+973 3906 9363',
  cafeWhatsapp: '97333263933',
  cafePhoneDisplay: '+973 3326 3933',
  socials: {
    instagram: 'https://www.instagram.com/showaiterdelights/',
    instagramCafe: 'https://www.instagram.com/showaiter.cafe/',
    tiktok: 'https://www.tiktok.com/@showaiterdelights',
    snapchat: 'https://snapchat.com/t/TTOv68Rw',
  },
  assets: {
    logo: '/images/showaiter/logo-showaiter-delights.webp',
    hero: '/images/showaiter/hero-showaiter-hospitality.jpg',
    heritageArt: '/images/showaiter/about-heritage-art.webp',
    boutiqueDisplay: '/images/showaiter/about-boutique-display.webp',
    muharraqCraft: '/images/showaiter/about-muharraq-craft.webp',
  },
  features: {
    enableCafeWhatsappButton: true,
    enableLivePricing: false,
    enableNewsletterBackend: false,
  },
  integrations: {
    catalogEndpoint: import.meta.env.VITE_CATALOG_API_URL || '',
    authEndpoint: import.meta.env.VITE_AUTH_API_URL || '',
    ordersEndpoint: import.meta.env.VITE_ORDERS_API_URL || '',
    paymentGatewayEndpoint: import.meta.env.VITE_PAYMENT_API_URL || '',
    shippingEndpoint: import.meta.env.VITE_SHIPPING_API_URL || '',
    promotionsEndpoint: import.meta.env.VITE_PROMOTIONS_API_URL || '',
    cateringEndpoint: import.meta.env.VITE_CATERING_API_URL || '',
    contactEndpoint: import.meta.env.VITE_CONTACT_API_URL || '',
    newsletterEndpoint: import.meta.env.VITE_NEWSLETTER_API_URL || '',
  },
} as const;

export function getBackendCapabilities(): BackendCapabilityStatus {
  const i = BRAND_CONFIG.integrations;
  return {
    catalogSync: Boolean(i.catalogEndpoint),
    authentication: Boolean(i.authEndpoint),
    orderManagement: Boolean(i.ordersEndpoint),
    paymentGateway: Boolean(i.paymentGatewayEndpoint),
    shippingCalculator: Boolean(i.shippingEndpoint),
    promotionsEngine: Boolean(i.promotionsEndpoint),
    newsletter: Boolean(i.newsletterEndpoint),
    cateringWebhook: Boolean(i.cateringEndpoint),
    contactWebhook: Boolean(i.contactEndpoint),
  };
}
