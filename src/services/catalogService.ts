import { BRAND_CONFIG } from '../config/brand';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import type {
  AvailabilityFilter,
  CatalogFilterId,
  Language,
  Product,
  ProductTypeFilter,
  SortOption,
} from '../types';

export interface ProductQueryParams {
  category?: CatalogFilterId;
  search?: string;
  sortBy?: SortOption;
  availability?: AvailabilityFilter;
  productType?: ProductTypeFilter;
  maxPriceBHD?: number | null;
  savedIds?: string[];
  lang: Language;
}

export function getProductEffectivePrice(product: Product, variantId?: string): number | null {
  if (variantId && product.variants) {
    const variant = product.variants.find((v) => v.id === variantId);
    if (variant) return variant.priceBHD;
  }
  return product.priceBHD;
}

export function getProductBySlug(slug?: string): Product | undefined {
  if (!slug) return undefined;
  return PRODUCTS.find((p) => p.slug === slug || p.id === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const explicit = (product.relatedIds || [])
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p && p.id !== product.id));

  if (explicit.length >= limit) return explicit.slice(0, limit);

  const sameCat = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      !explicit.some((e) => e.id === p.id) &&
      p.category === product.category,
  );
  return [...explicit, ...sameCat].slice(0, limit);
}

export function queryProducts({
  category = 'all',
  search = '',
  sortBy = 'featured',
  availability = 'all',
  productType = 'all',
  maxPriceBHD = null,
  savedIds = [],
  lang,
}: ProductQueryParams): Product[] {
  const q = search.trim().toLowerCase();

  let list = PRODUCTS.filter((product) => {
    // Category match
    if (category === 'saved') {
      if (!savedIds.includes(product.id)) return false;
    } else if (category === 'seasonal') {
      if (!product.isSeasonal) return false;
    } else if (category === 'coffee') {
      if (product.category !== 'coffee' && !product.isCafeItem) return false;
    } else if (category !== 'all') {
      if (product.category !== category) return false;
    }

    // Availability filter
    if (availability === 'verified-price' && product.priceBHD === null) return false;
    if (availability === 'inquire' && product.priceBHD !== null) return false;

    // Product Type filter
    if (productType === 'cafe' && !product.isCafeItem) return false;
    if (productType === 'retail' && product.isCafeItem) return false;

    // Max price filter (only filters priced items; unpriced items excluded when explicit cap is set)
    if (maxPriceBHD !== null && maxPriceBHD > 0) {
      if (product.priceBHD === null || product.priceBHD > maxPriceBHD) return false;
    }

    // Bilingual search
    if (q) {
      const haystack = [
        product.ar.name,
        product.en.name,
        product.ar.categoryLabel,
        product.en.categoryLabel,
        product.ar.description,
        product.en.description,
        product.ar.packSpec,
        product.en.packSpec,
        product.sku,
        ...product.tags,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });

  if (sortBy === 'name-asc') {
    list = [...list].sort((a, b) => {
      const na = lang === 'ar' ? a.ar.name : a.en.name;
      const nb = lang === 'ar' ? b.ar.name : b.en.name;
      return na.localeCompare(nb, lang === 'ar' ? 'ar' : 'en');
    });
  } else if (sortBy === 'price-asc') {
    list = [...list].sort((a, b) => (a.priceBHD ?? 9999) - (b.priceBHD ?? 9999));
  } else if (sortBy === 'price-desc') {
    list = [...list].sort((a, b) => (b.priceBHD ?? -1) - (a.priceBHD ?? -1));
  } else if (sortBy === 'category') {
    list = [...list].sort((a, b) => a.category.localeCompare(b.category));
  }

  return list;
}

export function getSearchSuggestions(query: string, lang: Language, limit = 6) {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      products: PRODUCTS.slice(0, 4),
      collections: COLLECTIONS.slice(0, 4),
    };
  }
  const products = queryProducts({ search: q, lang }).slice(0, limit);
  const collections = COLLECTIONS.filter((col) => {
    const hay = `${col.ar.title} ${col.en.title} ${col.ar.subtitle} ${col.en.subtitle}`.toLowerCase();
    return hay.includes(q);
  });
  return { products, collections };
}

export async function fetchLiveCatalogIfConfigured(): Promise<Product[] | null> {
  if (!BRAND_CONFIG.integrations.catalogEndpoint) {
    return null;
  }
  const res = await fetch(BRAND_CONFIG.integrations.catalogEndpoint, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new Error('Failed to load live catalog');
  return (await res.json()) as Product[];
}
