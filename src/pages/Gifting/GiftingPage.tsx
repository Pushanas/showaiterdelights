import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';
import { GeometricMotif } from '../../components/GeometricMotif';
import { SafeImage } from '../../components/SafeImage';
import { QuadBoxCurator } from '../../components/gifting/QuadBoxCurator';
import { ProductCard } from '../../components/product/ProductCard';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { ROUTES } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { PRODUCTS } from '../../data/catalog';
import { getCopy } from '../../data/i18n';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';

export function GiftingPage() {
  const { lang, addToCart } = useStore();
  const t = getCopy(lang);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  useDocumentMeta({
    title:
      lang === 'ar'
        ? 'صناديق الهدايا الفاخرة | شويطر ديلايتس'
        : 'Luxury Gift Boxes | Showaiter Delights',
    description:
      lang === 'ar'
        ? 'صمّم صندوق الهدايا الرباعي المتنوع أو اطلب صندوق الأكريليك وهدايا الشركات والمناسبات من شويطر ديلايتس.'
        : 'Customize your Assorted Quad Gift Box or shop Acrylic Gift Boxes for personal celebrations and corporate hospitality.',
    lang,
    canonicalPath: ROUTES.gifting,
    ogImage: '/images/showaiter/showaiter-gift-pouches-halwa-table.jpg',
  });

  const giftProducts = PRODUCTS.filter((p) => p.category === 'gifts');

  return (
    <div className="py-10 sm:py-14 bg-[#FAF6F0]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 space-y-12">
        <Breadcrumbs
          lang={lang}
          items={[
            { label: lang === 'ar' ? 'الرئيسية' : 'Home', to: ROUTES.home },
            { label: lang === 'ar' ? 'الهدايا الفاخرة' : 'Luxury Gifting' },
          ]}
        />

        {/* Gifting Hero & Quad Box Studio */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E]">
              <GeometricMotif />
              <span>{t.gifting.kicker}</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#33201B] leading-tight text-balance">
              {t.gifting.title}
            </h1>

            <p className="text-[#5D4C46] text-base leading-relaxed">{t.gifting.desc}</p>

            <QuadBoxCurator />

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => addToCart('acrylic-box', 1, undefined, { openDrawer: true })}
                className="min-h-11 px-5 py-2.5 rounded-md border border-[#7A1C2E] text-[#7A1C2E] hover:bg-[#7A1C2E] hover:text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>{t.gifting.addAcrylicCta}</span>
              </button>

              <Link
                to={ROUTES.catering}
                className="min-h-11 px-5 py-2.5 rounded-md border border-[#33201B]/20 text-[#231613] hover:border-[#7A1C2E] hover:text-[#7A1C2E] text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>{t.gifting.customGiftCta}</span>
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <figure className="rounded-2xl overflow-hidden border border-[#B38B4D]/45 bg-white shadow-[0_18px_42px_rgba(35,22,19,0.09)]">
              <SafeImage
                src="/images/showaiter/showaiter-gift-pouches-halwa-table.jpg"
                alt={
                  lang === 'ar'
                    ? 'صندوق الهدايا المتنوع وحقيبة شويطر ديلايتس الفاخرة'
                    : 'Showaiter Delights Assorted Gift Box and signature carrier bag'
                }
                loading="eager"
                className="w-full aspect-[4/3] object-cover"
              />
            </figure>

            <div className="space-y-3">
              {t.gifting.highlights.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-xl bg-white border border-[#33201B]/12"
                >
                  <h2 className="text-sm sm:text-base font-bold text-[#33201B] mb-1">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#5D4C46] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* All Gift Boxes Grid */}
        <section className="pt-8 border-t border-[#33201B]/12 space-y-6">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#33201B]">
            {lang === 'ar' ? 'صناديق الهدايا المتوفرة' : 'Available Gift Boxes'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {giftProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
