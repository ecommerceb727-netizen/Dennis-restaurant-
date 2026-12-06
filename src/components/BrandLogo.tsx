interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

export function BrandLogo({ size = 'md', showWordmark = true, className = '' }: BrandLogoProps) {
  const iconDimensions =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-9 h-9';
  const textSize =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0`}
        aria-hidden="true"
      >
        <rect x="2" y="2" width="60" height="60" rx="14" fill="#191919" stroke="#FFD600" strokeWidth="2.5" />
        <circle cx="32" cy="32" r="21" fill="#080808" stroke="#E51B23" strokeWidth="2" />
        <path
          d="M22 20V44M22 20H31C37.6274 20 43 25.3726 43 32C43 38.6274 37.6274 44 31 44H22"
          stroke="#FFF5E1"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M28 27.5H31.5C34.2614 27.5 36.5 29.5147 36.5 32C36.5 34.4853 34.2614 36.5 31.5 36.5H28V27.5Z"
          fill="#FFD600"
        />
        <path
          d="M46 13L47.5 16.5L51 18L47.5 19.5L46 23L44.5 19.5L41 18L44.5 16.5L46 13Z"
          fill="#FFD600"
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-display font-bold uppercase tracking-tight text-[#FFF5E1] whitespace-nowrap shrink-0 ${textSize}`}
        >
          Dennis <span className="text-[#FFD600]">Restaurant</span>
        </span>
      )}
    </span>
  );
}
