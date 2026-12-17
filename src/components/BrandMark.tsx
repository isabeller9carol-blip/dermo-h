interface BrandMarkProps {
  tone?: 'dark' | 'light';
}

export function BrandMark({ tone = 'dark' }: BrandMarkProps) {
  const textColor = tone === 'light' ? 'text-white' : 'text-roxo';
  const strokeColor = '#C7ED70';
  const accentOutline = tone === 'light' ? 'text-white' : 'text-azul';

  return (
    <span
      className={`inline-flex items-baseline font-sans text-[1.45rem] font-semibold tracking-[-0.04em] leading-none whitespace-nowrap shrink-0 select-none ${textColor}`}
      aria-label="DERMOÔH"
    >
      <span aria-hidden="true">dermo</span>
      <span className={`relative inline-block ${accentOutline}`} aria-hidden="true">
        <svg
          viewBox="0 0 18 10"
          className="absolute -top-[0.34em] left-1/2 h-[0.42em] w-[0.78em] -translate-x-1/2"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2.5 7.5L9 2.25L15.5 7.5"
            stroke={strokeColor}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        o
      </span>
      <span aria-hidden="true" className={accentOutline}>
        h
      </span>
    </span>
  );
}
