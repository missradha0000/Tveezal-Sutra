import { Link } from 'react-router-dom';
import { CATEGORY_MAP } from '../data/categories';
import { POPULAR_TOOLS } from '../data/tools';
import { ToolIcon } from './ToolIcon';

interface PopularToolsStripProps {
  excludeSlug?: string;
  variant?: 'compact' | 'cards';
  heading?: string;
}

export function PopularToolsStrip({
  excludeSlug,
  variant = 'compact',
  heading,
}: PopularToolsStripProps) {
  const items = POPULAR_TOOLS.filter((tool) => tool.slug !== excludeSlug);

  if (variant === 'cards') {
    return (
      <section aria-label={heading ?? 'Popular tools'} className="space-y-4">
        {heading && (
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {heading}
            </h2>
            <Link
              to="/all-tools"
              className="text-xs font-semibold text-[#1E88E5] hover:underline dark:text-[#60A5FA]"
            >
              All 50 tools →
            </Link>
          </div>
        )}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {items.slice(0, 6).map((tool) => {
            const cat = CATEGORY_MAP[tool.category];
            return (
              <Link
                key={tool.slug}
                to={`/tools/${tool.slug}`}
                className={`group flex flex-col items-center rounded-xl border border-slate-200/90 bg-white px-3 py-4 text-center transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/95 ${cat.accentBorderHover}`}
              >
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl shadow-xs transition-transform duration-150 group-hover:scale-105 ${cat.solidBg} ${cat.solidText}`}
                >
                  <ToolIcon name={tool.icon} className="h-5 w-5" />
                </span>
                <span className="mt-2.5 line-clamp-1 text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {tool.name}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((tool) => {
        const cat = CATEGORY_MAP[tool.category];
        return (
          <Link
            key={tool.slug}
            to={`/tools/${tool.slug}`}
            className={`inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:text-slate-950 whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-white ${cat.accentBorderHover}`}
          >
            <span
              className={`inline-flex h-5 w-5 items-center justify-center rounded-md ${cat.solidBg} ${cat.solidText}`}
            >
              <ToolIcon name={tool.icon} className="h-3 w-3" />
            </span>
            <span>{tool.name}</span>
          </Link>
        );
      })}
    </div>
  );
}
