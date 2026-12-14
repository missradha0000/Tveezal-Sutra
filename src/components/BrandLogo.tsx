import { useId } from 'react';

interface BrandMonogramProps {
  size?: number;
  framed?: boolean;
  className?: string;
}

/**
 * Multi-color ribbon 'S' monogram faithful to the Tveezal Sutra brand sheet:
 * Crimson Red (#E53935), Warm Amber (#FFB300), Royal Blue (#1E88E5),
 * Emerald Green (#43A047), and Deep Purple (#8E24AA).
 */
export function BrandMonogram({
  size = 34,
  framed = false,
  className = '',
}: BrandMonogramProps) {
  const uid = useId().replace(/:/g, '');
  const gTop = `ts-top-${uid}`;
  const gLeft = `ts-left-${uid}`;
  const gMid = `ts-mid-${uid}`;
  const gRight = `ts-right-${uid}`;
  const gBot = `ts-bot-${uid}`;

  const svg = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={framed ? '' : className}
    >
      <defs>
        <linearGradient id={gTop} x1="22" y1="8" x2="52" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EF5350" />
          <stop offset="100%" stopColor="#D32F2F" />
        </linearGradient>
        <linearGradient id={gLeft} x1="12" y1="10" x2="26" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E53935" />
          <stop offset="45%" stopColor="#FFB300" />
          <stop offset="100%" stopColor="#FFA000" />
        </linearGradient>
        <linearGradient id={gMid} x1="20" y1="24" x2="54" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1565C0" />
          <stop offset="55%" stopColor="#1E88E5" />
          <stop offset="100%" stopColor="#29B6F6" />
        </linearGradient>
        <linearGradient id={gRight} x1="48" y1="36" x2="28" y2="57" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26A69A" />
          <stop offset="50%" stopColor="#43A047" />
          <stop offset="100%" stopColor="#2E7D32" />
        </linearGradient>
        <linearGradient id={gBot} x1="10" y1="48" x2="40" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7B1FA2" />
          <stop offset="100%" stopColor="#AB47BC" />
        </linearGradient>
      </defs>

      {/* Top Crimson Ribbon */}
      <path
        d="M50.5 8H28.5C22.4 8 17.5 11.2 15.2 16.4L25.6 19.6C26.7 18.2 28.4 17.5 30.8 17.5H45.2L50.5 8Z"
        fill={`url(#${gTop})`}
      />

      {/* Upper-Left Amber Curve */}
      <path
        d="M28.5 8C18.5 8 12.2 13.7 12.2 21.8C12.2 29.8 17.9 35.2 28.2 36.2L31.4 26.8C25.3 26.2 22.8 24.4 22.8 21.4C22.8 18.7 25.1 17.5 29.4 17.5L28.5 8Z"
        fill={`url(#${gLeft})`}
      />

      {/* Central Diagonal Royal Blue Ribbon */}
      <path
        d="M25.6 25.8C29.8 26.2 35.6 26.8 39.2 27.6C47.8 29.3 52.8 34.6 52.8 42.1C52.8 46.2 51.1 49.7 48.2 52.2L40.4 45.4C41.8 44.3 42.6 42.8 42.6 41.1C42.6 38.4 40.3 36.7 35.1 36.1L27.5 35.4C22.8 34.9 19.4 33.4 17.2 31.1L25.6 25.8Z"
        fill={`url(#${gMid})`}
      />

      {/* Lower-Right Emerald Curve */}
      <path
        d="M42.2 40.8C42.2 44.1 39.4 46.4 33.8 46.4H29.5L32.8 56H36.6C46.5 56 52.8 50.3 52.8 42.1C52.8 39.4 52.1 37 50.8 34.9L41.8 38.5C42.1 39.2 42.2 40 42.2 40.8Z"
        fill={`url(#${gRight})`}
      />

      {/* Bottom-Left Deep Purple Tail */}
      <path
        d="M19.8 46.4H35.2C32.4 52.1 28.4 56 21.5 56H12.5L19.8 46.4Z"
        fill={`url(#${gBot})`}
      />
      <path
        d="M12.5 56H33.5C36.8 56 39.6 55.2 41.9 53.9L36.2 46.2C35.1 46.3 33.9 46.4 32.5 46.4H19.4L12.5 56Z"
        fill={`url(#${gBot})`}
        fillOpacity="0.92"
      />
    </svg>
  );

  if (framed) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-slate-200/80 dark:bg-slate-900 dark:ring-slate-700/80 ${className}`}
        style={{ width: size + 10, height: size + 10 }}
      >
        {svg}
      </span>
    );
  }

  return svg;
}

interface BrandWordmarkProps {
  size?: 'sm' | 'md';
}

/**
 * Stacked two-line Tveezal / Sutra wordmark matching the Primary Logo sheet.
 */
export function BrandWordmark({ size = 'md' }: BrandWordmarkProps) {
  const textClass =
    size === 'sm'
      ? 'text-[14.5px] leading-[0.98]'
      : 'text-[16.5px] sm:text-[17.5px] leading-[0.96]';

  return (
    <span
      className={`flex flex-col font-display font-extrabold tracking-tight text-slate-950 dark:text-white ${textClass}`}
    >
      <span>Tveezal</span>
      <span>Sutra</span>
    </span>
  );
}
