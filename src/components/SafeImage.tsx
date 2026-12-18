import {useEffect, useState} from 'react';
import {Croissant} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({src, alt, className = '', fallbackTitle}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F8F0E7] via-[#F8DFE3]/60 to-[#EFE2D4] text-[#3B231A] p-6 text-center ${className}`}
      >
        <Croissant className="w-8 h-8 text-[#6B493D] mb-2" strokeWidth={1.5} />
        <span className="font-serif text-base font-medium text-[#3B231A]">
          {fallbackTitle || 'Sweet Cravings'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
