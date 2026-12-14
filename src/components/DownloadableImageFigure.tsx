import { useState } from 'react';

interface DownloadableImageFigureProps {
  src: string;
  alt: string;
  title: string;
  filename?: string;
  accentHex?: string;
  aspectClass?: string;
}

/**
 * Clean, uncluttered studio visual frame with resilient fallback container.
 */
export function DownloadableImageFigure({
  src,
  alt,
  title,
  accentHex = '#1E88E5',
  aspectClass = 'aspect-[16/10]',
}: DownloadableImageFigureProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <figure className="overflow-hidden rounded-[26px] border border-slate-200/85 bg-[#F4F7FB] shadow-md shadow-slate-900/[0.04] dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/35">
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        {!imgError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
            style={{
              background: `linear-gradient(135deg, ${accentHex}18 0%, transparent 100%)`,
            }}
          >
            <p className="font-display text-base font-bold text-slate-900 dark:text-white">
              {title}
            </p>
          </div>
        )}
      </div>
    </figure>
  );
}
