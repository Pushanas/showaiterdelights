import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Coffee,
  Eye,
  Gift,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { GeometricMotif } from '../../components/GeometricMotif';
import { Reveal } from '../../components/Reveal';
import { SafeImage } from '../../components/SafeImage';
import { BrandLogo } from '../../components/common/BrandLogo';
import { ProductCard } from '../../components/product/ProductCard';
import { BRAND_CONFIG, getBackendCapabilities } from '../../config/brand';
import { CATEGORY_SLUG_MAP, ROUTES } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { COLLECTIONS, PRODUCTS } from '../../data/catalog';
import { getCopy } from '../../data/i18n';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { formatBHD } from '../../utils/whatsapp';

export function HomePage() {
  const { lang, addToCart, openQuickView } = useStore();
  const t = getCopy(lang);
  const capabilities = getBackendCapabilities();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const [heroAddedId, setHeroAddedId] = useState<string | null>(null);

  useDocumentMeta({
    title:
      lang === 'ar'
        ? 'شويطر ديلايتس | حكاية بحرينية منذ 1850 — المتجر الرسمي'
        : 'Showaiter Delights | A Bahraini Story Since 1850 — Official Store',
    description:
      lang === 'ar'
        ? 'تسوّق الحلوى البحرينية الملكية وبوكسات الرهش وصناديق الهدايا الفاخرة والسناكس والقهوة العربية من متجر شويطر ديلايتس في مملكة البحرين.'
        : 'Shop authentic Bahraini Royal Halwa, Rahash Boxes, luxury Gift Boxes, savory snacks, and Arabic coffee from Showaiter Delights in Bahrain.',
    lang,
    canonicalPath: ROUTES.home,
    ogImage: BRAND_CONFIG.assets.hero,
  });

  const tableSpotlightIds = [
    'royal-halwa',
    'assorted-gift-box',
    'arabic-coffee',
    'national-day-box-2026',
  ];
  const tableSpotlightProducts = tableSpotlightIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const featuredProducts = [
    PRODUCTS.find((p) => p.id === 'national-day-box-2026'),
    PRODUCTS.find((p) => p.id === 'royal-halwa'),
    PRODUCTS.find((p) => p.id === 'rahash-box'),
    PRODUCTS.find((p) => p.id === 'fig-halwa'),
    PRODUCTS.find((p) => p.id === 'pecan-nuts-jars'),
    PRODUCTS.find((p) => p.id === 'arabic-coffee'),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleQuickHeroAdd = (productId: string) => {
    addToCart(productId, 1, undefined, { openDrawer: false });
    setHeroAddedId(productId);
    window.setTimeout(() => setHeroAddedId(null), 1500);
  };

  return (
    <div>
      {/* 1. Architectural Split-Screen Luxury Hero — Unobstructed Hospitality Showcase */}
      <section className="bg-[#241612] text-[#FAF6F0] border-b border-[#B38B4D]/35 overflow-hidden">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 pt-8 pb-10 sm:pt-12 sm:pb-14 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Editorial Campaign Copy */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2 sm:py-4 space-y-7">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#C7A266] tracking-wide">
                  <GeometricMotif light />
                  <span>
                    {lang === 'ar'
                      ? 'المحرق، مملكة البحرين · المتجر الرسمي'
                      : 'Historic Muharraq · Official Store'}
                  </span>
                </div>

                <h1>
                  <BrandLogo lang={lang} variant="hero" />
                </h1>

                <p className="text-sm sm:text-base text-[#FAF6F0]/86 leading-relaxed max-w-[46ch]">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    to={ROUTES.shop}
                    className="min-h-12 px-7 py-3 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-[#FAF6F0] text-sm sm:text-base font-semibold inline-flex items-center gap-2 border border-[#B38B4D]/55 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    to={ROUTES.gifting}
                    className="min-h-12 px-6 py-3 rounded-md bg-white/8 hover:bg-white/16 text-[#FAF6F0] border border-[#FAF6F0]/35 text-sm sm:text-base font-semibold inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    {t.hero.secondaryCta}
                  </Link>
                </div>
              </div>

              {/* Clean Unboxed Direct Category Links */}
              <div className="pt-5 border-t border-[#FAF6F0]/12 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#FAF6F0]/75">
                <Link
                  to={ROUTES.category(CATEGORY_SLUG_MAP.halwa)}
                  className="hover:text-[#C7A266] transition-colors whitespace-nowrap"
                >
                  {lang === 'ar' ? 'الحلوى البحرينية' : 'Bahraini Halwa'}
                </Link>
                <span aria-hidden="true" className="text-[#B38B4D]/60">·</span>
                <Link
                  to={ROUTES.category(CATEGORY_SLUG_MAP.rahash)}
                  className="hover:text-[#C7A266] transition-colors whitespace-nowrap"
                >
                  {lang === 'ar' ? 'الرهش الفاخر' : 'Artisanal Rahash'}
                </Link>
                <span aria-hidden="true" className="text-[#B38B4D]/60">·</span>
                <Link
                  to={ROUTES.category(CATEGORY_SLUG_MAP.gifts)}
                  className="hover:text-[#C7A266] transition-colors whitespace-nowrap"
                >
                  {lang === 'ar' ? 'صناديق الهدايا' : 'Gift Boxes'}
                </Link>
                <span aria-hidden="true" className="text-[#B38B4D]/60">·</span>
                <Link
                  to={ROUTES.category(CATEGORY_SLUG_MAP.coffee)}
                  className="hover:text-[#C7A266] transition-colors whitespace-nowrap"
                >
                  {lang === 'ar' ? 'القهوة والكافيه' : 'Coffee & Café'}
                </Link>
              </div>
            </div>

            {/* Unobstructed High-Clarity Hero Photography Frame */}
            <div className="lg:col-span-7">
              <div className="relative h-full min-h-[290px] sm:min-h-[380px] lg:min-h-[450px] rounded-2xl overflow-hidden border border-[#B38B4D]/45 bg-[#1B100D] shadow-[0_24px_60px_rgba(0,0,0,0.45)] group">
                <SafeImage
                  src={BRAND_CONFIG.assets.hero}
                  alt={
                    lang === 'ar'
                      ? 'ضيافة وحلويات شويطر ديلايتس البحرينية الأصلية منذ 1850'
                      : 'Authentic Showaiter Delights Bahraini sweets and hospitality showcase since 1850'
                  }
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                />
                {/* Subtle bottom gradient strictly at the bottom 18% for crisp image legibility */}
                <div
                  className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#241612]/70 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3.5 inset-x-4 flex items-center justify-between gap-3 text-xs text-[#FAF6F0]/90 pointer-events-none">
                  <span className="font-medium tracking-wide">
                    {lang === 'ar'
                      ? 'ضيافة شويطر الأصيلة · المحرق، مملكة البحرين'
                      : 'Showaiter Heritage Spread · Muharraq, Bahrain'}
                  </span>
                  <span className="hidden sm:inline font-display-en text-sm text-[#C7A266] tabular-nums">
                    Est. 1850
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive "Shop the Hospitality Spread" Strip */}
          <div className="pt-6 border-t border-[#FAF6F0]/12 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold text-[#C7A266] tracking-wide">
                {lang === 'ar'
                  ? 'تسوّق مختارات هذه الضيافة مباشرة'
                  : 'Shop Featured Selections from This Spread'}
              </p>
              <Link
                to={ROUTES.shop}
                className="text-xs font-semibold text-[#FAF6F0]/80 hover:text-[#C7A266] inline-flex items-center gap-1 transition-colors"
              >
                <span>{lang === 'ar' ? 'عرض جميع المنتجات' : 'All Products'}</span>
                <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {tableSpotlightProducts.map((item) => {
                const info = lang === 'ar' ? item.ar : item.en;
                const added = heroAddedId === item.id;
                return (
                  <div
                    key={item.id}
                    className="group bg-[#FAF6F0]/6 hover:bg-[#FAF6F0]/11 border border-[#B38B4D]/25 hover:border-[#B38B4D]/55 rounded-xl p-2.5 flex items-center gap-3 transition-colors"
                  >
                    <Link
                      to={ROUTES.product(item.slug)}
                      className="w-14 h-14 rounded-lg overflow-hidden bg-[#1B100D] shrink-0"
                    >
                      <SafeImage
                        src={item.image}
                        alt={info.alt}
                        loading="eager"
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <Link
                        to={ROUTES.product(item.slug)}
                        className="block text-xs font-bold text-[#FAF6F0] hover:text-[#C7A266] truncate transition-colors"
                      >
                        {info.name}
                      </Link>
                      <span className="block text-xs font-semibold text-[#C7A266] mt-0.5 tabular-nums">
                        {item.priceBHD !== null
                          ? formatBHD(item.priceBHD, lang)
                          : lang === 'ar'
                            ? 'عند التأكيد'
                            : 'On inquiry'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => openQuickView(item.id)}
                        aria-label={lang === 'ar' ? `معاينة سريعة: ${info.name}` : `Quick view ${info.name}`}
                        className="w-8 h-8 rounded-md bg-white/8 hover:bg-white/18 text-[#FAF6F0] inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickHeroAdd(item.id)}
                        aria-label={lang === 'ar' ? `إضافة ${info.name} للسلة` : `Add ${info.name} to cart`}
                        className="w-8 h-8 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        {added ? (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="bahrain-triangle-strip" aria-hidden="true" />

      {/* Storefront Trust Strip */}
      <section
        className="bg-white border-b border-[#33201B]/12 py-7 sm:py-9"
        aria-label={lang === 'ar' ? 'ركائز العلامة والمتجر' : 'House & Store Pillars'}
      >
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:rtl:divide-x-reverse lg:divide-[#33201B]/10">
          {t.pillars.map((pillar) => (
            <article key={pillar.index} className="lg:px-6 first:lg:ps-0 last:lg:pe-0">
              <span className="block font-display-en text-xl font-bold text-[#B38B4D] mb-1 tabular-nums">
                {pillar.index}
              </span>
              <h2 className="text-base font-bold text-[#33201B] mb-1">{pillar.title}</h2>
              <p className="text-sm text-[#5D4C46] leading-relaxed">{pillar.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Featured Collections Directory (7 Independent Category Routes) */}
      <section className="py-14 sm:py-18 bg-[#FAF6F0]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E] mb-2">
                <GeometricMotif />
                <span>{t.collections.kicker}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#33201B] mb-2 text-balance">
                {t.collections.title}
              </h2>
              <p className="text-[#5D4C46] text-base leading-relaxed">
                {lang === 'ar'
                  ? 'استكشف أقسام شويطر ديلايتس السبعة المستقلة بين الحلوى الملكية، الرهش، الهدايا، والكافيه.'
                  : 'Browse all seven independent collections spanning Bahraini Halwa, Rahash, Gift Boxes, and Showaiter Café.'}
              </p>
            </div>
            <Link
              to={ROUTES.shop}
              className="self-start md:self-auto min-h-11 px-5 py-2.5 rounded-md border border-[#7A1C2E] text-[#7A1C2E] hover:bg-[#7A1C2E] hover:text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <span>
                {t.collections.allButton} ({PRODUCTS.length})
              </span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {COLLECTIONS.map((col, idx) => {
              const copy = lang === 'ar' ? col.ar : col.en;
              return (
                <Reveal key={col.id} delayMs={idx * 45}>
                  <Link
                    to={ROUTES.category(col.slug)}
                    className="group h-full bg-white rounded-xl overflow-hidden border border-[#33201B]/12 hover:border-[#B38B4D] flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(35,22,19,0.08)]"
                  >
                    <div className="w-full aspect-[4/3] bg-[#F2EAE0] overflow-hidden">
                      <SafeImage
                        src={col.image}
                        alt={copy.alt}
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <span className="text-[11px] font-medium text-[#B38B4D] mb-1 truncate">
                        {copy.subtitle}
                      </span>
                      <h3 className="font-editorial text-lg font-bold text-[#33201B] mb-1 group-hover:text-[#7A1C2E] transition-colors">
                        {copy.title}
                      </h3>
                      <p className="text-xs text-[#5D4C46] leading-relaxed flex-1 line-clamp-2 mb-3">
                        {copy.description}
                      </p>
                      <span className="text-xs font-semibold text-[#7A1C2E] inline-flex items-center gap-1">
                        <span>{t.collections.cta}</span>
                        <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Signature Selection Grid */}
      <section className="py-14 sm:py-18 bg-white border-y border-[#33201B]/12">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E] mb-2">
                <GeometricMotif />
                <span>{t.catalog.kicker}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#33201B] mb-2 text-balance">
                {lang === 'ar' ? 'أبرز مختارات شويطر ديلايتس' : 'Curated House Highlights'}
              </h2>
              <p className="text-[#5D4C46] text-base leading-relaxed">
                {lang === 'ar'
                  ? 'مجموعة منتقاة من أحدث الإصدارات والمنتجات الأكثر طلباً بتسعير رسمي موثق ومعاينة فورية للأحجام والنكهات.'
                  : 'Our signature confections and latest seasonal boxes with verified BHD pricing and instant variant preview.'}
              </p>
            </div>
            <Link
              to={ROUTES.shop}
              className="self-start md:self-auto min-h-11 px-5 py-2.5 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{lang === 'ar' ? 'دخول المتجر الكامل' : 'Open Full Storefront'}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Storefront Craftsmanship, Café & Seasonal Spotlight Trio */}
      <section className="py-14 sm:py-18 bg-[#FAF6F0]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 space-y-12">
          <Reveal className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              to={ROUTES.product('national-day-box-2026')}
              className="group bg-white border border-[#33201B]/12 hover:border-[#B38B4D] rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(35,22,19,0.08)]"
            >
              <div className="aspect-[16/10] bg-[#F2EAE0] overflow-hidden">
                <SafeImage
                  src="/images/showaiter/national-day-box-2026.jpg"
                  alt={
                    lang === 'ar'
                      ? 'بوكس العيد الوطني 2026 من شويطر ديلايتس'
                      : 'Showaiter Delights National Day Box 2026'
                  }
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A1C2E]">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'إصدار موسمي 2026' : '2026 Seasonal Release'}</span>
                  </span>
                  <h3 className="font-editorial text-xl font-bold text-[#33201B] mt-1 group-hover:text-[#7A1C2E] transition-colors">
                    {lang === 'ar' ? 'بوكس العيد الوطني 2026' : 'National Day Box 2026'}
                  </h3>
                  <p className="text-xs text-[#5D4C46] mt-1 leading-relaxed">
                    {lang === 'ar'
                      ? 'علبة إصدار خاص تجمع أبرز الحلويات البحرينية بتصميم تراثي فاخر · BHD 1.650'
                      : 'Special-edition commemorative assortment inspired by Bahraini heritage · BHD 1.650'}
                  </p>
                </div>
                <span className="pt-2 text-xs font-semibold text-[#7A1C2E] inline-flex items-center gap-1">
                  <span>{lang === 'ar' ? 'تسوّق الإصدار' : 'Shop Release'}</span>
                  <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>

            <Link
              to={ROUTES.product('halwa-soft-serve-nashab')}
              className="group bg-white border border-[#33201B]/12 hover:border-[#B38B4D] rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(35,22,19,0.08)]"
            >
              <div className="aspect-[16/10] bg-[#F2EAE0] overflow-hidden">
                <SafeImage
                  src="/images/showaiter/halwa-soft-serve-nashab.jpg"
                  alt={
                    lang === 'ar'
                      ? 'تجربة شويطر كافيه - آيس كريم الحلوى ورول النشاب'
                      : 'Showaiter Café Halwa Soft Serve and Nashab Roll'
                  }
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A1C2E]">
                    <Coffee className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'تجربة شويطر كافيه' : 'Showaiter Café Menu'}</span>
                  </span>
                  <h3 className="font-editorial text-xl font-bold text-[#33201B] mt-1 group-hover:text-[#7A1C2E] transition-colors">
                    {lang === 'ar'
                      ? 'آيس كريم الحلوى مع رول النشاب'
                      : 'Halwa Soft Serve & Nashab Roll'}
                  </h3>
                  <p className="text-xs text-[#5D4C46] mt-1 leading-relaxed">
                    {lang === 'ar'
                      ? 'ابتكار شويطر كافيه الذي يمزج الحلوى البحرينية بالآيس كريم ورول النشاب الدافئ.'
                      : 'Signature café creation pairing soft serve ice cream with Bahraini Halwa and warm Nashab Roll.'}
                  </p>
                </div>
                <span className="pt-2 text-xs font-semibold text-[#7A1C2E] inline-flex items-center gap-1">
                  <span>{lang === 'ar' ? 'استكشف الكافيه' : 'Explore Café'}</span>
                  <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>

            <Link
              to={ROUTES.locations}
              className="group bg-white border border-[#33201B]/12 hover:border-[#B38B4D] rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(35,22,19,0.08)]"
            >
              <div className="aspect-[16/10] bg-[#F2EAE0] overflow-hidden">
                <SafeImage
                  src={BRAND_CONFIG.assets.boutiqueDisplay}
                  alt={
                    lang === 'ar'
                      ? 'واجهة بوتيك وفروع شويطر ديلايتس في البحرين'
                      : 'Showaiter Delights boutique display in Bahrain'
                  }
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#7A1C2E]">
                    {lang === 'ar' ? 'البوتيك والفروع' : 'Bahrain Boutiques'}
                  </span>
                  <h3 className="font-editorial text-xl font-bold text-[#33201B] mt-1 group-hover:text-[#7A1C2E] transition-colors">
                    {lang === 'ar'
                      ? 'سوق البراحة · المحرق · تاي مارت'
                      : 'Souq Albaraha · Muharraq · Thai Mart'}
                  </h3>
                  <p className="text-xs text-[#5D4C46] mt-1 leading-relaxed">
                    {lang === 'ar'
                      ? 'زوروا فروعنا في مملكة البحرين للاستلام المباشر أو تجربة الضيافة الحية في الكافيه.'
                      : 'Visit our Bahrain branches for branch pickup, curated gift selection, and fresh café hospitality.'}
                  </p>
                </div>
                <span className="pt-2 text-xs font-semibold text-[#7A1C2E] inline-flex items-center gap-1">
                  <span>{lang === 'ar' ? 'عرض المواقع والعناوين' : 'View Locations'}</span>
                  <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* Heritage Feature Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white border border-[#33201B]/12 rounded-2xl overflow-hidden shadow-[0_12px_34px_rgba(35,22,19,0.05)]">
            <div className="lg:col-span-6 min-h-[300px] bg-[#F2EAE0] overflow-hidden">
              <SafeImage
                src={BRAND_CONFIG.assets.heritageArt}
                alt={
                  lang === 'ar'
                    ? 'حكاية شويطر ديلايتس منذ 1850 في المحرق'
                    : 'Showaiter Delights heritage roots in Muharraq since 1850'
                }
                className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-5">
              <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E]">
                <GeometricMotif />
                <span>{t.story.kicker}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#33201B] leading-tight text-balance">
                {t.story.title}
              </h2>
              <p className="text-[#5D4C46] text-base leading-relaxed">{t.story.p1}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to={ROUTES.heritage}
                  className="min-h-11 px-6 py-2.5 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <span>{lang === 'ar' ? 'اكتشف حكايتنا منذ 1850' : 'Explore Our Heritage'}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to={ROUTES.locations}
                  className="min-h-11 px-5 py-2.5 rounded-md border border-[#33201B]/20 text-[#33201B] hover:border-[#7A1C2E] hover:text-[#7A1C2E] text-sm font-semibold inline-flex items-center transition-colors"
                >
                  {lang === 'ar' ? 'فروع البحرين' : 'Visit Branches'}
                </Link>
              </div>
            </div>
          </div>

          {/* Gifting & Catering Dual Editorial Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 sm:p-8 rounded-2xl bg-gradient-to-br from-[#7A1C2E] to-[#4A0F1B] text-[#FAF6F0] border border-[#B38B4D]/45 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C7A266]">
                  <Gift className="w-4 h-4" aria-hidden="true" />
                  <span>{t.gifting.kicker}</span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-balance">
                  {lang === 'ar'
                    ? 'تنسيق صناديق الهدايا والشركات'
                    : 'Bespoke Personal & Corporate Gifting'}
                </h3>
                <p className="text-sm text-[#FAF6F0]/85 leading-relaxed">{t.gifting.desc}</p>
              </div>
              <div>
                <Link
                  to={ROUTES.gifting}
                  className="min-h-11 px-5 py-2.5 rounded-md bg-[#B38B4D] hover:bg-[#9D783E] text-[#241612] text-sm font-bold inline-flex items-center gap-2 transition-colors"
                >
                  <span>{lang === 'ar' ? 'صمّم صندوق هديتك' : 'Customize Gift Boxes'}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="p-7 sm:p-8 rounded-2xl bg-[#33201B] text-[#FAF6F0] border border-[#B38B4D]/35 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="text-xs font-semibold text-[#B38B4D] block">
                  {t.catering.kicker}
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-balance">
                  {t.catering.title}
                </h3>
                <p className="text-sm text-[#FAF6F0]/85 leading-relaxed">{t.catering.desc}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  to={ROUTES.catering}
                  className="min-h-11 px-5 py-2.5 rounded-md bg-[#FAF6F0] hover:bg-white text-[#33201B] text-sm font-bold inline-flex items-center gap-2 transition-colors"
                >
                  <span>{lang === 'ar' ? 'طلب تموين الفعاليات' : 'Request Event Catering'}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </Link>
                {!capabilities.newsletter && (
                  <a
                    href={BRAND_CONFIG.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#C7A266] hover:underline inline-flex items-center gap-1"
                  >
                    <span>{lang === 'ar' ? 'جديدنا على إنستجرام' : 'Updates on Instagram'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
