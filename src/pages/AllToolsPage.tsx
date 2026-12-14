import {
  Calculator,
  FileText,
  Image,
  Search,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ToolCard } from '../components/ToolCard';
import { useI18n } from '../context/I18nContext';
import { CATEGORIES, type CategoryId } from '../data/categories';
import { getToolsByCategory, TOOLS } from '../data/tools';

function CategoryGlyph({ id, className = 'h-4 w-4' }: { id: CategoryId; className?: string }) {
  switch (id) {
    case 'pdf':
      return <FileText className={className} strokeWidth={2.2} />;
    case 'image':
      return <Image className={className} strokeWidth={2.2} />;
    case 'text':
      return <Sparkles className={className} strokeWidth={2.2} />;
    case 'finance':
      return <Calculator className={className} strokeWidth={2.2} />;
    case 'utility':
      return <Wrench className={className} strokeWidth={2.2} />;
  }
}

export function AllToolsPage() {
  const { t } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');

  const paramCat = searchParams.get('category') as CategoryId | null;
  const activeCategory: 'all' | CategoryId =
    paramCat && CATEGORIES.some((c) => c.id === paramCat) ? paramCat : 'all';

  const setCategory = (next: 'all' | CategoryId) => {
    if (next === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', next);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const normalizedQuery = query.trim().toLowerCase();

  const groupedSections = useMemo(() => {
    const targetCategories =
      activeCategory === 'all'
        ? CATEGORIES
        : CATEGORIES.filter((c) => c.id === activeCategory);

    return targetCategories
      .map((cat) => {
        const items = getToolsByCategory(cat.id).filter((tool) => {
          if (!normalizedQuery) return true;
          return [tool.name, tool.shortDesc, tool.slug, ...tool.keywords]
            .join(' ')
            .toLowerCase()
            .includes(normalizedQuery);
        });
        return { category: cat, tools: items };
      })
      .filter((section) => section.tools.length > 0);
  }, [activeCategory, normalizedQuery]);

  const totalMatches = useMemo(
    () => groupedSections.reduce((sum, s) => sum + s.tools.length, 0),
    [groupedSections],
  );

  return (
    <main>
      {/* Clean White Header Band matching Hero Quality */}
      <section className="bg-white pb-12 pt-12 sm:pb-16 sm:pt-16 dark:bg-[#0B1120]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white [text-wrap:balance]">
              All 50 Smart Tools
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Organized cleanly across 5 color-coded browser suites—instant, private, and free with zero login.
            </p>

            {/* Hero-matching Integrated Live Search Bar */}
            <div className="relative mx-auto mt-7 max-w-xl">
              <Search
                className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="h-13 w-full rounded-2xl border border-slate-200/90 bg-slate-50/70 ps-11 pe-11 text-sm text-slate-900 shadow-xs transition-all placeholder:text-slate-400 focus:border-[#1E88E5] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1E88E5]/10 dark:border-slate-800 dark:bg-slate-900/90 dark:text-white dark:placeholder:text-slate-500"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={t.clearSearch}
                  className="absolute end-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Crisp Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter by tool category"
            className="mt-9 flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setCategory('all')}
              className={`rounded-xl px-4 py-2.5 text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-slate-950 text-white shadow-sm dark:bg-white dark:text-slate-950'
                  : 'border border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              All Tools ({TOOLS.length})
            </button>

            {CATEGORIES.map((cat) => {
              const count = getToolsByCategory(cat.id).length;
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setCategory(cat.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? `${cat.solidBg} ${cat.solidText} shadow-sm`
                      : 'border border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <span
                    className={
                      selected
                        ? 'opacity-95'
                        : cat.accentText
                    }
                  >
                    <CategoryGlyph id={cat.id} className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    {t[cat.shortNameKey]} ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Spacious Soft-Gray Category-Wise Directory Body */}
      <section className="border-t border-slate-200/70 bg-[#F4F7FB] py-14 sm:py-20 dark:border-slate-800/80 dark:bg-[#0F172A]/75">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            Showing {totalMatches} of {TOOLS.length} tools
          </p>

          {groupedSections.length > 0 ? (
            <div className="mt-8 space-y-16 sm:space-y-20">
              {groupedSections.map(({ category, tools }) => (
                <section
                  key={category.id}
                  id={`all-${category.id}`}
                  className="scroll-mt-24"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-xs ${category.solidBg} ${category.solidText}`}
                      >
                        <CategoryGlyph id={category.id} className="h-5 w-5" />
                      </span>
                      <div>
                        <h2 className="font-display text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
                          {t[category.nameKey]}
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {t[category.subtitleKey]}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-slate-400 dark:text-slate-500">
                      {tools.length} {t.toolsCountLabel}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                    {tools.map((tool) => (
                      <ToolCard key={tool.slug} tool={tool} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-slate-200/80 bg-white p-12 text-center shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t.searchNoResults}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1E88E5] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1976D2] cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
