import {
  ArrowRight,
  Calculator,
  ChevronRight,
  FileText,
  Image,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandMonogram } from '../components/BrandLogo';
import { useI18n } from '../context/I18nContext';
import { CATEGORIES, type CategoryId } from '../data/categories';
import { getToolsByCategory } from '../data/tools';

function CategoryGlyph({ id }: { id: CategoryId }) {
  switch (id) {
    case 'pdf':
      return <FileText className="h-5 w-5" strokeWidth={2.2} />;
    case 'image':
      return <Image className="h-5 w-5" strokeWidth={2.2} />;
    case 'text':
      return <Sparkles className="h-5 w-5" strokeWidth={2.2} />;
    case 'finance':
      return <Calculator className="h-5 w-5" strokeWidth={2.2} />;
    case 'utility':
      return <Wrench className="h-5 w-5" strokeWidth={2.2} />;
  }
}

export function AboutPage() {
  const { t } = useI18n();

  return (
    <main>
      {/* Clean White Header Band */}
      <section className="bg-white pb-14 pt-10 sm:pb-20 sm:pt-14 dark:bg-[#0B1120]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            <Link to="/" className="hover:text-slate-950 dark:hover:text-white">
              Tveezal Sutra
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600" />
            <span className="text-slate-800 dark:text-slate-200">{t.aboutUs}</span>
          </nav>

          <div className="mt-6 flex justify-center">
            <BrandMonogram size={48} framed />
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white [text-wrap:balance]">
            {t.tagline}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Tveezal Sutra brings 50 everyday browser tools under one fast, clutter-free roof—engineered for instant client-side privacy with zero login.
          </p>

          {/* Clean 3-Stat Row */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="font-display text-3xl font-extrabold tabular-nums text-[#E53935] dark:text-[#F87171]">
                50
              </p>
              <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                Focused browser utilities across 5 color-coded suites
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="font-display text-3xl font-extrabold tabular-nums text-[#43A047] dark:text-[#66BB6A]">
                0
              </p>
              <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                Logins, paywalls, or remote server file uploads
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="font-display text-3xl font-extrabold tabular-nums text-[#1E88E5] dark:text-[#60A5FA]">
                30
              </p>
              <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                Global languages supported inside the menu drawer
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Spacious Soft-Gray 5-Suite Brand Architecture Band */}
      <section className="border-t border-slate-200/70 bg-[#F4F7FB] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0F172A]/75">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Our 5 Color-Coded Tool Suites
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
              Each curve of the Tveezal Sutra monogram represents one dedicated browser suite.
            </p>
          </div>

          <div className="mt-10 space-y-3.5">
            {CATEGORIES.map((cat) => {
              const count = getToolsByCategory(cat.id).length;
              return (
                <Link
                  key={cat.id}
                  to={`/all-tools?category=${cat.id}`}
                  className={`group flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 ${cat.accentBorderHover}`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-xs ${cat.solidBg} ${cat.solidText}`}
                    >
                      <CategoryGlyph id={cat.id} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                          {t[cat.nameKey]}
                        </h3>
                        <span className="font-mono text-xs tabular-nums text-slate-400">
                          {cat.hex}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                        {t[cat.subtitleKey]}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap shrink-0 ${cat.solidButton}`}
                  >
                    <span className="font-mono tabular-nums">{count}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
