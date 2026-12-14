import {
  ArrowDown,
  Check,
  CheckCircle2,
  Download,
  Lock,
  MonitorSmartphone,
} from 'lucide-react';
import { useState } from 'react';
import { CATEGORY_MAP } from '../../data/categories';
import type { ToolDefinition } from '../../data/tools';
import { downloadGeneratedCardPng } from '../../utils/downloadAsset';
import { ToolIcon } from '../ToolIcon';

interface ToolHowToVisualProps {
  tool: ToolDefinition;
}

/**
 * Crisp side visual panel paired with Section B ("How to Use [Tool Name]").
 * Includes a clean one-click download button exporting a high-DPI PNG workflow graphic.
 */
export function ToolHowToVisual({ tool }: ToolHowToVisualProps) {
  const category = CATEGORY_MAP[tool.category];
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadVisual = () => {
    downloadGeneratedCardPng({
      filename: `tveezal-sutra-${tool.slug}-workflow.png`,
      accentHex: category.hex,
      accentTextHex: tool.category === 'image' ? '#0F172A' : '#FFFFFF',
      categoryLabel: `${tool.category.toUpperCase()} SUITE · HOW TO USE`,
      title: `How to Use ${tool.name}`,
      subtitle: tool.shortDesc,
      steps: [
        `Input: ${tool.inputHint}`,
        'Run locally inside your browser tab',
        `Output: ${tool.outputHint}`,
      ],
    });
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 1800);
  };

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      {/* Subtle category pastel aura */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-[36px] blur-3xl opacity-35 dark:opacity-15"
        style={{
          background: `radial-gradient(circle, ${category.hex}36 0%, transparent 68%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-7 shadow-xl shadow-slate-900/[0.04] sm:p-9 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/35">
        {/* Top clean header row */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm ${category.solidBg} ${category.solidText}`}
            >
              <ToolIcon name={tool.icon} className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-base font-extrabold text-slate-950 dark:text-white">
                {tool.name}
              </p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                100% In-Browser Flow
              </p>
            </div>
          </div>
          <Lock
            className="h-4 w-4 shrink-0"
            style={{ color: category.hex }}
            aria-hidden="true"
          />
        </div>

        {/* Clean 3-Stage Visual Pipeline */}
        <div className="mt-7 space-y-3">
          {/* Stage 1: Input */}
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3.5 dark:bg-slate-800/70">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                Step 1 · Input
              </p>
              <p className="mt-0.5 truncate text-sm font-bold text-slate-900 dark:text-white">
                {tool.inputHint}
              </p>
            </div>
            <span
              className="font-mono text-xs font-bold tabular-nums shrink-0 ms-3"
              style={{ color: category.hex }}
            >
              01
            </span>
          </div>

          <div className="flex justify-center" aria-hidden="true">
            <ArrowDown className="h-4 w-4 text-slate-300 dark:text-slate-600" />
          </div>

          {/* Stage 2: Local Browser Processing */}
          <div
            className={`flex items-center justify-between rounded-2xl px-4 py-3.5 shadow-sm ${category.solidBg} ${category.solidText}`}
          >
            <div className="min-w-0">
              <p className="text-[11px] font-semibold opacity-80">
                Step 2 · Local Tab Engine
              </p>
              <p className="mt-0.5 truncate text-sm font-extrabold">
                Instant Client-Side Processing
              </p>
            </div>
            <MonitorSmartphone className="h-5 w-5 shrink-0 ms-3 opacity-90" />
          </div>

          <div className="flex justify-center" aria-hidden="true">
            <ArrowDown className="h-4 w-4 text-slate-300 dark:text-slate-600" />
          </div>

          {/* Stage 3: Clean Output */}
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3.5 dark:bg-slate-800/70">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                Step 3 · Ready Output
              </p>
              <p className="mt-0.5 truncate text-sm font-bold text-slate-900 dark:text-white">
                {tool.outputHint}
              </p>
            </div>
            <CheckCircle2
              className="h-5 w-5 shrink-0 ms-3"
              style={{ color: category.hex }}
            />
          </div>
        </div>

        {/* Quiet bottom caption + Download Visual button */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800/80">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Files stay on your device
          </p>
          <button
            type="button"
            onClick={handleDownloadVisual}
            aria-label={`Download ${tool.name} workflow visual`}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200/90 bg-slate-50 px-3.5 text-xs font-bold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            {downloaded ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#43A047]" aria-hidden="true" />
                <span>Saved PNG</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Visual</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
