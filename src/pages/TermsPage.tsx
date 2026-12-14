import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';

export function TermsPage() {
  const { t } = useI18n();

  return (
    <main>
      {/* Clean White Header Band */}
      <section className="bg-white pb-12 pt-10 sm:pb-16 sm:pt-14 dark:bg-[#0B1120]">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            <Link to="/" className="hover:text-slate-950 dark:hover:text-white">
              Tveezal Sutra
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600" />
            <span className="text-slate-800 dark:text-slate-200">
              {t.termsConditions}
            </span>
          </nav>

          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            {t.termsConditions}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Plain-language guidelines for using the 50 free client-side browser utilities on Tveezal Sutra.
          </p>
          <p className="mt-3 text-xs font-medium text-slate-400 dark:text-slate-500">
            Effective December 2026
          </p>
        </div>
      </section>

      {/* Spacious Soft-Gray Document Body */}
      <section className="border-t border-slate-200/70 bg-[#F4F7FB] py-14 sm:py-20 dark:border-slate-800/80 dark:bg-[#0F172A]/75">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-9 rounded-3xl border border-slate-200/80 bg-white p-7 text-[15px] leading-relaxed text-slate-700 shadow-xs sm:p-11 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <section>
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                1. Free &amp; Instant Utility Access
              </h2>
              <p className="mt-2.5">
                All 50 utilities across our PDF, Image &amp; AI Vision, Smart Text, Finance, and Daily Utility categories are provided free of charge for personal, educational, and commercial day-to-day workflows without requiring an account.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8 dark:border-slate-800">
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                2. User Responsibility for Files &amp; Outputs
              </h2>
              <p className="mt-2.5">
                Because operations execute locally on your device, you retain full ownership and responsibility for any files you process, convert, unlock, or distribute. Please ensure you hold the necessary rights before modifying protected files.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8 dark:border-slate-800">
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                3. Financial &amp; Informational Calculators
              </h2>
              <p className="mt-2.5">
                Calculators in the Finance &amp; Calculators category (including EMI, SIP, GST, FD/RD, and BMI tools) provide standard mathematical estimates for planning purposes and do not constitute licensed financial, tax, or medical advice.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8 dark:border-slate-800">
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                4. Service Availability
              </h2>
              <p className="mt-2.5">
                Tveezal Sutra is provided &ldquo;as is&rdquo; without warranties of uninterrupted availability. We continually refine individual tools, accessibility, and browser compatibility over time.
              </p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
