import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function FoodImage({ src, alt, className = '', fallbackTitle }: FoodImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#191919] via-[#121212] to-[#080808] border border-white/10 text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl bg-[#FFD600]/10 border border-[#FFD600]/30 flex items-center justify-center mb-3 text-[#FFD600]">
          <Utensils className="w-6 h-6" />
        </div>
        <span className="font-display uppercase tracking-wide text-sm text-[#FFF5E1]">
          {fallbackTitle || alt}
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
    />
  );
}
