import {
  Calculator,
  FileStack,
  Image,
  MousePointer2,
  QrCode,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandMonogram } from './BrandLogo';

/**
 * Desktop-only airy Smallpdf-inspired browser workspace illustration (hidden below lg).
 * Floats directly on the open hero canvas with generous breathing room,
 * subtle geometric backdrop planes, a clean interactive workspace canvas,
 * and 5 color-coded solid floating tool badges representing every Tveezal Sutra suite.
 */
export function DesktopHeroIllustration() {
  return (
    <div
      className="relative mx-auto flex w-full max-w-[560px] items-center justify-center py-8 select-none"
      aria-label="Interactive browser workspace illustration"
    >
      {/* Subtle Tilted Soft-Blue Backdrop Shapes (matching Smallpdf's airy floating geometry) */}
      <div
        className="pointer-events-none absolute right-6 top-2 h-52 w-52 rotate-12 rounded-3xl bg-[#EBF3FF]/85 dark:bg-[#1E88E5]/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-3 left-6 h-36 w-36 -rotate-12 rounded-3xl bg-[#EEF2FF]/90 dark:bg-[#8E24AA]/10"
        aria-hidden="true"
      />

      {/* Minimal Geometric Accent Marks (+ and ○) */}
      <span
        className="pointer-events-none absolute left-10 top-12 font-mono text-lg font-bold text-[#FFB300]"
        aria-hidden="true"
      >
        +
      </span>
      <span
        className="pointer-events-none absolute left-16 top-5 h-2.5 w-2.5 rounded-full border-2 border-[#E53935]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute right-14 top-4 font-mono text-lg font-bold text-[#FFB300]"
        aria-hidden="true"
      >
        +
      </span>
      <span
        className="pointer-events-none absolute right-6 top-11 font-mono text-base font-bold text-[#1E88E5]"
        aria-hidden="true"
      >
        ×
      </span>
      <span
        className="pointer-events-none absolute bottom-6 left-24 h-2.5 w-2.5 rounded-full border-2 border-[#43A047]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-8 left-32 font-mono text-sm font-bold text-[#E53935]"
        aria-hidden="true"
      >
        ×
      </span>

      {/* Floating Solid Category Badge 1: Royal Blue (Text Tools) — Top Center */}
      <Link
        to="/tools/word-character-counter"
        title="Word & Character Counter"
        className="absolute -top-1 left-[30%] z-20 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E88E5] text-white shadow-lg shadow-[#1E88E5]/25 transition-transform duration-200 hover:-translate-y-1 hover:scale-105"
      >
        <Sparkles className="h-5 w-5" strokeWidth={2.4} fill="currentColor" fillOpacity={0.22} />
      </Link>

      {/* Floating Solid Category Badge 2: Deep Purple (Utility Tools) — Upper Center-Right */}
      <Link
        to="/tools/custom-qr-code-generator"
        title="Custom QR Code Generator"
        className="absolute top-6 left-[42%] z-20 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#8E24AA] text-white shadow-md shadow-[#8E24AA]/25 transition-transform duration-200 hover:-translate-y-1 hover:scale-105"
      >
        <QrCode className="h-4 w-4" strokeWidth={2.4} />
      </Link>

      {/* Floating Solid Category Badge 3: Crimson Red (PDF Tools) — Mid Left */}
      <Link
        to="/tools/merge-pdf"
        title="Merge PDF"
        className="absolute left-2 top-[44%] z-20 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E53935] text-white shadow-lg shadow-[#E53935]/25 transition-transform duration-200 hover:-translate-y-1 hover:scale-105"
      >
        <FileStack className="h-5 w-5" strokeWidth={2.4} fill="currentColor" fillOpacity={0.22} />
      </Link>

      {/* Floating Solid Category Badge 4: Warm Amber (Image & AI Tools) — Bottom Right */}
      <Link
        to="/tools/ai-background-remover"
        title="AI Background Remover"
        className="absolute bottom-14 right-5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFB300] text-slate-950 shadow-lg shadow-[#FFB300]/30 transition-transform duration-200 hover:-translate-y-1 hover:scale-105"
      >
        <Image className="h-5 w-5" strokeWidth={2.4} fill="currentColor" fillOpacity={0.2} />
      </Link>

      {/* Floating Solid Category Badge 5: Emerald Green (Finance Calculators) — Lower Right */}
      <Link
        to="/tools/gst-calculator"
        title="GST Calculator"
        className="absolute bottom-4 right-14 z-20 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#43A047] text-white shadow-lg shadow-[#43A047]/25 transition-transform duration-200 hover:-translate-y-1 hover:scale-105"
      >
        <Calculator className="h-5 w-5" strokeWidth={2.4} fill="currentColor" fillOpacity={0.2} />
      </Link>

      {/* Central Crisp Browser Workspace Window */}
      <div className="relative z-10 w-[84%] overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.09)] dark:border-slate-700/80 dark:bg-slate-900 dark:shadow-black/45">
        {/* Mini Brand Window Bar */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <BrandMonogram size={18} />
            <span className="font-display text-[11px] font-bold tracking-tight text-slate-800 dark:text-slate-200">
              Tveezal Sutra
            </span>
          </div>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-5 rounded-full bg-[#E53935]/70" />
            <span className="h-1.5 w-5 rounded-full bg-[#FFB300]/80" />
            <span className="h-1.5 w-5 rounded-full bg-[#1E88E5]/70" />
            <span className="h-1.5 w-5 rounded-full bg-[#43A047]/70" />
            <span className="h-1.5 w-5 rounded-full bg-[#8E24AA]/70" />
          </div>
        </div>

        {/* Crisp Workspace Canvas */}
        <div className="bg-[#F4F6FA] p-5 dark:bg-slate-950/75">
          <div className="relative rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            {/* Top Document & Selection Preview Row */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-2.5 pt-1">
                <div className="h-2.5 w-4/5 rounded-full bg-slate-200 dark:bg-slate-700" />
                <div className="h-2.5 w-3/5 rounded-full bg-slate-200/80 dark:bg-slate-700/80" />

                {/* Selected Editable Tag Box */}
                <div className="relative mt-3 inline-block border border-[#3168F6] bg-[#3168F6]/[0.05] px-2.5 py-1">
                  <span className="font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                    100% Local
                  </span>
                  <span className="absolute -left-1 -top-1 h-1.5 w-1.5 border border-[#3168F6] bg-white dark:bg-slate-900" />
                  <span className="absolute -right-1 -top-1 h-1.5 w-1.5 border border-[#3168F6] bg-white dark:bg-slate-900" />
                  <span className="absolute -bottom-1 -left-1 h-1.5 w-1.5 border border-[#3168F6] bg-white dark:bg-slate-900" />
                  <span className="absolute -bottom-1 -right-1 h-1.5 w-1.5 border border-[#3168F6] bg-white dark:bg-slate-900" />
                </div>
              </div>

              {/* Selected Circular Image Bounding Frame */}
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center border border-[#3168F6] bg-[#3168F6]/[0.04] p-2">
                <div className="h-11 w-11 rounded-full bg-[#C7D9FF] dark:bg-[#3168F6]/35" />
                <span className="absolute -left-1 -top-1 h-1.5 w-1.5 border border-[#3168F6] bg-white dark:bg-slate-900" />
                <span className="absolute -right-1 -top-1 h-1.5 w-1.5 border border-[#3168F6] bg-white dark:bg-slate-900" />
                <span className="absolute -bottom-1 -left-1 h-1.5 w-1.5 border border-[#3168F6] bg-white dark:bg-slate-900" />
                <span className="absolute -bottom-1 -right-1 h-1.5 w-1.5 border border-[#3168F6] bg-white dark:bg-slate-900" />
              </div>
            </div>

            {/* Body Document Lines */}
            <div className="mt-4 space-y-2">
              <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800" />
              <div className="h-2 w-11/12 rounded-full bg-slate-100 dark:bg-slate-800" />
              <div className="h-2 w-4/5 rounded-full bg-slate-100 dark:bg-slate-800" />
            </div>

            {/* Bottom Interactive Signature / Vector Curve Box */}
            <div className="mt-4 flex items-center justify-between gap-4">
              <div className="relative h-10 w-32 border border-[#3168F6] bg-[#3168F6]/[0.03] px-2 py-1">
                <svg
                  viewBox="0 0 120 32"
                  fill="none"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M6 24C16 6 28 28 38 14C46 4 54 26 66 15C76 6 88 22 112 12"
                    stroke="#E53935"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute -left-1 -top-1 h-1.5 w-1.5 border border-[#3168F6] bg-white dark:bg-slate-900" />
                <span className="absolute -right-1 -top-1 h-1.5 w-1.5 border border-[#3168F6] bg-white dark:bg-slate-900" />
                <span className="absolute -bottom-1 -left-1 h-1.5 w-1.5 border border-[#3168F6] bg-white dark:bg-slate-900" />
                <span className="absolute -bottom-1 -right-1 h-1.5 w-1.5 border border-[#3168F6] bg-white dark:bg-slate-900" />
              </div>

              <div className="flex-1 space-y-1.5">
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800" />
                <div className="h-2 w-3/4 rounded-full bg-slate-100 dark:bg-slate-800" />
              </div>
            </div>
          </div>
        </div>

        {/* Crisp Pointer Cursor anchored neatly on bottom-right edge */}
        <MousePointer2
          className="pointer-events-none absolute bottom-1 right-[24%] h-7 w-7 fill-slate-950 text-white drop-shadow-md dark:fill-white dark:text-slate-950"
          strokeWidth={1.6}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
