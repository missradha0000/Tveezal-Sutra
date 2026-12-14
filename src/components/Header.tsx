import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  ChevronRight,
  FileText,
  Globe,
  Image,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { useTheme } from '../context/ThemeContext';
import { CATEGORIES, type CategoryId } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { BrandMonogram } from './BrandLogo';

function CategoryBadgeIcon({ id }: { id: CategoryId }) {
  switch (id) {
    case 'pdf':
      return <FileText className="h-4 w-4" strokeWidth={2.2} />;
    case 'image':
      return <Image className="h-4 w-4" strokeWidth={2.2} />;
    case 'text':
      return <Sparkles className="h-4 w-4" strokeWidth={2.2} />;
    case 'finance':
      return <Calculator className="h-4 w-4" strokeWidth={2.2} />;
    case 'utility':
      return <Wrench className="h-4 w-4" strokeWidth={2.2} />;
  }
}

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { t, lang, setLang, languages, currentLanguage } = useI18n();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerView, setDrawerView] = useState<'main' | 'languages'>('main');
  const [langQuery, setLangQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  // Close drawer & reset sub-view on route change
  useEffect(() => {
    setDrawerOpen(false);
    setDrawerView('main');
  }, [location.pathname, location.hash]);

  // Lock body scroll & close on Escape when drawer is open
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (drawerView === 'languages') {
          setDrawerView('main');
        } else {
          setDrawerOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen, drawerView]);

  const filteredLanguages = useMemo(() => {
    const q = langQuery.trim().toLowerCase();
    if (!q) return languages;
    return languages.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.nativeName.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q),
    );
  }, [langQuery, languages]);

  const openDrawer = () => {
    setDrawerView('main');
    setLangQuery('');
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setDrawerView('main');
  };

  const handleCategoryJump = (categoryId: CategoryId) => {
    closeDrawer();
    navigate(`/all-tools?category=${categoryId}`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-16 border-b border-slate-100 bg-white/95 shadow-[0_2px_12px_rgba(15,23,42,0.05)] backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0B1120]/95 dark:shadow-none">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:gap-8 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
          >
            <BrandMonogram size={32} />
            <span className="font-display text-[19px] font-bold tracking-tight text-slate-900 dark:text-white">
              Tveezal Sutra
            </span>
          </Link>

          {/* Zone 2: Clean Desktop Category Navigation */}
          <nav
            aria-label="Primary tool categories"
            className="hidden lg:flex items-center gap-7"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryJump(cat.id)}
                className="group relative py-1 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5] rounded dark:text-slate-300 dark:hover:text-white cursor-pointer"
              >
                <span>{t[cat.shortNameKey]}</span>
                <span
                  className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full transition-transform duration-150 group-hover:scale-x-100"
                  style={{ backgroundColor: cat.hex }}
                />
              </button>
            ))}
          </nav>

          {/* Zone 3: Clean Light/Dark Toggle & Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.lightMode : t.darkMode}
              title={theme === 'dark' ? t.lightMode : t.darkMode}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5] dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-[20px] w-[20px] text-[#FFCA28]" />
              ) : (
                <Moon
                  className="h-[20px] w-[20px] fill-current text-slate-600"
                  strokeWidth={1.75}
                />
              )}
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={t.menuLabel}
              aria-expanded={drawerOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5] shrink-0 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
            >
              <Menu className="h-5 w-5" strokeWidth={2.1} />
            </button>
          </div>
        </div>
      </header>

      {/* Sleek Modern Slide-Over Drawer (Zero Boxy Grid Clutter) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Smooth Dark Backdrop */}
          <div
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[3px] transition-opacity"
            onClick={closeDrawer}
          />

          {/* Floating Soft-Rounded Drawer Panel */}
          <aside className="relative z-10 flex h-full w-full max-w-[340px] flex-col bg-white shadow-2xl dark:bg-[#0F172A] sm:rounded-s-2xl">
            {/* Drawer Header */}
            <div className="flex h-16 shrink-0 items-center justify-between px-5">
              {drawerView === 'languages' ? (
                <button
                  type="button"
                  onClick={() => setDrawerView('main')}
                  className="inline-flex items-center gap-2 rounded-lg py-1.5 pe-2 text-sm font-bold text-slate-900 transition-colors hover:text-[#1E88E5] dark:text-white dark:hover:text-[#60A5FA] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{t.languageTitle} (30)</span>
                </button>
              ) : (
                <Link
                  to="/"
                  onClick={closeDrawer}
                  className="flex items-center gap-2.5 whitespace-nowrap"
                >
                  <BrandMonogram size={26} />
                  <span className="font-display text-base font-extrabold tracking-tight text-slate-950 dark:text-white">
                    Tveezal Sutra
                  </span>
                </Link>
              )}

              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* SUB-VIEW A: MAIN CLEAN NAVIGATION */}
            {drawerView === 'main' ? (
              <div className="flex flex-1 flex-col justify-between overflow-y-auto px-4 pb-6 pt-2">
                <div className="space-y-6">
                  {/* Primary Explore CTA */}
                  <Link
                    to="/all-tools"
                    onClick={closeDrawer}
                    className="flex w-full items-center justify-between rounded-2xl bg-[#1E88E5] px-4 py-3.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#1976D2]"
                  >
                    <span>Explore All 50 Tools</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  {/* Clean Category List with Real Solid Rounded Icons */}
                  <div>
                    <p className="px-2 text-xs font-semibold text-slate-400 dark:text-slate-500">
                      {t.categoriesHeading}
                    </p>
                    <div className="mt-2 space-y-1">
                      {CATEGORIES.map((cat) => {
                        const count = getToolsByCategory(cat.id).length;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => handleCategoryJump(cat.id)}
                            className="group flex w-full items-center justify-between rounded-xl px-2.5 py-2.5 text-start transition-colors hover:bg-slate-100/80 dark:hover:bg-slate-800/70 cursor-pointer"
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <span
                                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-xs ${cat.solidBg} ${cat.solidText}`}
                              >
                                <CategoryBadgeIcon id={cat.id} />
                              </span>
                              <span className="min-w-0">
                                <span className="block truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                                  {t[cat.nameKey]}
                                </span>
                                <span className="block text-[11px] font-mono tabular-nums text-slate-400 dark:text-slate-500">
                                  {count} {t.toolsCountLabel}
                                </span>
                              </span>
                            </span>
                            <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-600 dark:text-slate-600 dark:group-hover:text-slate-300" />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Clean Language Picker Trigger Row (opens dedicated clean list) */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => setDrawerView('languages')}
                      className="group flex w-full items-center justify-between rounded-xl px-2.5 py-3 text-start transition-colors hover:bg-slate-100/80 dark:hover:bg-slate-800/70 cursor-pointer"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          <Globe className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {t.languageTitle}
                          </span>
                          <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                            {currentLanguage.nativeName} · 30 languages
                          </span>
                        </span>
                      </span>
                      <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>

                {/* Subtle Bottom Links */}
                <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Link
                      to="/blog"
                      onClick={closeDrawer}
                      className="hover:text-slate-950 dark:hover:text-white"
                    >
                      Blog
                    </Link>
                    <Link
                      to="/about"
                      onClick={closeDrawer}
                      className="hover:text-slate-950 dark:hover:text-white"
                    >
                      {t.aboutUs}
                    </Link>
                    <Link
                      to="/contact"
                      onClick={closeDrawer}
                      className="hover:text-slate-950 dark:hover:text-white"
                    >
                      {t.contactUs}
                    </Link>
                    <Link
                      to="/privacy-policy"
                      onClick={closeDrawer}
                      className="hover:text-slate-950 dark:hover:text-white"
                    >
                      {t.privacyPolicy}
                    </Link>
                    <Link
                      to="/terms"
                      onClick={closeDrawer}
                      className="hover:text-slate-950 dark:hover:text-white"
                    >
                      {t.termsConditions}
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              /* SUB-VIEW B: DEDICATED CLEAN 30-LANGUAGE PICKER LIST */
              <div className="flex flex-1 flex-col overflow-hidden px-4 pb-5">
                <div className="relative mb-3 shrink-0">
                  <Search
                    className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={langQuery}
                    onChange={(e) => setLangQuery(e.target.value)}
                    placeholder={t.searchLanguagePlaceholder}
                    autoFocus
                    className="w-full rounded-xl bg-slate-100 py-2.5 ps-10 pe-4 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E88E5] dark:bg-slate-800/90 dark:text-white dark:focus:bg-slate-900"
                  />
                </div>

                <div className="flex-1 space-y-0.5 overflow-y-auto pe-1">
                  {filteredLanguages.map((item) => {
                    const active = item.code === lang;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          setLang(item.code);
                          setDrawerView('main');
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-start transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1E88E5]/12 text-[#1E88E5] dark:bg-[#1E88E5]/20 dark:text-[#60A5FA]'
                            : 'text-slate-800 hover:bg-slate-100/80 dark:text-slate-200 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <span className="flex items-baseline gap-2 min-w-0">
                          <span className="truncate text-sm font-semibold">
                            {item.nativeName}
                          </span>
                          <span className="truncate text-xs text-slate-400 dark:text-slate-500">
                            {item.name}
                          </span>
                        </span>
                        {active && <Check className="h-4 w-4 shrink-0 ms-2" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
