interface BrandLogoProps {
  showArabic?: boolean;
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({
  showArabic = false,
  tone = 'light',
  size = 'md',
}: BrandLogoProps) {
  const textColor = tone === 'light' ? 'text-[#F5F0E6]' : 'text-[#10251F]';
  const markSize = size === 'sm' ? 'h-5 w-5' : size === 'lg' ? 'h-8 w-8' : 'h-6 w-6';
  const wordSize =
    size === 'sm'
      ? 'text-lg tracking-[0.26em]'
      : size === 'lg'
        ? 'text-3xl tracking-[0.3em]'
        : 'text-xl tracking-[0.28em]';

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${textColor}`}>
      {/* Subtle Arabian 8-point Rub el Hizb geometric emblem */}
      <svg
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className={`${markSize} shrink-0 text-[#C6A46B]`}
      >
        <rect
          x="7"
          y="7"
          width="22"
          height="22"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <rect
          x="7"
          y="7"
          width="22"
          height="22"
          transform="rotate(45 18 18)"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <circle cx="18" cy="18" r="2.2" fill="currentColor" />
      </svg>
      <span className={`font-display font-semibold uppercase leading-none ${wordSize}`}>
        LAYALI
      </span>
      {showArabic && (
        <span
          lang="ar"
          dir="rtl"
          className="font-arabic text-base text-[#C6A46B] leading-none"
        >
          ليالي
        </span>
      )}
    </span>
  );
}
