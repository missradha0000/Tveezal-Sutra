import { Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { CATEGORIES } from '../data/categories';
import { BrandMonogram } from './BrandLogo';

const POPULAR_PDF_IMAGE_LINKS = [
  { slug: 'merge-pdf', label: 'Merge PDF' },
  { slug: 'compress-pdf', label: 'Compress PDF' },
  { slug: 'pdf-to-jpg', label: 'PDF to JPG' },
  { slug: 'ai-background-remover', label: 'AI Background Remover' },
  { slug: 'image-compressor', label: 'Image Compressor' },
  { slug: 'image-to-text-ocr', label: 'Image to Text (OCR)' },
];

const POPULAR_TEXT_FINANCE_DEV_LINKS = [
  { slug: 'word-character-counter', label: 'Word & Character Counter' },
  { slug: 'ai-text-summarizer', label: 'AI Text Summarizer' },
  { slug: 'home-car-loan-emi-calculator', label: 'EMI Calculator' },
  { slug: 'sip-mutual-fund-calculator', label: 'SIP Calculator' },
  { slug: 'custom-qr-code-generator', label: 'QR Code Generator' },
  { slug: 'json-formatter-validator', label: 'JSON Formatter' },
];

export function Footer() {
  const { t, currentLanguage } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 border-t border-slate-200/90 bg-[#F8FAFC] dark:border-slate-800/90 dark:bg-[#0B1120]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <BrandMonogram size={30} />
              <span className="font-display text-lg font-extrabold tracking-tight text-slate-950 dark:text-white">
                Tveezal Sutra
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.tagline} {t.footerPrivacyLine}
            </p>
            <div className="mt-5 flex h-1.5 w-36 overflow-hidden rounded-full" aria-hidden="true">
              {CATEGORIES.map((cat) => (
                <span
                  key={cat.id}
                  className="flex-1"
                  style={{ backgroundColor: cat.hex }}
                />
              ))}
            </div>
          </div>

          {/* Column 2: Categories */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
              Categories
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/all-tools?category=${cat.id}`}
                    className="inline-flex items-center gap-2 text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  >
                    <span
                      className="h-2 w-2 rounded-xs shrink-0"
                      style={{ backgroundColor: cat.hex }}
                    />
                    <span>{t[cat.shortNameKey]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Popular PDF & Image */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
              PDF &amp; Image
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {POPULAR_PDF_IMAGE_LINKS.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/tools/${item.slug}`}
                    className="text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Popular Text, Finance & Dev */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
              Smart Utilities
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {POPULAR_TEXT_FINANCE_DEV_LINKS.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/tools/${item.slug}`}
                    className="text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Company & Legal */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
              Company
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/all-tools"
                  className="font-semibold text-[#1E88E5] transition-colors hover:underline dark:text-[#60A5FA]"
                >
                  All 50 Tools
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                >
                  Blog &amp; Guides
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                >
                  {t.aboutUs}
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                >
                  {t.contactUs}
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                >
                  {t.privacyPolicy}
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                >
                  {t.termsConditions}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Language Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800/80 dark:text-slate-400">
          <p>© {year} Tveezal Sutra. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>{t.workspaceZeroLoginNote}</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{currentLanguage.nativeName}</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
