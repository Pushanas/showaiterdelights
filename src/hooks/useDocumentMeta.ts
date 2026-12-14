import { useEffect } from 'react';
import { BRAND_CONFIG } from '../config/brand';
import type { Language, Product } from '../types';

interface DocumentMetaOptions {
  title: string;
  description: string;
  lang: Language;
  canonicalPath?: string;
  ogImage?: string;
  productSchema?: Product | null;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useDocumentMeta({
  title,
  description,
  lang,
  canonicalPath,
  ogImage,
  productSchema,
}: DocumentMetaOptions) {
  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    const origin =
      typeof window !== 'undefined' ? window.location.origin : BRAND_CONFIG.officialSiteUrl;
    const currentUrl = canonicalPath
      ? `${origin}${canonicalPath}`
      : typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : BRAND_CONFIG.officialSiteUrl;

    upsertMeta('property', 'og:url', currentUrl);

    if (ogImage) {
      const fullImg = ogImage.startsWith('http') ? ogImage : `${origin}${ogImage}`;
      upsertMeta('property', 'og:image', fullImg);
      upsertMeta('name', 'twitter:image', fullImg);
    }

    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', currentUrl);
  }, [title, description, canonicalPath, ogImage]);

  // Optional Product JSON-LD on Product Detail Pages
  useEffect(() => {
    const existingScript = document.getElementById('product-jsonld');
    if (!productSchema) {
      if (existingScript) existingScript.remove();
      return;
    }

    const info = lang === 'ar' ? productSchema.ar : productSchema.en;
    const origin =
      typeof window !== 'undefined' ? window.location.origin : BRAND_CONFIG.officialSiteUrl;

    const jsonLd: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: info.name,
      sku: productSchema.sku,
      description: info.description,
      image: productSchema.gallery.map((img) =>
        img.startsWith('http') ? img : `${origin}${img}`,
      ),
      brand: {
        '@type': 'Brand',
        name: BRAND_CONFIG.brandNameEn,
      },
      url: `${origin}/product/${productSchema.slug}`,
    };

    if (productSchema.priceBHD !== null) {
      jsonLd.offers = {
        '@type': 'Offer',
        priceCurrency: 'BHD',
        price: productSchema.priceBHD.toFixed(3),
        availability:
          productSchema.inStock === false
            ? 'https://schema.org/OutOfStock'
            : 'https://schema.org/InStock',
        url: `${origin}/product/${productSchema.slug}`,
      };
    }

    let scriptEl = existingScript as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'product-jsonld';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);

    return () => {
      const cleanup = document.getElementById('product-jsonld');
      if (cleanup) cleanup.remove();
    };
  }, [lang, productSchema]);
}
