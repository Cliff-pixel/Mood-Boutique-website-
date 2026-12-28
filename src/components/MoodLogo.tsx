interface MoodLogoProps {
  /** 'onDark' renders the refined white-outlined black mOOd lockup on dark navy; 'onLight' renders cleanly on light surfaces. */
  variant?: 'onDark' | 'onLight';
  className?: string;
}

/**
 * Refined vector recreation of the MOOD BOUTIQUE smiling "mOOd" wordmark,
 * tuned for luxury streetwear clarity across light and midnight-navy surfaces.
 */
export function MoodLogo({ variant = 'onLight', className = 'h-9 w-auto' }: MoodLogoProps) {
  const isDark = variant === 'onDark';

  return (
    <svg
      viewBox="0 0 268 112"
      role="img"
      aria-label="mOOd Boutique"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {isDark ? (
        <>
          <g
            stroke="#FFFFFF"
            strokeWidth="9"
            strokeLinejoin="round"
            strokeLinecap="round"
            fill="#FFFFFF"
          >
            <text
              x="6"
              y="68"
              fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
              fontSize="74"
              fontWeight="800"
              letterSpacing="-2"
            >
              m
            </text>
            <ellipse cx="106" cy="44" rx="22" ry="30" />
            <ellipse cx="158" cy="44" rx="22" ry="30" />
            <text
              x="184"
              y="68"
              fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
              fontSize="74"
              fontWeight="800"
              letterSpacing="-1"
            >
              d
            </text>
            <path d="M 72 76 Q 134 103 194 76 Q 134 125 72 76 Z" />
          </g>

          <text
            x="6"
            y="68"
            fill="#071220"
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
            fontSize="74"
            fontWeight="800"
            letterSpacing="-2"
          >
            m
          </text>
          <ellipse cx="106" cy="44" rx="22" ry="30" fill="#071220" />
          <ellipse cx="106" cy="44" rx="10" ry="18" fill="#FFFFFF" />
          <ellipse cx="158" cy="44" rx="22" ry="30" fill="#071220" />
          <ellipse cx="158" cy="44" rx="10" ry="18" fill="#FFFFFF" />
          <text
            x="184"
            y="68"
            fill="#071220"
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
            fontSize="74"
            fontWeight="800"
            letterSpacing="-1"
          >
            d
          </text>

          <path
            d="M 72 76 Q 134 103 194 76 Q 134 125 72 76 Z"
            fill="#FFFFFF"
            stroke="#071220"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <>
          <text
            x="6"
            y="68"
            fill="#071220"
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
            fontSize="74"
            fontWeight="800"
            letterSpacing="-2"
          >
            m
          </text>
          <ellipse cx="106" cy="44" rx="22" ry="30" fill="#071220" />
          <ellipse cx="106" cy="44" rx="10" ry="18" fill="#F5F7FA" />
          <ellipse cx="158" cy="44" rx="22" ry="30" fill="#071220" />
          <ellipse cx="158" cy="44" rx="10" ry="18" fill="#F5F7FA" />
          <text
            x="184"
            y="68"
            fill="#071220"
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
            fontSize="74"
            fontWeight="800"
            letterSpacing="-1"
          >
            d
          </text>
          <path
            d="M 72 76 Q 134 103 194 76 Q 134 125 72 76 Z"
            fill="#FFFFFF"
            stroke="#071220"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}
