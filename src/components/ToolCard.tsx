import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { CATEGORY_MAP } from '../data/categories';
import type { ToolDefinition } from '../data/tools';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolDefinition;
  showCategoryLabel?: boolean;
  /** Retained for backwards compatibility across callers; card stays compact & uniform */
  showActionButton?: boolean;
}

/**
 * Uniform horizontal/compact tool card across both desktop and mobile:
 * - Left: Bold solid category-colored rounded icon badge
 * - Middle: Tool title + crisp 1–2 line subtitle
 * - Right: Subtle chevron disclosure arrow
 */
export function ToolCard({
  tool,
  showCategoryLabel = false,
}: ToolCardProps) {
  const category = CATEGORY_MAP[tool.category];
  const { t } = useI18n();

  return (
    <Link
      to={`/tools/${tool.slug}`}
      className={`group flex min-h-[78px] items-center gap-3.5 rounded-2xl border border-slate-200/85 bg-white px-4 py-3.5 shadow-xs transition-all duration-150 ease-out hover:-translate-y-0.5 hover:shadow-md hover:shadow-slate-900/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:border-slate-800 dark:bg-slate-900 dark:hover:shadow-black/35 dark:focus-visible:ring-offset-[#0B1120] ${category.accentBorderHover} ${category.accentRing}`}
    >
      {/* Left: Bold Solid Category Icon Badge */}
      <span
        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-xs transition-transform duration-150 group-hover:scale-105 ${category.solidBg} ${category.solidText}`}
      >
        <ToolIcon name={tool.icon} className="h-5 w-5" />
      </span>

      {/* Middle: Title & Short 1–2 Line Subtitle */}
      <div className="min-w-0 flex-1">
        {showCategoryLabel && (
          <p className={`text-[11px] font-bold leading-none mb-1 ${category.accentText}`}>
            {t[category.shortNameKey]}
          </p>
        )}
        <h3 className="truncate font-display text-[15px] font-bold tracking-tight text-slate-950 dark:text-white">
          {tool.name}
        </h3>
        <p className="mt-0.5 line-clamp-2 text-[12.5px] leading-snug text-slate-600 dark:text-slate-400">
          {tool.shortDesc}
        </p>
      </div>

      {/* Right: Subtle Chevron Arrow */}
      <ChevronRight
        className="h-4 w-4 shrink-0 text-slate-300 transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-slate-700 dark:text-slate-600 dark:group-hover:text-slate-200"
        aria-hidden="true"
      />
    </Link>
  );
}
