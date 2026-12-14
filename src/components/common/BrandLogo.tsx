import { BRAND_CONFIG } from '../../config/brand';
import type { Language } from '../../types';

interface BrandLogoProps {
  lang: Language;
  variant?: 'header' | 'crest' | 'drawer' | 'hero';
}

export function BrandLogo({ lang, variant = 'header' }: BrandLogoProps) {
  const brandName = lang === 'ar' ? BRAND_CONFIG.brandNameAr : BRAND_CONFIG.brandNameEn;
  const secondaryName = lang === 'ar' ? BRAND_CONFIG.brandNameEn : BRAND_CONFIG.brandNameAr;
  const heritageTag = lang === 'ar' ? BRAND_CONFIG.heritageTagAr : BRAND_CONFIG.heritageTagEn;

  if (variant === 'hero') {
    return (
      <div className="inline-flex flex-wrap items-center gap-4 sm:gap-6">
        <img
          src="/assets/aistudio/IMG_0100_9bdfe910.webp"
          alt={brandName}
          referrerPolicy="no-referrer"
          className="h-24 sm:h-28 w-auto object-contain shrink-0 drop-shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
        />
        <div className="min-w-0 space-y-1">
          <span className="block font-editorial text-[clamp(2rem,3.6vw,3.35rem)] font-bold leading-[1.08] text-[#FAF6F0] tracking-tight">
            {brandName}
          </span>
          <span
            dir={lang === 'ar' ? 'ltr' : 'rtl'}
            className="block font-display-en text-base sm:text-xl font-medium text-[#C7A266] tracking-wide"
          >
            {secondaryName}
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'crest') {
    return (
      <div className="inline-flex items-center gap-3.5 bg-[#FAF6F0] px-4 py-3 rounded-xl border border-[#B38B4D]/55 shadow-sm">
        <div className="w-12 h-12 rounded-lg border border-[#33201B]/18 bg-white/85 flex items-center justify-center p-1.5 shrink-0">
          <img
            src={BRAND_CONFIG.assets.logo}
            alt={brandName}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain mix-blend-multiply"
          />
        </div>
        <div className="min-w-0">
          <span className="block font-editorial text-xl font-bold text-[#33201B] leading-tight whitespace-nowrap">
            {brandName}
          </span>
          <span className="block text-[11px] font-semibold text-[#7A1C2E] tracking-wide mt-0.5 whitespace-nowrap">
            {heritageTag}
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'drawer') {
    return (
      <div className="flex items-center gap-2.5 min-w-0">
        <img
          src={BRAND_CONFIG.assets.logo}
          alt={brandName}
          referrerPolicy="no-referrer"
          className="h-9 w-auto object-contain mix-blend-multiply shrink-0"
        />
        <span className="font-editorial text-lg font-bold text-[#33201B] truncate">
          {brandName}
        </span>
      </div>
    );
  }

  /* Header variant: clean single-row emblem + wordmark directly on ivory header surface (no boxy sticker) */
  return (
    <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
      <div className="h-10 sm:h-11 px-1.5 flex items-center justify-center shrink-0">
        <img
          src={BRAND_CONFIG.assets.logo}
          alt={brandName}
          referrerPolicy="no-referrer"
          className="h-9 sm:h-10 w-auto object-contain mix-blend-multiply transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
      </div>
      <span className="hidden xs:inline sm:inline font-editorial text-lg sm:text-xl font-bold text-[#33201B] leading-none tracking-tight whitespace-nowrap">
        {brandName}
      </span>
    </div>
  );
}
