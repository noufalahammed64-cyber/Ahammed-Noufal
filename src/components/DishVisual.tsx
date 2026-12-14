import {useState} from 'react';

interface DishVisualProps {
  src?: string;
  alt: string;
  title: string;
  arabicTitle?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function DishVisual({
  src,
  alt,
  title,
  arabicTitle,
  className = '',
  imgClassName = '',
  priority = false,
}: DishVisualProps) {
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(src) && !hasError;

  if (!showImage) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#10251F] via-[#151614] to-[#1D201B] p-6 text-center ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-[#C6A46B]/25"
        />
        <svg
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 h-8 w-8 text-[#C6A46B]/70"
        >
          <rect
            x="10"
            y="10"
            width="28"
            height="28"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <rect
            x="10"
            y="10"
            width="28"
            height="28"
            transform="rotate(45 24 24)"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <circle cx="24" cy="24" r="3" fill="currentColor" />
        </svg>
        {arabicTitle && (
          <p lang="ar" dir="rtl" className="font-arabic text-sm text-[#C6A46B] mb-1">
            {arabicTitle}
          </p>
        )}
        <p className="font-display text-lg font-medium tracking-wide text-[#F5F0E6]/90 line-clamp-2 max-w-[18ch]">
          {title}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${imgClassName}`}
    />
  );
}
