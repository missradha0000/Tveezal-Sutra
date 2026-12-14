import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { CATEGORIES } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { ToolIcon } from './ToolIcon';

interface CompactAllToolsStripProps {
  currentSlug?: string;
}

/**
 * Calm, compact all-50-tools icon directory positioned directly above the footer.
 * Uses solid color-coded micro-icons and clean unboxed links to stay airy and readable.
 */
export function CompactAllToolsStrip({
  currentSlug,
}: CompactAllToolsStripProps = {}) {
  const { t } = useI18n();

  return (
    <section
      aria-labelledby="compact-directory-heading"
      className="border-t border-slate-200/75 bg-white py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2
              id="compact-directory-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white"
            >
              All 50 Smart Browser Tools
            </h2>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              Jump straight into any utility across our 5 color-coded suites.
            </p>
          </div>
          <Link
            to="/all-tools"
            className="text-xs font-bold text-[#1E88E5] hover:underline whitespace-nowrap shrink-0 dark:text-[#60A5FA]"
          >
            Open Full Category View →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORIES.map((cat) => {
            const catTools = getToolsByCategory(cat.id);
            return (
              <div key={cat.id}>
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
                  <Link
                    to={`/all-tools?category=${cat.id}`}
                    className={`truncate font-display text-xs font-extrabold tracking-wide transition-opacity hover:opacity-80 ${cat.accentText}`}
                  >
                    {t[cat.nameKey]}
                  </Link>
                  <span className="font-mono text-[11px] tabular-nums text-slate-400 dark:text-slate-500 ms-2 shrink-0">
                    {catTools.length}
                  </span>
                </div>

                <ul className="mt-3 space-y-1">
                  {catTools.map((tool) => {
                    const isCurrent = currentSlug === tool.slug;
                    return (
                      <li key={tool.slug}>
                        <Link
                          to={`/tools/${tool.slug}`}
                          aria-current={isCurrent ? 'page' : undefined}
                          className={`group flex items-center gap-2.5 rounded-lg py-1.5 pe-2 text-[13px] transition-colors ${
                            isCurrent
                              ? 'font-bold text-slate-950 dark:text-white'
                              : 'font-medium text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                          }`}
                        >
                          <span
                            className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-transform duration-150 group-hover:scale-105 ${cat.solidBg} ${cat.solidText}`}
                          >
                            <ToolIcon name={tool.icon} className="h-3.5 w-3.5" strokeWidth={2.2} />
                          </span>
                          <span className="truncate">{tool.name}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
