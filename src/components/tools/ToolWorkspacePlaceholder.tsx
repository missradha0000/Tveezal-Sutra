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
 * Pure solid elevated workspace card (strictly NO dotted or dashed borders)
 * matching the crisp gallery-grade finishing of the homepage hero showcase.
 */
export function ToolWorkspacePlaceholder({
  tool,
}: ToolWorkspacePlaceholderProps) {
  const { t } = useI18n();
  const category = CATEGORY_MAP[tool.category];
  const [verified, setVerified] = useState(false);

  return (
    <div className="relative mx-auto max-w-3xl">
      {/* Subtle soft pastel radial aura matching the hero finish */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-[36px] blur-3xl opacity-35 dark:opacity-15"
        style={{
          background: `radial-gradient(circle, ${category.hex}3A 0%, transparent 65%)`,
        }}
        aria-hidden="true"
      />

      {/* Pure Solid Elevated Card — NO dotted or dashed borders anywhere */}
      <div className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-xl shadow-slate-900/[0.05] dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40">
        {/* Crisp top brand-color accent rule */}
        <div className="h-1.5 w-full" style={{ backgroundColor: category.hex }} />

        <div className="flex flex-col items-center px-6 py-12 text-center sm:px-12 sm:py-16">
          {/* Bold Solid Category Icon */}
          <div
            className={`inline-flex h-20 w-20 items-center justify-center rounded-3xl shadow-md ${category.solidBg} ${category.solidText}`}
          >
            <ToolIcon name={tool.icon} className="h-9 w-9" />
          </div>

          <h2 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[26px] dark:text-white">
            {t.workspaceReadyTitle}
          </h2>

          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {t.workspaceReadyBody}
          </p>

          {/* Full Category-Colored Primary CTA Button */}
          <div className="mt-7">
            <button
              type="button"
              onClick={() => setVerified((prev) => !prev)}
              className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl px-7 text-sm font-bold shadow-sm transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 ${category.solidButton} ${category.accentRing}`}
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

          {verified && (
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Clean Phase 1 workspace active — plug in the client-side {tool.name} engine in Phase 2.
            </p>
          )}

          {/* Clean Unboxed Input -> Output Specification */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="text-slate-700 dark:text-slate-300">{tool.inputHint}</span>
            <ArrowRight
              className="h-3.5 w-3.5 shrink-0"
              style={{ color: category.hex }}
              aria-hidden="true"
            />
            <span className="text-slate-700 dark:text-slate-300">{tool.outputHint}</span>
          </div>
        </div>

        {/* Quiet Bottom Privacy Strip */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-6 py-3.5 text-xs text-slate-500 sm:flex-row sm:px-8 dark:border-slate-800/80 dark:bg-slate-950/50 dark:text-slate-400">
          <span className="inline-flex items-center gap-2 font-medium">
            <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: category.hex }} />
            <span>{t.workspaceZeroLoginNote}</span>
          </span>
          <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
            /tools/{tool.slug}
          </span>
        </div>
      </div>
    </div>
  );
}
