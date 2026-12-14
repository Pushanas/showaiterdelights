import { useEffect, useRef, useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
}: SafeImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFailed(false);
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F2EAE0] text-[#7A1C2E] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <img
          src={BRAND_CONFIG.assets.logo}
          alt={alt}
          referrerPolicy="no-referrer"
          className="h-14 w-auto object-contain opacity-85 mb-2 mix-blend-multiply"
        />
        <span className="text-xs text-[#5D4C46] line-clamp-2 max-w-[22ch]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        loaded || loading === 'eager' ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    />
  );
}
