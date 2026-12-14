import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';

export function PrivacyPolicyPage() {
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
            <span className="text-slate-800 dark:text-slate-200">{t.privacyPolicy}</span>
          </nav>

          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            {t.privacyPolicy}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Your files, text, and calculations stay strictly on your device. Every utility runs locally with zero account walls.
          </p>
          <p className="mt-3 text-xs font-medium text-slate-400 dark:text-slate-500">
            Last updated December 2026
          </p>
        </div>
      </section>

      {/* Spacious Soft-Gray Document Body */}
      <section className="border-t border-slate-200/70 bg-[#F4F7FB] py-14 sm:py-20 dark:border-slate-800/80 dark:bg-[#0F172A]/75">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-9 rounded-3xl border border-slate-200/80 bg-white p-7 text-[15px] leading-relaxed text-slate-700 shadow-xs sm:p-11 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <section>
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                1. Zero Login &amp; Zero Personal Profiles
              </h2>
              <p className="mt-2.5">
                You never need to register, sign in, or share an email address to use any of the 50 tools on Tveezal Sutra. We do not build user accounts, store passwords, or maintain cloud histories of your tool activity.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8 dark:border-slate-800">
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                2. 100% Client-Side Processing
              </h2>
              <p className="mt-2.5">
                PDF documents, images, text drafts, financial figures, and developer payloads processed through our utilities remain inside your browser memory. When you refresh or close a tab, temporary working memory is cleared by your browser automatically.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8 dark:border-slate-800">
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                3. Local Browser Preferences
              </h2>
              <p className="mt-2.5">
                We store only lightweight interface preferences in your browser&apos;s{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                  localStorage
                </code>
                —specifically your chosen Light/Dark theme and your preferred display language among our 30 supported languages. You can clear these at any time through your browser settings.
              </p>
            </section>

            <section className="border-t border-slate-100 pt-8 dark:border-slate-800">
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                4. Contact Inquiries
              </h2>
              <p className="mt-2.5">
                If you reach out voluntarily through our{' '}
                <Link
                  to="/contact"
                  className="font-semibold text-[#1E88E5] hover:underline dark:text-[#60A5FA]"
                >
                  Contact page
                </Link>
                , any details you provide are used strictly to respond to your message or improve the suite.
              </p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
