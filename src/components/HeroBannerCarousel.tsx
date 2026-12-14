import { ArrowRight, Check, Download } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { CATEGORIES } from '../data/categories';
import { TOOLS_BY_SLUG } from '../data/tools';
import { downloadRasterImage } from '../utils/downloadAsset';
import { ToolIcon } from './ToolIcon';

const HERO_SHOWCASE_IMG =
  '/src/assets/images/hero_tools_showcase_1797232182257.jpg';

/**
 * Desktop-only floating hero showcase card (hidden on mobile screens):
 * Features our downloadable Swiss geometric suite visual, bold solid central icon,
 * direct tool CTA, and smooth 5-color suite switcher.
 */
export function HeroBannerCarousel() {
  const { t } = useI18n();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CATEGORIES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = CATEGORIES[activeIndex];
  const featuredTool = TOOLS_BY_SLUG[current.featuredSlug];

  const handleDownloadArtwork = async () => {
    await downloadRasterImage(
      HERO_SHOWCASE_IMG,
      'tveezal-sutra-suite-showcase.jpg',
    );
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 1800);
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mx-auto w-full max-w-[460px]"
      aria-label="Featured tool suite preview"
    >
      {/* Soft ambient pastel aura matching active brand category */}
      <div
        className="pointer-events-none absolute -inset-8 rounded-full blur-3xl opacity-45 transition-colors duration-500 dark:opacity-20"
        style={{
          background: `radial-gradient(circle, ${current.hex}40 0%, transparent 65%)`,
        }}
        aria-hidden="true"
      />

      {/* Crisp Elevated Surface */}
      <div className="relative overflow-hidden rounded-[28px] border border-slate-200/85 bg-white shadow-xl shadow-slate-900/[0.06] dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40">
        {/* Clean Downloadable Hero Artwork Header */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-[#F4F7FB] dark:border-slate-800 dark:bg-slate-950">
          <img
            src={HERO_SHOWCASE_IMG}
            alt="Five color-coded minimalist geometric tiles representing Tveezal Sutra tool suites"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={handleDownloadArtwork}
            aria-label="Download hero showcase visual"
            title="Download visual"
            className="absolute bottom-3 end-3 inline-flex h-8 items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/95 px-3 text-[11px] font-bold text-slate-900 shadow-xs backdrop-blur-xs transition-colors hover:bg-white cursor-pointer dark:border-slate-700 dark:bg-slate-900/95 dark:text-white dark:hover:bg-slate-800"
          >
            {downloaded ? (
              <>
                <Check className="h-3 w-3 text-[#43A047]" aria-hidden="true" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Download className="h-3 w-3" aria-hidden="true" />
                <span>Download</span>
              </>
            )}
          </button>
        </div>

        {/* Active Suite Highlight Body */}
        <div className="flex flex-col items-center px-7 pb-8 pt-6 text-center">
          <div className="flex items-center gap-3.5">
            {featuredTool && (
              <div
                className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm transition-all duration-300 ${current.solidBg} ${current.solidText}`}
              >
                <ToolIcon name={featuredTool.icon} className="h-6 w-6" />
              </div>
            )}
            <div className="text-start">
              <p className={`text-[11px] font-bold tracking-wide ${current.accentText}`}>
                {t[current.nameKey]}
              </p>
              <h2 className="font-display text-lg font-extrabold tracking-tight text-slate-950 dark:text-white">
                {featuredTool?.name}
              </h2>
            </div>
          </div>

          <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            {featuredTool?.shortDesc}
          </p>

          {/* Clean Single Action Button */}
          {featuredTool && (
            <Link
              to={`/tools/${featuredTool.slug}`}
              className={`mt-5 inline-flex h-10 items-center gap-2 rounded-xl px-5 text-xs font-bold shadow-xs transition-all hover:opacity-95 whitespace-nowrap ${current.solidButton}`}
            >
              <span>Open {featuredTool.name}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}

          {/* Minimal 5-Color Suite Dots */}
          <div
            className="mt-6 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Tool suites"
          >
            {CATEGORIES.map((cat, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={t[cat.nameKey]}
                  onClick={() => setActiveIndex(idx)}
                  className="p-1 cursor-pointer focus-visible:outline-none"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-200 ${
                      active
                        ? 'w-7'
                        : 'w-2 bg-slate-200 hover:bg-slate-400 dark:bg-slate-700 dark:hover:bg-slate-500'
                    }`}
                    style={active ? { backgroundColor: cat.hex } : undefined}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
