import { ArrowRight, Check, Play, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useI18n } from '../../context/I18nContext';
import { CATEGORY_MAP } from '../../data/categories';
import type { ToolDefinition } from '../../data/tools';
import { ToolIcon } from '../ToolIcon';

interface ToolWorkspacePlaceholderProps {
  tool: ToolDefinition;
}

/**
 * Wide, sleek, compact horizontal workspace card (strictly NO dotted or dashed borders)
 * designed to hold future Phase 2 client-side tool engines with minimal visual noise.
 */
export function ToolWorkspacePlaceholder({
  tool,
}: ToolWorkspacePlaceholderProps) {
  const { t } = useI18n();
  const category = CATEGORY_MAP[tool.category];
  const [verified, setVerified] = useState(false);

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* Pure Solid Elevated Card — NO dotted or dashed borders anywhere */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_32px_-12px_rgba(15,23,42,0.09)] dark:border-slate-800 dark:bg-slate-900 dark:shadow-[0_14px_36px_-14px_rgba(0,0,0,0.5)]">
        {/* Crisp top category-colored accent rule */}
        <div className="h-1.5 w-full" style={{ backgroundColor: category.hex }} />

        <div className="flex flex-col items-center justify-center px-6 py-8 text-center md:px-10 md:py-10">
          {/* Bold Solid Category Icon */}
          <div
            className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl shadow-sm ${category.solidBg} ${category.solidText}`}
          >
            <ToolIcon name={tool.icon} className="h-6 w-6" />
          </div>

          {/* Short Clean Label */}
          <h2 className="mt-3.5 font-display text-lg font-bold tracking-tight text-slate-950 sm:text-xl dark:text-white">
            {t.workspaceReadyTitle}
          </h2>

          {/* Full Category-Colored Primary CTA Button */}
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setVerified((prev) => !prev)}
              className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl px-7 text-sm font-bold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 ${category.solidButton} ${category.accentRing}`}
            >
              {verified ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Workspace Shell Verified</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  <span>Ready for client-side tool engine</span>
                </>
              )}
            </button>
          </div>

          {/* Minimal Single-Line Input/Output & Local Privacy Note */}
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            <ShieldCheck
              className="h-3.5 w-3.5 shrink-0"
              style={{ color: category.hex }}
              aria-hidden="true"
            />
            <span className="text-slate-700 dark:text-slate-300">{tool.inputHint}</span>
            <ArrowRight
              className="h-3 w-3 shrink-0 text-slate-400 dark:text-slate-500"
              aria-hidden="true"
            />
            <span className="text-slate-700 dark:text-slate-300">{tool.outputHint}</span>
            <span aria-hidden="true" className="hidden text-slate-300 sm:inline dark:text-slate-700">
              ·
            </span>
            <span className="hidden sm:inline">100% browser-based · Zero login</span>
          </div>
        </div>
      </div>
    </div>
  );
}
