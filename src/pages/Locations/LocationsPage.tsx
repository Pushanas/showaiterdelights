import { ExternalLink, MapPin } from 'lucide-react';
import { GeometricMotif } from '../../components/GeometricMotif';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { ROUTES } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { BRANCHES } from '../../data/branches';
import { getCopy } from '../../data/i18n';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { buildBranchInquiryLink } from '../../utils/whatsapp';

export function LocationsPage() {
  const { lang } = useStore();
  const t = getCopy(lang);

  useDocumentMeta({
    title:
      lang === 'ar'
        ? 'الفروع والمواقع | شويطر ديلايتس البحرين'
        : 'Store Locations in Bahrain | Showaiter Delights',
    description:
      lang === 'ar'
        ? 'استعرض فروع متجر شويطر ديلايتس في مملكة البحرين مع روابط الخرائط المعتمدة.'
        : 'Find verified Showaiter Delights retail locations in Bahrain with map links and store contact.',
    lang,
    canonicalPath: ROUTES.locations,
  });

  return (
    <div className="py-10 sm:py-14 bg-[#FAF6F0]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 space-y-8">
        <Breadcrumbs
          lang={lang}
          items={[
            { label: lang === 'ar' ? 'الرئيسية' : 'Home', to: ROUTES.home },
            { label: lang === 'ar' ? 'الفروع والمواقع' : 'Locations' },
          ]}
        />

        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E]">
            <GeometricMotif />
            <span>{t.branches.kicker}</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#33201B]">
            {t.branches.title}
          </h1>
          <p className="text-[#5D4C46] text-base leading-relaxed">{t.branches.desc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BRANCHES.map((branch) => {
            const info = lang === 'ar' ? branch.ar : branch.en;
            return (
              <article
                key={branch.id}
                className="bg-white border border-[#33201B]/12 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div>
                  <span
                    className={`block text-xs font-semibold mb-2 ${
                      branch.mapVerified ? 'text-[#1E5A3E]' : 'text-[#744D12]'
                    }`}
                  >
                    {branch.mapVerified
                      ? t.branches.verifiedStatus
                      : t.branches.pendingStatus}
                  </span>

                  <h2 className="font-editorial text-2xl font-bold text-[#33201B] mb-2">
                    {info.name}
                  </h2>

                  <p className="text-sm text-[#5D4C46] leading-relaxed flex items-start gap-2 mb-2">
                    <MapPin
                      className="w-4 h-4 text-[#7A1C2E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{info.address}</span>
                  </p>

                  <p className="text-xs text-[#5D4C46]/90 font-medium">{info.hours}</p>

                  {info.verificationNote && (
                    <p className="mt-3 p-3 rounded-md bg-[#FBF4E6] border border-[#B38B4D]/40 text-xs text-[#6B4811] leading-relaxed">
                      {info.verificationNote}
                    </p>
                  )}
                </div>

                <div>
                  {branch.mapVerified && branch.mapUrl ? (
                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-10 px-4 py-2 rounded-md border border-[#7A1C2E] text-[#7A1C2E] hover:bg-[#7A1C2E] hover:text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                    >
                      <span>{t.branches.openMap}</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href={buildBranchInquiryLink(info.name, lang)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-10 px-4 py-2 rounded-md border border-[#33201B]/25 text-[#33201B] hover:border-[#7A1C2E] hover:text-[#7A1C2E] text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                    >
                      <span>{t.branches.confirmBranchWhatsapp}</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
