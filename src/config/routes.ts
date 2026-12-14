import type { CategoryId } from '../types';

export const ROUTES = {
  home: '/',
  shop: '/shop',
  category: (slug: string) => `/category/${slug}`,
  product: (slug: string) => `/product/${slug}`,
  cart: '/cart',
  checkout: '/checkout',
  wishlist: '/wishlist',
  heritage: '/our-heritage',
  about: '/about',
  gifting: '/gifting',
  catering: '/catering',
  locations: '/locations',
  contact: '/contact',
  search: '/search',
  account: '/account',
  orderTracking: '/order-tracking',
  legal: (slug: 'privacy' | 'terms' | 'faq') => `/legal/${slug}`,
} as const;

export const CATEGORY_SLUG_MAP: Record<Exclude<CategoryId, 'all'>, string> = {
  halwa: 'bahraini-halwa',
  rahash: 'rahash',
  sweets: 'traditional-sweets',
  gifts: 'gift-boxes',
  snacks: 'savory-products',
  coffee: 'coffee-and-cafe',
  seasonal: 'seasonal-collections',
};

export function getCategoryIdBySlug(slug?: string): CategoryId | null {
  if (!slug) return null;
  const entry = Object.entries(CATEGORY_SLUG_MAP).find(([, s]) => s === slug);
  return entry ? (entry[0] as CategoryId) : null;
}
