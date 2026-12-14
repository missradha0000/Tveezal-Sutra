import {
  CheckCircle2,
  Lock,
  ShieldCheck,
  Smartphone,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { CATEGORY_MAP } from '../../data/categories';
import type { ArticleVisualVariant } from '../../data/toolSeoContent';
import type { ToolIconName } from '../../data/tools';
import { ToolIcon } from '../ToolIcon';

interface ArticleBannerVisualProps {
  category: keyof typeof CATEGORY_MAP;
  icon: ToolIconName;
  variant: ArticleVisualVariant;
  toolName: string;
  articleTitle?: string;
}

/**
 * Clean, bespoke visual banner slot for tool article cards & /blog cards.
 */
export function ArticleBannerVisual({
  category,
  icon,
  variant,
  toolName,
}: ArticleBannerVisualProps) {
  const cat = CATEGORY_MAP[category];

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-gradient-to-br dark:border-slate-800/80 ${cat.accentTintGradient}`}
      aria-hidden="true"
    >
      {/* Subtle geometric radial bloom */}
      <div
        className="pointer-events-none absolute -end-10 -top-10 h-36 w-36 rounded-full opacity-25 blur-2xl dark:opacity-20"
        style={{ backgroundColor: cat.hex }}
      />
      <div
        className="pointer-events-none absolute -bottom-10 -start-10 h-32 w-32 rounded-full opacity-15 blur-2xl dark:opacity-15"
        style={{ backgroundColor: cat.hex }}
      />

      <div className="relative flex h-full w-full items-center justify-center p-5">
        {variant === 'workflow' && (
          <div className="flex w-full max-w-[230px] items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/95">
            <span
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-xs ${cat.solidBg} ${cat.solidText}`}
            >
              <ToolIcon name={icon} className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="truncate text-[11px] font-bold text-slate-900 dark:text-white">
                {toolName}
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full w-4/5 rounded-full"
                  style={{ backgroundColor: cat.hex }}
                />
              </div>
              <div className="h-1.5 w-3/5 rounded-full bg-slate-200/80 dark:bg-slate-700" />
            </div>
          </div>
        )}

        {variant === 'privacy' && (
          <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3.5 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/95">
            <span
              className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-xs ${cat.solidBg} ${cat.solidText}`}
            >
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-900 dark:text-white">
                <Lock className="h-3 w-3" style={{ color: cat.hex }} />
                <span>Device-Only Mode</span>
              </div>
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Zero cloud uploads
              </div>
            </div>
          </div>
        )}

        {variant === 'quality' && (
          <div className="w-full max-w-[230px] rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/95">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-900 dark:text-white">
                <Sparkles className="h-3.5 w-3.5" style={{ color: cat.hex }} />
                <span>Crisp Output</span>
              </span>
              <span
                className={`inline-flex h-6 w-6 items-center justify-center rounded-lg ${cat.solidBg} ${cat.solidText}`}
              >
                <ToolIcon name={icon} className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              <div className="h-8 rounded-lg bg-slate-100 dark:bg-slate-800" />
              <div
                className="h-8 rounded-lg opacity-25"
                style={{ backgroundColor: cat.hex }}
              />
              <div
                className="h-8 rounded-lg opacity-85"
                style={{ backgroundColor: cat.hex }}
              />
            </div>
          </div>
        )}

        {variant === 'mobile' && (
          <div className="flex items-end gap-3">
            <div className="flex h-24 w-32 flex-col justify-between rounded-xl border border-slate-200/80 bg-white/95 p-3 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/95">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-lg ${cat.solidBg} ${cat.solidText}`}
                >
                  <ToolIcon name={icon} className="h-3.5 w-3.5" />
                </span>
                <div className="h-2 w-12 rounded-full bg-slate-200 dark:bg-slate-700" />
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800" />
                <div
                  className="h-2 w-3/4 rounded-full"
                  style={{ backgroundColor: cat.hex }}
                />
              </div>
            </div>
            <div className="flex h-20 w-14 flex-col items-center justify-between rounded-xl border border-slate-200/80 bg-white/95 p-2 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/95">
              <Smartphone className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              <span
                className="h-2.5 w-8 rounded-full"
                style={{ backgroundColor: cat.hex }}
              />
            </div>
          </div>
        )}

        {variant === 'checklist' && (
          <div className="w-full max-w-[220px] space-y-2 rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/95">
            {[0, 1, 2].map((row) => (
              <div key={row} className="flex items-center gap-2.5">
                <CheckCircle2
                  className="h-4 w-4 shrink-0"
                  style={{ color: cat.hex }}
                />
                <div
                  className={`h-2 rounded-full bg-slate-200 dark:bg-slate-700 ${
                    row === 0 ? 'w-4/5' : row === 1 ? 'w-3/5' : 'w-2/3'
                  }`}
                />
              </div>
            ))}
          </div>
        )}

        {variant === 'comparison' && (
          <div className="grid w-full max-w-[235px] grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-slate-200/80 bg-white/85 p-3 dark:border-slate-700/80 dark:bg-slate-900/80">
              <SlidersHorizontal className="h-4 w-4 text-slate-400" />
              <div className="mt-2.5 h-1.5 w-4/5 rounded-full bg-slate-200 dark:bg-slate-700" />
              <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-slate-100 dark:bg-slate-800" />
            </div>
            <div
              className={`rounded-xl p-3 shadow-xs ${cat.solidBg} ${cat.solidText}`}
            >
              <ToolIcon name={icon} className="h-4 w-4" />
              <div className="mt-2.5 h-1.5 w-4/5 rounded-full bg-current opacity-85" />
              <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-current opacity-55" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
