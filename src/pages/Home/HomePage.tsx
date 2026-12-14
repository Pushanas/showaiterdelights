import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Eye,
  Gift,
  ShoppingBag,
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
import type { CategoryId } from '../../types';
import { formatBHD } from '../../utils/whatsapp';

type HomeFilterTab = 'featured' | CategoryId;

export function HomePage() {
  const { lang, addToCart, openQuickView, recentlyViewedIds } = useStore();
  const t = getCopy(lang);
  const capabilities = getBackendCapabilities();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const [heroAddedId, setHeroAddedId] = useState<string | null>(null);
  const [homeTab, setHomeTab] = useState<HomeFilterTab>('featured');

  const recentProducts = recentlyViewedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 3);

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

  const curatedFeaturedIds = [
    'national-day-box-2026',
    'royal-halwa',
    'rahash-box',
    'fig-halwa',
    'pecan-nuts-jars',
    'arabic-coffee',
  ];

  const displayedProducts =
    homeTab === 'featured'
      ? curatedFeaturedIds
          .map((id) => PRODUCTS.find((p) => p.id === id))
          .filter((p): p is NonNullable<typeof p> => Boolean(p))
      : homeTab === 'seasonal'
        ? PRODUCTS.filter((p) => p.isSeasonal).slice(0, 6)
        : PRODUCTS.filter((p) => p.category === homeTab).slice(0, 6);

  const showcaseTabs: { id: HomeFilterTab; label: string }[] = [
    { id: 'featured', label: lang === 'ar' ? 'المختارات' : 'Signature' },
    { id: 'halwa', label: lang === 'ar' ? 'الحلوى' : 'Halwa' },
    { id: 'rahash', label: lang === 'ar' ? 'الرهش' : 'Rahash' },
    { id: 'gifts', label: lang === 'ar' ? 'الهدايا' : 'Gift Boxes' },
    { id: 'sweets', label: lang === 'ar' ? 'الحلويات' : 'Sweets' },
    { id: 'snacks', label: lang === 'ar' ? 'السناكس' : 'Snacks' },
    { id: 'coffee', label: lang === 'ar' ? 'القهوة والكافيه' : 'Coffee & Café' },
  ];

  const handleQuickHeroAdd = (productId: string) => {
    addToCart(productId, 1, undefined, { openDrawer: false });
    setHeroAddedId(productId);
    window.setTimeout(() => setHeroAddedId(null), 1500);
  };

  return (
    <div>
      {/* 1. Architectural Split-Screen Luxury Hero — Clean Typography & Transparent Logo */}
      <section className="bg-[#241612] text-[#FAF6F0] border-b border-[#B38B4D]/30 overflow-hidden">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 pt-8 pb-10 sm:pt-12 sm:pb-14 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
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
                    className="min-h-12 px-7 py-3 rounded-lg bg-[#7A1C2E] hover:bg-[#58111F] text-[#FAF6F0] text-sm sm:text-base font-semibold inline-flex items-center gap-2 border border-[#B38B4D]/50 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    to={ROUTES.gifting}
                    className="min-h-12 px-6 py-3 rounded-lg bg-white/8 hover:bg-white/16 text-[#FAF6F0] border border-[#FAF6F0]/30 text-sm sm:text-base font-semibold inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    {t.hero.secondaryCta}
                  </Link>
                </div>
              </div>

              {/* Quiet Unboxed Direct Category Links */}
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
              <div className="relative h-full min-h-[290px] sm:min-h-[380px] lg:min-h-[450px] rounded-2xl overflow-hidden border border-[#B38B4D]/40 bg-[#1B100D] shadow-[0_24px_60px_rgba(0,0,0,0.45)] group">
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

          {/* Direct Quick-Shop Bar from Hero Spread */}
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
                <span>{lang === 'ar' ? 'عرض المتجر الكامل' : 'All Products'}</span>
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
                    className="group bg-[#FAF6F0]/6 hover:bg-[#FAF6F0]/11 border border-[#B38B4D]/22 hover:border-[#B38B4D]/50 rounded-xl p-2.5 flex items-center gap-3 transition-colors"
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

      {/* 2. Interactive Curated Storefront Showcase */}
      <section className="py-14 sm:py-18 bg-[#FAF6F0]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E] mb-2">
                <GeometricMotif />
                <span>{t.catalog.kicker}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#33201B] text-balance">
                {lang === 'ar' ? 'تسوّق تشكيلة شويطر ديلايتس' : 'Curated Storefront Selection'}
              </h2>
            </div>
            <Link
              to={ROUTES.shop}
              className="self-start md:self-auto min-h-11 px-5 py-2.5 rounded-lg bg-[#7A1C2E] hover:bg-[#58111F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <span>
                {t.collections.allButton} ({PRODUCTS.length})
              </span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          {/* Effortless Interactive Category Filter Rail */}
          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-6 border-b border-[#33201B]/10"
            role="tablist"
            aria-label={lang === 'ar' ? 'استعراض سريع للأقسام' : 'Quick category filter'}
          >
            {showcaseTabs.map((tab) => {
              const active = homeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setHomeTab(tab.id)}
                  className={`min-h-9 px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#7A1C2E] text-white'
                      : 'text-[#5D4C46] hover:bg-white hover:text-[#33201B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Collections Directory (7 Independent Category Routes) */}
      <section className="py-14 sm:py-18 bg-white border-y border-[#33201B]/10">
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
                  ? 'اختر القسم المناسب من الحلوى الملكية، الرهش، صناديق الهدايا، والكافيه.'
                  : 'Browse dedicated collections spanning Royal Halwa, Rahash, Gift Boxes, and Showaiter Café.'}
              </p>
            </div>
            <Link
              to={ROUTES.shop}
              className="self-start md:self-auto min-h-10 px-4 py-2 rounded-lg border border-[#33201B]/20 text-[#33201B] hover:border-[#7A1C2E] hover:text-[#7A1C2E] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{lang === 'ar' ? 'الكتالوج الكامل' : 'Full Catalog'}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {COLLECTIONS.map((col, idx) => {
              const copy = lang === 'ar' ? col.ar : col.en;
              return (
                <Reveal key={col.id} delayMs={idx * 40}>
                  <Link
                    to={ROUTES.category(col.slug)}
                    className="group h-full bg-[#FAF6F0]/65 hover:bg-white rounded-2xl overflow-hidden border border-[#33201B]/10 hover:border-[#B38B4D] flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(35,22,19,0.08)]"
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

      {/* 4. Heritage, Gifting & Gulf Concierge Standards */}
      <section className="py-14 sm:py-18 bg-[#FAF6F0]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 space-y-10">
          {/* Heritage Feature Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white border border-[#33201B]/10 rounded-2xl overflow-hidden shadow-[0_12px_34px_rgba(35,22,19,0.05)]">
            <div className="lg:col-span-6 min-h-[280px] bg-[#F2EAE0] overflow-hidden">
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
                  className="min-h-11 px-6 py-2.5 rounded-lg bg-[#7A1C2E] hover:bg-[#58111F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <span>{lang === 'ar' ? 'اكتشف حكايتنا منذ 1850' : 'Explore Our Heritage'}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to={ROUTES.locations}
                  className="min-h-11 px-5 py-2.5 rounded-lg border border-[#33201B]/20 text-[#33201B] hover:border-[#7A1C2E] hover:text-[#7A1C2E] text-sm font-semibold inline-flex items-center transition-colors"
                >
                  {lang === 'ar' ? 'فروع البحرين' : 'Visit Branches'}
                </Link>
              </div>
            </div>
          </div>

          {/* Gifting & Catering Dual Editorial Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 sm:p-8 rounded-2xl bg-gradient-to-br from-[#7A1C2E] to-[#4A0F1B] text-[#FAF6F0] border border-[#B38B4D]/40 flex flex-col justify-between gap-6">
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
                  className="min-h-11 px-5 py-2.5 rounded-lg bg-[#B38B4D] hover:bg-[#9D783E] text-[#241612] text-sm font-bold inline-flex items-center gap-2 transition-colors"
                >
                  <span>{lang === 'ar' ? 'صمّم صندوق هديتك' : 'Customize Gift Boxes'}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="p-7 sm:p-8 rounded-2xl bg-[#33201B] text-[#FAF6F0] border border-[#B38B4D]/30 flex flex-col justify-between gap-6">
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
                  className="min-h-11 px-5 py-2.5 rounded-lg bg-[#FAF6F0] hover:bg-white text-[#33201B] text-sm font-bold inline-flex items-center gap-2 transition-colors"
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

          {/* Unified 4-Pillar House & GCC Hospitality Strip */}
          <div className="bg-white border border-[#33201B]/10 rounded-2xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:rtl:divide-x-reverse lg:divide-[#33201B]/10">
            <div className="lg:pe-6">
              <span className="text-xs font-bold text-[#B38B4D] block mb-1 tabular-nums">
                1850
              </span>
              <h3 className="font-editorial text-lg font-bold text-[#33201B] mb-1">
                {lang === 'ar' ? 'أصالة المحرق' : 'Muharraq Craft'}
              </h3>
              <p className="text-xs text-[#5D4C46] leading-relaxed">
                {lang === 'ar'
                  ? 'وصفات بحرينية متوارثة بالزعفران والهيل والمكسرات المنتقاة.'
                  : 'Time-honored Bahraini recipes crafted with select saffron and cardamom.'}
              </p>
            </div>
            <div className="lg:px-6">
              <span className="text-xs font-bold text-[#B38B4D] block mb-1 tabular-nums">
                01
              </span>
              <h3 className="font-editorial text-lg font-bold text-[#33201B] mb-1">
                {lang === 'ar' ? 'تغليف يحفظ النكهة' : 'Sealed Travel-Ready'}
              </h3>
              <p className="text-xs text-[#5D4C46] leading-relaxed">
                {lang === 'ar'
                  ? 'صناديق أكريليك ورباعية محكمة للإهداء والسفر براً وجواً.'
                  : 'Acrylic and Quad boxes crafted for refined gifting and travel.'}
              </p>
            </div>
            <div className="lg:px-6">
              <span className="text-xs font-bold text-[#B38B4D] block mb-1 tabular-nums">
                02
              </span>
              <h3 className="font-editorial text-lg font-bold text-[#33201B] mb-1">
                {lang === 'ar' ? 'البحرين والكويت والخليج' : 'Bahrain, Kuwait & GCC'}
              </h3>
              <p className="text-xs text-[#5D4C46] leading-relaxed">
                {lang === 'ar'
                  ? 'استلام مباشر في البحرين وتنسيق شحن الهدايا والديوانيات للكويت والخليج.'
                  : 'Branch pickup in Bahrain and dedicated dispatch inquiry for Kuwait & GCC.'}
              </p>
            </div>
            <div className="lg:ps-6">
              <span className="text-xs font-bold text-[#B38B4D] block mb-1 tabular-nums">
                03
              </span>
              <h3 className="font-editorial text-lg font-bold text-[#33201B] mb-1">
                {lang === 'ar' ? 'تأكيد وكونسيرج مباشر' : 'Direct Concierge'}
              </h3>
              <p className="text-xs text-[#5D4C46] leading-relaxed">
                {lang === 'ar'
                  ? 'مراجعة التوفر والأسعار وتفاصيل الإهداء فوراً عبر الواتساب الرسمي.'
                  : 'Live inventory, verified BHD pricing, and gift note confirmation via WhatsApp.'}
              </p>
            </div>
          </div>

          {recentProducts.length > 0 && (
            <div className="pt-2 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#33201B]">
                  {lang === 'ar' ? 'شاهدته مؤخراً' : 'Recently Viewed'}
                </h2>
                <Link
                  to={ROUTES.shop}
                  className="text-xs sm:text-sm font-semibold text-[#7A1C2E] hover:underline"
                >
                  {lang === 'ar' ? 'متابعة التسوق' : 'Continue shopping'}
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recentProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
