interface BrandLogoProps {
  variant?: 'primary' | 'white' | 'dark' | 'mark';
  className?: string;
  compact?: boolean;
}

export function BrandLogo({ variant = 'primary', className = '', compact = false }: BrandLogoProps) {
  const palette = {
    primary: {
      mark: '#B18A59',
      wordmark: '#211B19',
      sub: '#B18A59',
      divider: '#B18A59',
    },
    white: {
      mark: '#C9A472',
      wordmark: '#FFFFFF',
      sub: '#EDE4D8',
      divider: '#C9A472',
    },
    dark: {
      mark: '#211B19',
      wordmark: '#211B19',
      sub: '#211B19',
      divider: '#211B19',
    },
    mark: {
      mark: '#B18A59',
      wordmark: '#211B19',
      sub: '#B18A59',
      divider: '#B18A59',
    },
  }[variant];

  const lotusSvg = (
    <svg
      viewBox="0 0 100 84"
      className={compact ? 'h-9 w-10 shrink-0' : 'h-11 w-12 shrink-0'}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M50 14 C44.5 27, 42.5 41, 50 56 C57.5 41, 55.5 27, 50 14 Z"
        fill={palette.mark}
        fillOpacity="0.14"
        stroke={palette.mark}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M50 22 L50 53"
        stroke={palette.mark}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M48 56 C36 47, 30 34, 33 22 C41 29, 46 41, 48 56 Z"
        fill={palette.mark}
        fillOpacity="0.09"
        stroke={palette.mark}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M52 56 C64 47, 70 34, 67 22 C59 29, 54 41, 52 56 Z"
        fill={palette.mark}
        fillOpacity="0.09"
        stroke={palette.mark}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M46 57 C31 55, 19 46, 17 34 C27 37, 37 45, 46 57 Z"
        stroke={palette.mark}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M54 57 C69 55, 81 46, 83 34 C73 37, 63 45, 54 57 Z"
        stroke={palette.mark}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M24 64 Q50 71 76 64"
        stroke={palette.mark}
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M35 70 Q50 74.5 65 70"
        stroke={palette.mark}
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.75"
      />
      <circle cx="50" cy="8.5" r="2.1" fill={palette.mark} />
    </svg>
  );

  if (variant === 'mark') {
    return (
      <span className={`inline-flex items-center justify-center ${className}`} aria-label="RealSparsh Spa">
        {lotusSvg}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      {lotusSvg}
      <span
        className="h-8 w-px opacity-45 shrink-0"
        style={{ backgroundColor: palette.divider }}
        aria-hidden="true"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-editorial font-medium tracking-[0.22em] uppercase ${
            compact ? 'text-[17px]' : 'text-[21px]'
          }`}
          style={{ color: palette.wordmark }}
        >
          RealSparsh
        </span>
        <span
          className="mt-1 font-display text-[8.5px] font-medium tracking-[0.34em] uppercase opacity-90"
          style={{ color: palette.sub }}
        >
          Spa &middot; Ahmedabad
        </span>
      </span>
    </span>
  );
}
