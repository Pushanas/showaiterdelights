import { Link, useParams } from 'react-router-dom';
import { GeometricMotif } from '../../components/GeometricMotif';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { ROUTES } from '../../config/routes';
import { useStore } from '../../contexts/StoreContext';
import { getCopy } from '../../data/i18n';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import type { PolicyKey } from '../../types';

export function LegalPage() {
  const { slug } = useParams();
  const { lang } = useStore();
  const t = getCopy(lang);

  const policyKey: PolicyKey =
    slug === 'terms' || slug === 'faq' ? slug : 'privacy';
  const content = t.policies[policyKey];

  useDocumentMeta({
    title: `${content.title} | ${lang === 'ar' ? 'شويطر ديلايتس' : 'Showaiter Delights'}`,
    description: content.paragraphs[0],
    lang,
    canonicalPath: ROUTES.legal(policyKey),
  });

  const policyLinks: { key: PolicyKey; label: string }[] = [
    { key: 'privacy', label: t.footer.privacy },
    { key: 'terms', label: t.footer.terms },
    { key: 'faq', label: t.footer.faq },
  ];

  return (
    <div className="py-10 sm:py-14 bg-[#FAF6F0]">
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 space-y-8">
        <Breadcrumbs
          lang={lang}
          items={[
            { label: lang === 'ar' ? 'الرئيسية' : 'Home', to: ROUTES.home },
            { label: content.title },
          ]}
        />

        <div className="flex flex-wrap gap-2">
          {policyLinks.map((item) => (
            <Link
              key={item.key}
              to={ROUTES.legal(item.key)}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold border transition-colors ${
                item.key === policyKey
                  ? 'bg-[#7A1C2E] text-white border-[#7A1C2E]'
                  : 'bg-white text-[#33201B] border-[#33201B]/12 hover:border-[#7A1C2E]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <article className="bg-white border border-[#33201B]/12 rounded-2xl p-7 sm:p-10 space-y-5">
          <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#7A1C2E]">
            <GeometricMotif />
            <span>{lang === 'ar' ? 'معلومات والسياسات الرسمية' : 'Official Store Policies'}</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#33201B]">
            {content.title}
          </h1>

          <div className="space-y-4 text-sm sm:text-base text-[#5D4C46] leading-relaxed">
            {content.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
