import Link from 'next/link';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  subtitle?: string;
  showHindi?: boolean;
}

/**
 * Custom SVG lotus-kalash crest + Cormorant Garamond serif wordmark for Swarnika Jewellers.
 */
export function BrandLogo({
  variant = 'dark',
  subtitle = 'JEWELLERS',
  showHindi = false,
}: BrandLogoProps) {
  const textColor = variant === 'light' ? 'text-cream' : 'text-maroon';
  const subColor = variant === 'light' ? 'text-gold-light' : 'text-muted';

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group focus-visible:outline-none"
      aria-label="Swarnika Jewellers Home"
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        <circle cx="20" cy="20" r="18.5" stroke="#B08A3E" strokeWidth="1.2" />
        <path
          d="M20 9C17.5 13 17.5 17 20 20C22.5 17 22.5 13 20 9Z"
          stroke={variant === 'light' ? '#D9BC7A' : '#B08A3E'}
          strokeWidth="1.3"
          fill={variant === 'light' ? 'rgba(217,188,122,0.2)' : 'rgba(110,20,35,0.08)'}
        />
        <path
          d="M20 20C15.8 18.5 12.8 15 12.5 11.5C15.5 12.5 18 15 20 20Z"
          stroke={variant === 'light' ? '#D9BC7A' : '#B08A3E'}
          strokeWidth="1.2"
        />
        <path
          d="M20 20C24.2 18.5 27.2 15 27.5 11.5C24.5 12.5 22 15 20 20Z"
          stroke={variant === 'light' ? '#D9BC7A' : '#B08A3E'}
          strokeWidth="1.2"
        />
        <path
          d="M14.5 22.5H25.5C26.5 24.5 25.5 29.5 20 30.5C14.5 29.5 13.5 24.5 14.5 22.5Z"
          stroke={variant === 'light' ? '#D9BC7A' : '#B08A3E'}
          strokeWidth="1.3"
        />
        <path
          d="M16 32.5H24"
          stroke={variant === 'light' ? '#D9BC7A' : '#B08A3E'}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-xl sm:text-2xl font-medium tracking-[0.2em] ${textColor}`}
        >
          {showHindi ? 'स्वर्णिका' : 'SWARNIKA'}
        </span>
        <span
          className={`text-[13px] tracking-[0.24em] uppercase mt-0.5 font-medium ${subColor}`}
        >
          {subtitle}
        </span>
      </span>
    </Link>
  );
}

/**
 * Subtle Indian mandala-inspired hairline section divider.
 */
export function HeritageDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 my-4 ${className}`} aria-hidden="true">
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-gold/70" />
      <svg width="24" height="16" viewBox="0 0 24 16" fill="none">
        <path
          d="M12 1L14.8 6.2L20 8L14.8 9.8L12 15L9.2 9.8L4 8L9.2 6.2L12 1Z"
          stroke="#B08A3E"
          strokeWidth="1.1"
          fill="rgba(176,138,62,0.16)"
        />
        <circle cx="1.5" cy="8" r="1" fill="#B08A3E" />
        <circle cx="22.5" cy="8" r="1" fill="#B08A3E" />
      </svg>
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-gold/70" />
    </div>
  );
}
