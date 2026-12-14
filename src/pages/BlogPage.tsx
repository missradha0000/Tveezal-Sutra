import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Search,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CompactAllToolsStrip } from '../components/CompactAllToolsStrip';
import { ArticleBannerVisual } from '../components/tools/ArticleBannerVisual';
import { ToolIcon } from '../components/ToolIcon';
import { useI18n } from '../context/I18nContext';
import { CATEGORIES, CATEGORY_MAP, type CategoryId } from '../data/categories';
import {
  getGlobalBlogArticles,
  getToolArticles,
  type ToolArticleItem,
} from '../data/toolSeoContent';
import { TOOLS_BY_SLUG } from '../data/tools';

const VALID_CATEGORIES = new Set<CategoryId>([
  'pdf',
  'image',
  'text',
  'finance',
  'utility',
]);

const PAGE_SIZE = 9;

export function BlogPage() {
  const { t } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const paramCat = searchParams.get('category');
  const activeCategory: CategoryId | 'all' =
    paramCat && VALID_CATEGORIES.has(paramCat as CategoryId)
      ? (paramCat as CategoryId)
      : 'all';

  const paramToolSlug = searchParams.get('tool');
  const paramArticleSlug = searchParams.get('article');

  const globalArticles = useMemo(() => getGlobalBlogArticles(), []);

  // Resolve active article reader if linked from a tool page or blog card
  const selectedArticle: ToolArticleItem | undefined = useMemo(() => {
    if (!paramArticleSlug) return undefined;
    if (paramToolSlug && TOOLS_BY_SLUG[paramToolSlug]) {
      const fromTool = getToolArticles(TOOLS_BY_SLUG[paramToolSlug]).find(
        (item) => item.slug === paramArticleSlug,
      );
      if (fromTool) return fromTool;
    }
    return globalArticles.find((item) => item.slug === paramArticleSlug);
  }, [paramArticleSlug, paramToolSlug, globalArticles]);

  useEffect(() => {
    document.title = selectedArticle
      ? `${selectedArticle.title} | Tveezal Sutra Blog`
      : 'Guides & Articles — Tveezal Sutra Blog';
    return () => {
      document.title = 'Tveezal Sutra — Every Smart Tool You Need, in One Place.';
    };
  }, [selectedArticle]);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return globalArticles.filter((article) => {
      const matchesCat =
        activeCategory === 'all' || article.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return [
        article.title,
        article.summary,
        article.toolName,
        article.topicLabel,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [activeCategory, globalArticles, query]);

  const displayedArticles = filteredArticles.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArticles.length;

  const setCategoryFilter = (cat: CategoryId | 'all') => {
    setVisibleCount(PAGE_SIZE);
    const next = new URLSearchParams(searchParams);
    next.delete('article');
    next.delete('tool');
    if (cat === 'all') {
      next.delete('category');
    } else {
      next.set('category', cat);
    }
    setSearchParams(next);
  };

  const openArticle = (article: ToolArticleItem) => {
    const next = new URLSearchParams(searchParams);
    next.set('tool', article.toolSlug);
    next.set('article', article.slug);
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeArticle = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('article');
    next.delete('tool');
    setSearchParams(next);
  };

  const selectedTool = selectedArticle
    ? TOOLS_BY_SLUG[selectedArticle.toolSlug]
    : undefined;
  const selectedCategory = selectedArticle
    ? CATEGORY_MAP[selectedArticle.category]
    : undefined;

  return (
    <main>
      {/* =================================================================
          BAND 1: CLEAN WHITE HEADER, SEARCH & CATEGORY FILTER TABS
         ================================================================= */}
      <section className="bg-white pb-12 pt-10 sm:pb-14 sm:pt-14 dark:bg-[#0B1120]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white [text-wrap:balance]">
              Guides &amp; Browser Tool Articles
            </h1>
            <p className="mt-3.5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Practical tips on working faster with PDF, image, text, finance, and developer utilities—100% locally in your browser.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative mx-auto mt-8 max-w-xl">
            <Search
              className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search guides by tool name or topic..."
              aria-label="Search blog articles"
              className="h-13 w-full rounded-2xl border border-slate-200/90 bg-slate-50/70 ps-11 pe-11 text-sm text-slate-900 shadow-xs transition-all placeholder:text-slate-400 focus:border-[#1E88E5] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1E88E5]/10 dark:border-slate-800 dark:bg-slate-900/90 dark:text-white dark:placeholder:text-slate-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute end-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Interactive Color-Coded Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter articles by category"
            className="mt-7 flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setCategoryFilter('all')}
              className={`inline-flex h-10 items-center rounded-xl px-4 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-slate-950 text-white shadow-xs dark:bg-white dark:text-slate-950'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-950 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              All Guides ({globalArticles.length})
            </button>

            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`inline-flex h-10 items-center rounded-xl px-4 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? `${cat.solidBg} ${cat.solidText} shadow-xs`
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-950 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {t[cat.shortNameKey]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          BAND 2: ACTIVE GUIDE READER (WHEN OPENED) + 3-COLUMN ARTICLE GRID
         ================================================================= */}
      <section className="border-t border-slate-200/70 bg-[#F4F7FB] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0F172A]/75">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Active Guide Reader Card */}
          {selectedArticle && selectedTool && selectedCategory && (
            <article className="mb-14 overflow-hidden rounded-[28px] border border-slate-200/85 bg-white shadow-md shadow-slate-900/[0.04] dark:border-slate-800 dark:bg-slate-900">
              <div
                className="h-1.5 w-full"
                style={{ backgroundColor: selectedCategory.hex }}
              />
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 flex flex-col justify-center bg-slate-50/70 p-6 sm:p-8 dark:bg-slate-950/40">
                  <div className="overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800">
                    <ArticleBannerVisual
                      category={selectedArticle.category}
                      icon={selectedTool.icon}
                      variant={selectedArticle.visualVariant}
                      toolName={selectedTool.name}
                      articleTitle={selectedArticle.title}
                    />
                  </div>
                </div>

                <div className="p-6 sm:p-10 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <span className={selectedCategory.accentText}>
                        {selectedArticle.topicLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedArticle.readTime}</span>
                    </div>

                    <button
                      type="button"
                      onClick={closeArticle}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>All articles</span>
                    </button>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white [text-wrap:balance]">
                    {selectedArticle.title}
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {selectedArticle.summary}
                  </p>

                  <div className="mt-6">
                    <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                      Key Takeaways
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {selectedArticle.keyTakeaways.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: selectedCategory.hex }}
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      to={`/tools/${selectedTool.slug}`}
                      className={`inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold shadow-xs transition-colors whitespace-nowrap shrink-0 ${selectedCategory.solidButton}`}
                    >
                      <ToolIcon name={selectedTool.icon} className="h-4 w-4" />
                      <span>Open {selectedTool.name}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* 3-Column Article Grid */}
          {displayedArticles.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {displayedArticles.map((article) => {
                  const cat = CATEGORY_MAP[article.category];
                  const tool = TOOLS_BY_SLUG[article.toolSlug];
                  if (!tool) return null;

                  return (
                    <article
                      key={article.slug}
                      className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200/85 bg-white shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 ${cat.accentBorderHover}`}
                    >
                      <button
                        type="button"
                        onClick={() => openArticle(article)}
                        className="flex flex-1 flex-col text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E88E5]"
                      >
                        <ArticleBannerVisual
                          category={article.category}
                          icon={tool.icon}
                          variant={article.visualVariant}
                          toolName={tool.name}
                          articleTitle={article.title}
                        />

                        <div className="flex flex-1 flex-col p-6">
                          <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                            <span className={cat.accentText}>
                              {article.topicLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{article.readTime}</span>
                          </div>

                          <h2 className="mt-2.5 font-display text-lg font-bold leading-snug tracking-tight text-slate-950 transition-colors group-hover:text-[#1E88E5] dark:text-white dark:group-hover:text-[#60A5FA]">
                            {article.title}
                          </h2>

                          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3 dark:text-slate-300">
                            {article.summary}
                          </p>
                        </div>
                      </button>

                      <div className="flex items-center justify-between border-t border-slate-100 px-6 py-3.5 text-xs dark:border-slate-800/80">
                        <button
                          type="button"
                          onClick={() => openArticle(article)}
                          className={`inline-flex items-center gap-1 font-bold cursor-pointer ${cat.accentText}`}
                        >
                          <span>Read guide</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        <Link
                          to={`/tools/${tool.slug}`}
                          className="font-semibold text-slate-500 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                        >
                          Try {tool.name}
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>

              {hasMore && (
                <div className="mt-12 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#1E88E5] px-7 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1976D2] whitespace-nowrap cursor-pointer"
                  >
                    <span>Show more articles</span>
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-3xl border border-slate-200/85 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No guides matched your search. Try another tool name or reset your filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategoryFilter('all');
                }}
                className="mt-4 inline-flex h-10 items-center rounded-xl bg-[#1E88E5] px-5 text-xs font-bold text-white transition-colors hover:bg-[#1976D2] cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =================================================================
          BAND 3: ALL 50 TOOLS COMPACT ICON STRIP DIRECTLY ABOVE FOOTER
         ================================================================= */}
      <CompactAllToolsStrip />
    </main>
  );
}
