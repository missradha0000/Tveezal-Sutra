import { ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { CATEGORY_MAP } from '../../data/categories';
import type { ToolDefinition, ToolEditorialBlock } from '../../data/tools';
import { ToolIcon } from '../ToolIcon';

interface ToolVisualSlotProps {
  tool: ToolDefinition;
  kind: ToolEditorialBlock['visualKind'];
  caption: string;
}

/**
 * Clean hero-grade minimalist visual slot paired with below-the-fold editorial blocks.
 */
export function ToolVisualSlot({ tool, kind, caption }: ToolVisualSlotProps) {
  const category = CATEGORY_MAP[tool.category];

  return (
    <figure className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div
        className={`relative flex aspect-[16/10] w-full flex-col items-center justify-center p-8 bg-gradient-to-br ${category.accentTintGradient}`}
      >
        {kind === 'workflow' && (
          <div className="flex w-full max-w-xs items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-md shadow-slate-900/[0.04] dark:border-slate-800 dark:bg-slate-950">
            <span
              className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-xs ${category.solidBg} ${category.solidText}`}
            >
              <ToolIcon name={tool.icon} className="h-6 w-6" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-sm font-bold text-slate-950 dark:text-white">
                {tool.name}
              </p>
              <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                {tool.inputHint}
              </p>
            </div>
            <ArrowRight
              className="h-4 w-4 shrink-0"
              style={{ color: category.hex }}
              aria-hidden="true"
            />
          </div>
        )}

        {kind === 'privacy' && (
          <div className="flex flex-col items-center text-center">
            <span
              className={`inline-flex h-16 w-16 items-center justify-center rounded-3xl shadow-md ${category.solidBg} ${category.solidText}`}
            >
              <Lock className="h-7 w-7" aria-hidden="true" />
            </span>
            <p className="mt-4 font-display text-base font-bold text-slate-950 dark:text-white">
              Local Browser Sandbox
            </p>
            <p className="mt-1 max-w-[240px] text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Files never leave your device during processing.
            </p>
          </div>
        )}

        {kind === 'precision' && (
          <div className="w-full max-w-xs rounded-2xl border border-slate-200/80 bg-white p-5 shadow-md shadow-slate-900/[0.04] dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
              <span>Clean Output Ready</span>
              <CheckCircle2
                className="h-4 w-4"
                style={{ color: category.hex }}
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {tool.outputHint}
            </p>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full w-4/5 rounded-full"
                style={{ backgroundColor: category.hex }}
              />
            </div>
          </div>
        )}
      </div>

      <figcaption className="border-t border-slate-100 bg-slate-50/70 px-5 py-3 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
        {caption}
      </figcaption>
    </figure>
  );
}
