import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { GeometricMotif } from '../../components/GeometricMotif';
import { Reveal } from '../../components/Reveal';
import { SafeImage } from '../../components/SafeImage';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { BRAND_CONFIG } from '../../config/brand';
import { ROUTES } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { getCopy } from '../../data/i18n';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';

export function HeritagePage() {
  const { lang } = useStore();
  const t = getCopy(lang);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  useDocumentMeta({
    title:
      lang === 'ar'
        ? 'حكايتنا منذ 1850 | شويطر ديلايتس'
        : 'Our Heritage Since 1850 | Showaiter Delights',
    description:
      lang === 'ar'
        ? 'تعرّف على تاريخ شويطر ديلايتس في سوق المحرق القديم منذ عام 1850 وإرث المؤسس جاسم محمد شويطر.'
        : 'Discover the heritage of Showaiter Delights in Muharraq since 1850 and founder Jasim Mohammed Showaiter.',
    lang,
    canonicalPath: ROUTES.heritage,
    ogImage: BRAND_CONFIG.assets.heritageArt,
  });

  return (
    <div className="bg-[#FAF6F0]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 pt-8">
        <Breadcrumbs
          lang={lang}
          items={[
            { label: lang === 'ar' ? 'الرئيسية' : 'Home', to: ROUTES.home },
            { label: lang === 'ar' ? 'حكايتنا منذ 1850' : 'Our Heritage' },
          ]}
        />
      </div>

      {/* Editorial Story Split */}
      <section className="py-10 sm:py-16">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E]">
              <GeometricMotif />
              <span>{t.story.kicker}</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#33201B] leading-tight text-balance">
              {t.story.title}
            </h1>

            <div className="space-y-4 text-[#5D4C46] text-base leading-relaxed">
              <p>{t.story.p1}</p>
              <p>{t.story.p2}</p>
              <p>{t.story.p3}</p>
            </div>

            <blockquote className="p-5 sm:p-6 bg-white border border-[#33201B]/12 rounded-xl font-editorial text-lg text-[#7A1C2E] leading-relaxed">
              “{t.story.quote}”
            </blockquote>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to={ROUTES.shop}
                className="min-h-11 px-6 py-2.5 rounded-md bg-[#7A1C2E] hover:bg-[#58111F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>{lang === 'ar' ? 'استعرض الحلويات التراثية' : 'Explore Heritage Confections'}</span>
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={BRAND_CONFIG.aboutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A1C2E] border-b border-[#B38B4D] pb-1 hover:text-[#58111F] transition-colors"
              >
                <span>{t.story.officialStoryLink}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 space-y-4" delayMs={80}>
            <div className="grid grid-cols-12 gap-4 items-stretch">
              <div className="group col-span-7 rounded-2xl overflow-hidden border border-[#B38B4D]/45 bg-[#F2EAE0] shadow-[0_14px_34px_rgba(35,22,19,0.08)]">
                <SafeImage
                  src={BRAND_CONFIG.assets.heritageArt}
                  alt={
                    lang === 'ar'
                      ? 'عمل فني تراثي يجسد تاريخ البحرين وجذور شويطر في المحرق'
                      : 'Heritage artwork depicting Bahrain and Showaiter roots in Muharraq'
                  }
                  loading="eager"
                  className="w-full h-full aspect-[4/5] object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>

              <div className="col-span-5 flex flex-col gap-4 justify-between">
                <div className="group rounded-2xl overflow-hidden border border-[#B38B4D]/45 bg-white shadow-[0_10px_24px_rgba(35,22,19,0.06)]">
                  <SafeImage
                    src={BRAND_CONFIG.assets.boutiqueDisplay}
                    alt={
                      lang === 'ar'
                        ? 'فرع سوق البراحة في ديار المحرق — شويطر ديلايتس'
                        : 'Showaiter Delights boutique architecture at Souq Albaraha, Muharraq'
                    }
                    className="w-full aspect-square object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
                <div className="group rounded-2xl overflow-hidden border border-[#B38B4D]/45 bg-white shadow-[0_10px_24px_rgba(35,22,19,0.06)]">
                  <SafeImage
                    src={BRAND_CONFIG.assets.muharraqCraft}
                    alt={
                      lang === 'ar'
                        ? 'ساحل المحرق وتراث السفن البحرينية التقليدية'
                        : 'Traditional Bahraini dhow silhouette on Muharraq shores'
                    }
                    className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Retail Stores & Showaiter Café Craftsmanship */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-[#33201B] to-[#241612] text-[#FAF6F0]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#B38B4D]">
              <GeometricMotif light />
              <span>{t.experience.kicker}</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold leading-tight text-balance">
              {t.experience.title}
            </h2>
            <p className="text-[#FAF6F0]/85 text-base leading-relaxed">{t.experience.desc}</p>

            <div className="space-y-3">
              {t.experience.items.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-lg bg-white/5 border border-[#B38B4D]/25"
                >
                  <h3 className="text-sm sm:text-base font-bold text-[#B38B4D] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#FAF6F0]/80 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-end">
            <figure className="rounded-xl overflow-hidden border border-[#B38B4D]/35 bg-[#241612]">
              <SafeImage
                src="/images/showaiter/halwa-soft-serve-nashab.jpg"
                alt={
                  lang === 'ar'
                    ? 'آيس كريم الحلوى البحرينية مع رول النشاب من شويطر كافيه'
                    : 'Halwa Soft Serve and Nashab Roll from Showaiter Café'
                }
                className="w-full aspect-[3/4] object-cover"
              />
            </figure>
            <figure className="rounded-xl overflow-hidden border border-[#B38B4D]/35 bg-[#241612]">
              <SafeImage
                src="/images/showaiter/bahraini-rgag-crepe.jpg"
                alt={
                  lang === 'ar'
                    ? 'كريب الرقاق البحريني في غلاف شويطر كافيه'
                    : 'Bahraini Regag Crepe from Showaiter Café'
                }
                className="w-full aspect-square object-cover"
              />
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}
