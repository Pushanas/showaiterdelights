import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';
import { SafeImage } from '../SafeImage';

interface ProductGalleryProps {
  images: string[];
  alt: string;
}

export function ProductGallery({ images, alt }: ProductGalleryProps) {
  const { lang } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  const activeSrc = images[activeIndex] ?? images[0];
  const hasMultiple = images.length > 1;

  const handleStep = (delta: number) => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev + delta + images.length) % images.length);
  };

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-white border border-[#33201B]/12 group">
        <SafeImage
          src={activeSrc}
          alt={alt}
          loading="eager"
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous image'}
              className="absolute top-1/2 start-3 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#33201B] border border-[#33201B]/12 shadow-sm inline-flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
            >
              {lang === 'ar' ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next image'}
              className="absolute top-1/2 end-3 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#33201B] border border-[#33201B]/12 shadow-sm inline-flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
            >
              {lang === 'ar' ? (
                <ChevronLeft className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>

            <span className="absolute bottom-3 end-3 px-2.5 py-1 rounded bg-[#241612]/80 text-[#FAF6F0] text-[11px] font-semibold tabular-nums">
              {activeIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className="flex flex-wrap gap-2.5">
          {images.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={idx === activeIndex}
              aria-label={`${alt} — ${idx + 1}`}
              className={`w-20 h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'border-[#7A1C2E] ring-2 ring-[#7A1C2E]/20'
                  : 'border-[#33201B]/15 opacity-75 hover:opacity-100'
              }`}
            >
              <SafeImage src={src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
