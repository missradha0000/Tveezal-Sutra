import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  MonitorSmartphone,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Unlock,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CompactAllToolsStrip } from '../components/CompactAllToolsStrip';
import { ArticleBannerVisual } from '../components/tools/ArticleBannerVisual';
import { TOOL_ENGINE_REGISTRY } from '../components/tools/engineRegistry';
import { ToolFaqAccordion } from '../components/tools/ToolFaqAccordion';
import { ToolHowToVisual } from '../components/tools/ToolHowToVisual';
import { ToolWorkspacePlaceholder } from '../components/tools/ToolWorkspacePlaceholder';
import { useI18n } from '../context/I18nContext';
import { CATEGORY_MAP } from '../data/categories';
import {
  getToolArticles,
  getToolFaqs,
  getToolFeatureBlocks,
  getToolHowToSteps,
  type FeatureIconId,
} from '../data/toolSeoContent';
import { TOOLS_BY_SLUG } from '../data/tools';

function FeatureSolidIcon({ name }: { name: FeatureIconId }) {
  switch (name) {
    case 'zap':
      return <Zap className="h-5 w-5" strokeWidth={2.25} />;
    case 'shield':
      return <ShieldCheck className="h-5 w-5" strokeWidth={2.25} />;
    case 'sparkles':
      return <Sparkles className="h-5 w-5" strokeWidth={2.25} />;
    case 'devices':
      return <MonitorSmartphone className="h-5 w-5" strokeWidth={2.25} />;
    case 'unlock':
      return <Unlock className="h-5 w-5" strokeWidth={2.25} />;
    case 'sliders':
      return <SlidersHorizontal className="h-5 w-5" strokeWidth={2.25} />;
  }
}

export function ToolDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useI18n();
  const [showMoreArticles, setShowMoreArticles] = useState(false);

  const tool = slug ? TOOLS_BY_SLUG[slug] : undefined;

  // Reset article expansion & update page SEO title/description on tool change
  useEffect(() => {
    setShowMoreArticles(false);
    if (!tool) return;
    document.title = `${tool.name} — Free Browser Tool | Tveezal Sutra`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        `${tool.shortDesc} 100% client-side, zero login, free forever on Tveezal Sutra.`,
      );
    }
    return () => {
      document.title = 'Tveezal Sutra — Every Smart Tool You Need, in One Place.';
    };
  }, [tool]);

  const featureBlocks = useMemo(
    () => (tool ? getToolFeatureBlocks(tool) : []),
    [tool],
  );
  const howToSteps = useMemo(
    () => (tool ? getToolHowToSteps(tool) : []),
    [tool],
  );
  const toolFaqs = useMemo(() => (tool ? getToolFaqs(tool) : []), [tool]);
  const toolArticles = useMemo(
    () => (tool ? getToolArticles(tool) : []),
    [tool],
  );

  if (!tool) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
          Tool not found
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          We could not locate a utility matching that address. Browse all 50 smart tools below.
        </p>
        <Link
          to="/all-tools"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#1E88E5] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1976D2]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.exploreAll50}</span>
        </Link>
      </main>
    );
  }

  const category = CATEGORY_MAP[tool.category];
  const RegisteredEngine = TOOL_ENGINE_REGISTRY[tool.slug];
  const visibleArticles = showMoreArticles
    ? toolArticles
    : toolArticles.slice(0, 6);

  return (
    <main>
      {/* =================================================================
          TOP: TOOL TITLE (H1), 1-LINE SUBTITLE & PURE SOLID WORKSPACE BOX
         ================================================================= */}
      <section className="bg-white pb-16 pt-8 sm:pb-20 sm:pt-10 dark:bg-[#0B1120]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Quiet Breadcrumb Trail */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            <Link
              to="/"
              className="transition-colors hover:text-slate-950 dark:hover:text-white"
            >
              Tveezal Sutra
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600" />
            <Link
              to={`/all-tools?category=${category.id}`}
              className={`font-semibold transition-colors hover:underline ${category.accentText}`}
            >
              {t[category.nameKey]}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600" />
            <span className="text-slate-800 dark:text-slate-200">{tool.name}</span>
          </nav>

          {/* Centered H1 & 1-Line Subtitle with clean separation above workspace */}
          <div className="mx-auto mt-5 max-w-3xl text-center">
            <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[42px] dark:text-white [text-wrap:balance]">
              {tool.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {tool.shortDesc}
            </p>
          </div>

          {/* Wide, Sleek Solid Workspace Container (NO dotted/dashed borders) */}
          <div className="mt-8 sm:mt-10">
            {RegisteredEngine ? (
              <RegisteredEngine tool={tool} />
            ) : (
              <ToolWorkspacePlaceholder tool={tool} />
            )}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION A — 6 FEATURE BLOCKS (2-COLUMN GRID)
         ================================================================= */}
      <section
        aria-labelledby="tool-features-heading"
        className="border-y border-slate-200/70 bg-[#F4F7FB] py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#0F172A]/75"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="tool-features-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white [text-wrap:balance]"
            >
              Why Use {tool.name} on Tveezal Sutra
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Built for instant speed, dependable quality, and complete in-browser privacy.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
            {featureBlocks.map((block) => (
              <article
                key={block.id}
                className="flex items-start gap-4 sm:gap-5"
              >
                <span
                  className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm ${category.solidBg} ${category.solidText}`}
                >
                  <FeatureSolidIcon name={block.icon} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                    {block.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {block.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION B — "HOW TO USE [TOOL NAME]" + SIDE VISUAL PANEL
         ================================================================= */}
      <section
        aria-labelledby="tool-howto-heading"
        className="bg-white py-20 sm:py-28 dark:bg-[#0B1120]"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Numbered Steps */}
            <div className="lg:col-span-6">
              <p className={`text-xs font-bold ${category.accentText}`}>
                {t[category.nameKey]} · Step-by-Step
              </p>
              <h2
                id="tool-howto-heading"
                className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white [text-wrap:balance]"
              >
                How to Use {tool.name}
              </h2>

              <ol className="mt-8 space-y-6">
                {howToSteps.map((step) => (
                  <li key={step.stepNumber} className="flex items-start gap-4">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-extrabold tabular-nums shadow-xs ${category.solidBg} ${category.solidText}`}
                    >
                      {step.stepNumber}
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Crisp Side Visual Panel */}
            <div className="lg:col-span-6">
              <ToolHowToVisual tool={tool} />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION C — TOOL FAQS (EXPANDABLE TOOL-SPECIFIC Q&A)
         ================================================================= */}
      <section
        aria-label={`${tool.name} frequently asked questions`}
        className="border-y border-slate-200/70 bg-[#F4F7FB] py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#0F172A]/75"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ToolFaqAccordion
            toolName={tool.name}
            category={tool.category}
            faqs={toolFaqs}
          />
        </div>
      </section>

      {/* =================================================================
          SECTION D — 6 TOOL ARTICLES (3-COLUMN GRID) + "SHOW MORE ARTICLES"
         ================================================================= */}
      <section
        aria-labelledby="tool-articles-heading"
        className="bg-white py-20 sm:py-28 dark:bg-[#0B1120]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="tool-articles-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white [text-wrap:balance]"
            >
              Guides &amp; Tips for {tool.name}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Practical articles to help you work faster and keep your files private in the browser.
            </p>
          </div>

          {/* 3-Column Grid of Tailored Guide Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((article) => (
              <Link
                key={article.slug}
                to={`/blog?tool=${tool.slug}&article=${article.slug}`}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200/85 bg-white shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 dark:border-slate-800 dark:bg-slate-900 ${category.accentBorderHover} ${category.accentRing}`}
              >
                <ArticleBannerVisual
                  category={tool.category}
                  icon={tool.icon}
                  variant={article.visualVariant}
                  toolName={tool.name}
                  articleTitle={article.title}
                />

                <div className="flex flex-1 flex-col p-6">
                  {/* Quiet Unboxed Metadata (Zero Pills) */}
                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <span className={category.accentText}>{article.topicLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-bold leading-snug tracking-tight text-slate-950 transition-colors group-hover:text-[#1E88E5] dark:text-white dark:group-hover:text-[#60A5FA]">
                    {article.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3 dark:text-slate-300">
                    {article.summary}
                  </p>

                  <span
                    className={`mt-5 inline-flex items-center gap-1.5 text-xs font-bold ${category.accentText}`}
                  >
                    <span>Read guide</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* "Show more articles" + "Explore Blog" Controls */}
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setShowMoreArticles((prev) => !prev)}
              className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl px-7 text-sm font-bold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${category.solidButton} ${category.accentRing}`}
            >
              <span>
                {showMoreArticles
                  ? 'Show fewer articles'
                  : 'Show more articles'}
              </span>
              {showMoreArticles ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>

            <Link
              to={`/blog?category=${tool.category}`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
            >
              <span>Explore Blog</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION E — ALL 50 TOOLS COMPACT ICON STRIP DIRECTLY ABOVE FOOTER
         ================================================================= */}
      <CompactAllToolsStrip currentSlug={tool.slug} />
    </main>
  );
}
