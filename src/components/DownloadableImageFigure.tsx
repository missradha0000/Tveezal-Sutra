import { Check, Download, Maximize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { downloadRasterImage } from '../utils/downloadAsset';

interface DownloadableImageFigureProps {
  src: string;
  alt: string;
  title: string;
  filename: string;
  accentHex?: string;
  aspectClass?: string;
}

/**
 * Clean, clickable & downloadable visual frame for generated studio artwork.
 * Clicking opens a crisp preview modal; clicking Download saves the image immediately.
 */
export function DownloadableImageFigure({
  src,
  alt,
  title,
  filename,
  accentHex = '#1E88E5',
  aspectClass = 'aspect-[16/10]',
}: DownloadableImageFigureProps) {
  const [imgError, setImgError] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewOpen]);

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await downloadRasterImage(src, filename);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 1800);
  };

  return (
    <>
      <figure className="group relative overflow-hidden rounded-[26px] border border-slate-200/85 bg-[#F4F7FB] shadow-md shadow-slate-900/[0.04] dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/35">
        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          aria-label={`Preview ${title}`}
          className={`relative block w-full overflow-hidden text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E88E5] ${aspectClass}`}
        >
          {!imgError ? (
            <img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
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

          {/* Subtle zoom hint on hover */}
          <span className="pointer-events-none absolute start-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-xl bg-slate-950/60 text-white opacity-0 backdrop-blur-xs transition-opacity duration-150 group-hover:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </button>

        {/* Clean Download Visual Action Button */}
        <button
          type="button"
          onClick={handleDownload}
          aria-label={`Download ${title}`}
          title={`Download ${title}`}
          className="absolute bottom-3.5 end-3.5 inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/95 px-3.5 text-xs font-bold text-slate-900 shadow-sm backdrop-blur-xs transition-all hover:bg-white active:scale-[0.98] whitespace-nowrap cursor-pointer dark:border-slate-700/90 dark:bg-slate-900/95 dark:text-white dark:hover:bg-slate-800"
        >
          {downloaded ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#43A047]" aria-hidden="true" />
              <span>Saved</span>
            </>
          ) : (
            <>
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download</span>
            </>
          )}
        </button>
      </figure>

      {/* Clean Preview Lightbox Modal */}
      {previewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
              <p className="truncate font-display text-sm font-bold text-slate-950 sm:text-base dark:text-white">
                {title}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#1E88E5] px-4 text-xs font-bold text-white transition-colors hover:bg-[#1976D2] whitespace-nowrap cursor-pointer"
                >
                  {downloaded ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Image</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="bg-[#F4F7FB] dark:bg-slate-950">
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
