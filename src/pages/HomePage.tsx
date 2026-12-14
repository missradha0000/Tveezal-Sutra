import {
  ArrowRight,
  Calculator,
  ChevronDown,
  ChevronUp,
  FileText,
  Image,
  Search,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CompactAllToolsStrip } from '../components/CompactAllToolsStrip';
import { DesktopHeroIllustration } from '../components/DesktopHeroIllustration';
import { FaqSection } from '../components/FaqSection';
import { HomepageFeatureSections } from '../components/HomepageFeatureSections';
import { ToolCard } from '../components/ToolCard';
import { useI18n } from '../context/I18nContext';
import { CATEGORIES, type CategoryId } from '../data/categories';
import { getToolsByCategory, TOOLS, TOOLS_BY_SLUG } from '../data/tools';

const MOBILE_PREVIEW_COUNT = 3;

/** Six flagship tools spanning all 5 suites for the desktop grid below the hero */
const FEATURED_SIX_SLUGS = [
  'merge-pdf',
  'compress-pdf',
  'ai-background-remover',
  'word-character-counter',
  'home-car-loan-emi-calculator',
  'custom-qr-code-generator',
];

function CategoryQuickIcon({ id }: { id: CategoryId }) {
  const props = {
    className: 'h-3.5 w-3.5',
    strokeWidth: 2.4,
    fill: 'currentColor',
    fillOpacity: 0.2,
    'aria-hidden': true as const,
  };
  switch (id) {
    case 'pdf':
      return <FileText {...props} />;
    case 'image':
      return <Image {...props} />;
    case 'text':
      return <Sparkles {...props} />;
    case 'finance':
      return <Calculator {...props} />;
    case 'utility':
      return <Wrench {...props} />;
  }
}

export function HomePage() {
  const { t } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileExpanded, setMobileExpanded] = useState<Record<CategoryId, boolean>>({
    pdf: false,
    image: false,
    text: false,
    finance: false,
    utility: false,
  });
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];
    return TOOLS.filter((tool) =>
      [tool.name, tool.shortDesc, tool.slug, tool.category, ...tool.keywords]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [normalizedQuery]);

  const featuredSix = useMemo(
    () => FEATURED_SIX_SLUGS.map((slug) => TOOLS_BY_SLUG[slug]).filter(Boolean),
    [],
  );

  const toggleMobileCategory = (id: CategoryId) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <main>
      {/* =================================================================
          1. RESPONSIVE HERO SPLIT:
             - Desktop (lg+): Smallpdf-inspired 2-column hero (left-aligned copy + right airy workspace visual)
             - Mobile (<lg): Exact plain open-canvas screen (NO side visual)
         ================================================================= */}
      <section
        className={`flex flex-col justify-center bg-white transition-all dark:bg-[#0B1120] ${
          normalizedQuery
            ? 'py-10 sm:py-12'
            : 'min-h-[calc(100svh-4rem)] pb-12 pt-10 lg:min-h-[600px] lg:py-20'
        }`}
      >
        <div className="mx-auto w-full max-w-md px-6 sm:max-w-xl lg:max-w-7xl lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* LEFT COLUMN (Mobile full-width open canvas / Desktop left-aligned column) */}
            <div className="text-start">
              <h1 className="font-display text-[30px] font-extrabold leading-[1.15] tracking-tight text-[#1A1A1A] sm:text-4xl lg:text-[52px] lg:leading-[1.08] dark:text-white [text-wrap:balance]">
                {t.tagline}
              </h1>

              <p className="mt-4 max-w-lg text-[14.5px] leading-relaxed text-[#5F6368] sm:text-base lg:mt-5 lg:text-lg dark:text-slate-400">
                All the tools you need for productivity, design, and development — fast, simple, and free.
              </p>

              {/* Rounded Elevated Search Input */}
              <div className="relative mt-7 max-w-lg">
                <Search
                  className="pointer-events-none absolute start-4 top-1/2 h-[19px] w-[19px] -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for a tool..."
                  aria-label={t.searchPlaceholder}
                  className="h-[52px] w-full rounded-2xl border border-slate-300/80 bg-[#F7F8FA] ps-12 pe-12 text-[15px] text-slate-900 shadow-[0_6px_22px_rgba(15,23,42,0.08)] transition-all placeholder:text-slate-500 focus:border-[#3168F6] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#3168F6]/12 dark:border-slate-700/90 dark:bg-slate-900 dark:text-white dark:shadow-black/35 dark:placeholder:text-slate-400"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={t.clearSearch}
                    className="absolute end-3.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : (
                  <kbd className="pointer-events-none hidden lg:inline-flex absolute end-4 top-1/2 -translate-y-1/2 items-center rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-500">
                    /
                  </kbd>
                )}
              </div>

              {!normalizedQuery && (
                <>
                  {/* MOBILE-ONLY: Exact 2-Button Soft Pair (PDF Tools & Image Tools) + Centered CTA */}
                  <div className="lg:hidden">
                    <div className="mt-14 flex items-center justify-center gap-3.5">
                      <Link
                        to="/all-tools?category=pdf"
                        className="inline-flex h-10 items-center justify-center rounded-xl bg-[#D8E7FF] px-5 text-[14px] font-medium text-[#4A74B8] transition-colors hover:bg-[#C6DDFF] whitespace-nowrap dark:bg-[#1E88E5]/20 dark:text-[#93C5FD] dark:hover:bg-[#1E88E5]/30"
                      >
                        PDF Tools
                      </Link>
                      <Link
                        to="/all-tools?category=image"
                        className="inline-flex h-10 items-center justify-center rounded-xl bg-[#E3DAFF] px-5 text-[14px] font-medium text-[#6B4EC4] transition-colors hover:bg-[#D7C9FF] whitespace-nowrap dark:bg-[#8E24AA]/25 dark:text-[#D8B4FE] dark:hover:bg-[#8E24AA]/35"
                      >
                        Image Tools
                      </Link>
                    </div>

                    <div className="mt-16 text-center">
                      <Link
                        to="/all-tools"
                        className="inline-flex h-[52px] min-w-[228px] items-center justify-center rounded-2xl bg-[#3168F6] px-10 text-[15.5px] font-semibold text-white shadow-[0_10px_24px_rgba(49,104,246,0.34)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#2557D6] active:translate-y-0 whitespace-nowrap"
                      >
                        Explore All Tools
                      </Link>
                    </div>
                  </div>

                  {/* DESKTOP-ONLY (lg+): Primary Blue CTA + Quick Category Chips Left-Aligned */}
                  <div className="hidden lg:block">
                    <div className="mt-7 flex flex-wrap items-center gap-3.5">
                      <Link
                        to="/all-tools"
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#3168F6] px-7 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(49,104,246,0.28)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#2557D6] whitespace-nowrap shrink-0"
                      >
                        <span>Explore All Tools</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Zero Login · 100% Client-Side · Free Forever
                      </span>
                    </div>

                    {/* Desktop Quick Category Shortcuts */}
                    <div className="mt-6 flex flex-wrap items-center gap-2">
                      {CATEGORIES.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/all-tools?category=${cat.id}`}
                          className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 ${cat.accentSoftBg} ${cat.accentText}`}
                        >
                          <span
                            className={`inline-flex h-4 w-4 items-center justify-center rounded ${cat.solidBg} ${cat.solidText}`}
                          >
                            <CategoryQuickIcon id={cat.id} />
                          </span>
                          <span>{t[cat.shortNameKey]}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* RIGHT COLUMN (Desktop ONLY — strictly hidden on Mobile) */}
            {!normalizedQuery && (
              <div className="hidden lg:flex items-center justify-center">
                <DesktopHeroIllustration />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Live Search Results Mode */}
      {normalizedQuery ? (
        <section
          aria-live="polite"
          className="border-t border-slate-200/80 bg-[#F4F7FB] py-14 dark:border-slate-800 dark:bg-[#0F172A]/75"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 dark:border-slate-800">
              <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                Search results{' '}
                <span className="font-mono text-sm font-normal tabular-nums text-slate-500 dark:text-slate-400">
                  ({searchResults.length})
                </span>
              </h2>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-[#1E88E5] hover:underline dark:text-[#60A5FA] cursor-pointer"
              >
                {t.clearSearch}
              </button>
            </div>

            {searchResults.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {searchResults.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} showCategoryLabel />
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {t.searchNoResults}
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#1E88E5] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1976D2] cursor-pointer"
                >
                  {t.clearSearch}
                </button>
              </div>
            )}
          </div>
        </section>
      ) : (
        <>
          {/* =================================================================
              2. BELOW THE FOLD: ALL 5 CATEGORY BUTTONS + POPULAR & MOBILE STACKS
             ================================================================= */}
          <section
            id="popular-tools"
            className="scroll-mt-20 border-y border-slate-200/70 bg-[#F4F7FB] py-16 sm:py-24 dark:border-slate-800/80 dark:bg-[#0F172A]/75"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white [text-wrap:balance]">
                  Most Popular Smart Tools
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
                  5 color-coded browser suites—zero login, instant, and 100% private on your device.
                </p>
              </div>

              {/* All 5 Color-Coded Category Quick Buttons below the fold */}
              <div
                aria-label="All 5 tool categories"
                className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-2.5"
              >
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/all-tools?category=${cat.id}`}
                    className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold shadow-xs transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 ${cat.solidButton} ${cat.accentRing}`}
                  >
                    <CategoryQuickIcon id={cat.id} />
                    <span>{t[cat.shortNameKey]}</span>
                  </Link>
                ))}
              </div>

              {/* Desktop & Tablet: Consistent 3x2 Horizontal Tool Cards */}
              <div className="mt-10 hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {featuredSix.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} showCategoryLabel />
                ))}
              </div>

              {/* Mobile: Ordered 5-Category Stack (PDF -> Image & AI -> Text -> Finance -> Utility) */}
              <div className="mt-10 space-y-9 md:hidden">
                {CATEGORIES.map((cat) => {
                  const catTools = getToolsByCategory(cat.id);
                  const isExpanded = mobileExpanded[cat.id];
                  const shown = isExpanded
                    ? catTools
                    : catTools.slice(0, MOBILE_PREVIEW_COUNT);

                  return (
                    <div key={cat.id} id={`category-${cat.id}`} className="scroll-mt-20">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className={`font-display text-base font-extrabold ${cat.accentText}`}>
                          {t[cat.nameKey]}
                        </h3>
                        <button
                          type="button"
                          onClick={() => toggleMobileCategory(cat.id)}
                          aria-expanded={isExpanded}
                          className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg px-3.5 py-1.5 text-xs font-bold shadow-xs cursor-pointer whitespace-nowrap shrink-0 ${cat.solidButton}`}
                        >
                          <span>
                            {isExpanded ? t.showLess : `${t.seeAll} (${catTools.length})`}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>

                      <div className="mt-3 grid grid-cols-1 gap-3">
                        {shown.map((tool) => (
                          <ToolCard key={tool.slug} tool={tool} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Centered "Explore All Tools" CTA */}
              <div className="mt-12 text-center">
                <Link
                  to="/all-tools"
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#3168F6] px-8 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#2557D6] whitespace-nowrap"
                >
                  <span>Explore All Tools</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>

          {/* =================================================================
              3. SPACIOUS ALTERNATING DOWNLOADABLE VISUAL + SHORT COPY SECTIONS
             ================================================================= */}
          <HomepageFeatureSections />

          {/* =================================================================
              4. EXPANDABLE '+' FAQ ACCORDION + "VIEW ALL QUESTIONS"
             ================================================================= */}
          <div className="border-t border-slate-200/70 bg-[#F4F7FB] dark:border-slate-800/80 dark:bg-[#0F172A]/60">
            <FaqSection />
          </div>

          {/* =================================================================
              5. COMPACT ALL-50-TOOLS SOLID ICON STRIP DIRECTLY ABOVE FOOTER
             ================================================================= */}
          <CompactAllToolsStrip />
        </>
      )}
    </main>
  );
}
