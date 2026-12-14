import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  ChevronDown,
  ChevronRight,
  FileText,
  Globe,
  Image,
  LayoutGrid,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { useTheme } from '../context/ThemeContext';
import { CATEGORIES, type CategoryId } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { BrandMonogram } from './BrandLogo';
import { ToolIcon } from './ToolIcon';

/** Five direct popular tool quick-launch links shown in desktop top navigation */
const DESKTOP_QUICK_TOOLS = [
  { slug: 'merge-pdf', label: 'Merge PDF' },
  { slug: 'compress-pdf', label: 'Compress PDF' },
  { slug: 'ai-background-remover', label: 'AI BG Remover' },
  { slug: 'gst-calculator', label: 'GST Calculator' },
  { slug: 'custom-qr-code-generator', label: 'QR Generator' },
];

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
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [langPopoverOpen, setLangPopoverOpen] = useState(false);
  const [langQuery, setLangQuery] = useState('');
  const megaMenuCloseTimer = useRef<number | null>(null);
  const langPopoverRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Close all menus on route change
  useEffect(() => {
    setDrawerOpen(false);
    setDrawerView('main');
    setMegaMenuOpen(false);
    setLangPopoverOpen(false);
  }, [location.pathname, location.hash, location.search]);

  // Lock body scroll & close on Escape for drawer / mega-menu / popover
  useEffect(() => {
    if (!drawerOpen && !megaMenuOpen && !langPopoverOpen) return;

    const prevOverflow = drawerOpen ? document.body.style.overflow : '';
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (megaMenuOpen) setMegaMenuOpen(false);
        if (langPopoverOpen) setLangPopoverOpen(false);
        if (drawerOpen) {
          if (drawerView === 'languages') {
            setDrawerView('main');
          } else {
            setDrawerOpen(false);
          }
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      if (drawerOpen) document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen, drawerView, megaMenuOpen, langPopoverOpen]);

  // Close desktop language popover on outside click
  useEffect(() => {
    if (!langPopoverOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        langPopoverRef.current &&
        !langPopoverRef.current.contains(e.target as Node)
      ) {
        setLangPopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [langPopoverOpen]);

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

  const cancelMegaClose = () => {
    if (megaMenuCloseTimer.current !== null) {
      window.clearTimeout(megaMenuCloseTimer.current);
      megaMenuCloseTimer.current = null;
    }
  };

  const scheduleMegaClose = () => {
    cancelMegaClose();
    megaMenuCloseTimer.current = window.setTimeout(() => {
      setMegaMenuOpen(false);
    }, 150);
  };

  const openDrawer = () => {
    setMegaMenuOpen(false);
    setLangPopoverOpen(false);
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
    setMegaMenuOpen(false);
    navigate(`/all-tools?category=${categoryId}`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-16 w-full border-b border-slate-100 bg-white/95 shadow-[0_2px_12px_rgba(15,23,42,0.05)] backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0B1120]/95 dark:shadow-none">
        <div className="flex h-full w-full items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
          {/* LEFT EDGE: Brand Wordmark + Desktop "Tools ▾" Mega-Menu Trigger */}
          <div className="flex items-center gap-4 lg:gap-5 shrink-0">
            <Link
              to="/"
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
            >
              <BrandMonogram size={32} />
              <span className="font-display text-[19px] font-bold tracking-tight text-slate-900 dark:text-white">
                Tveezal Sutra
              </span>
            </Link>

            {/* Desktop "Tools ▾" Grid Button (md and above) */}
            <div
              className="hidden md:block"
              onMouseEnter={() => {
                cancelMegaClose();
                setLangPopoverOpen(false);
                setMegaMenuOpen(true);
              }}
              onMouseLeave={scheduleMegaClose}
            >
              <button
                type="button"
                aria-expanded={megaMenuOpen}
                aria-haspopup="true"
                onClick={() => {
                  setLangPopoverOpen(false);
                  setMegaMenuOpen((prev) => !prev);
                }}
                className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5] ${
                  megaMenuOpen
                    ? 'border-[#1E88E5]/25 bg-[#E8F1FE] text-[#1E88E5] dark:border-[#1E88E5]/40 dark:bg-[#1E88E5]/20 dark:text-[#60A5FA]'
                    : 'border-slate-200/90 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700/90 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <LayoutGrid className="h-4 w-4" strokeWidth={2.2} />
                <span>Tools</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    megaMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {/* CENTER AREA (Desktop lg+): 5 Direct Popular Tool Quick-Launch Shortcuts */}
          <nav
            aria-label="Popular quick-launch tools"
            className="hidden lg:flex flex-1 items-center justify-center gap-6 xl:gap-9"
          >
            {DESKTOP_QUICK_TOOLS.map((item) => (
              <Link
                key={item.slug}
                to={`/tools/${item.slug}`}
                className="text-sm font-medium text-slate-700 transition-colors hover:text-[#1E88E5] whitespace-nowrap shrink-0 dark:text-slate-300 dark:hover:text-[#60A5FA]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* RIGHT ZONE: Light/Dark Toggle, Desktop Language Selector, Menu Icon (Zero Login/Pricing) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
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

            {/* Desktop 30-Language Selector Dropdown (md and above) */}
            <div className="relative hidden md:block" ref={langPopoverRef}>
              <button
                type="button"
                aria-expanded={langPopoverOpen}
                aria-haspopup="listbox"
                aria-label={t.languageTitle}
                onClick={() => {
                  setMegaMenuOpen(false);
                  setLangQuery('');
                  setLangPopoverOpen((prev) => !prev);
                }}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5] dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <Globe className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                <span className="uppercase">{currentLanguage.code}</span>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </button>

              {langPopoverOpen && (
                <div className="absolute end-0 mt-2 w-72 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/50">
                  <div className="border-b border-slate-100 p-2.5 dark:border-slate-800">
                    <div className="relative">
                      <Search
                        className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        value={langQuery}
                        onChange={(e) => setLangQuery(e.target.value)}
                        placeholder={t.searchLanguagePlaceholder}
                        autoFocus
                        className="w-full rounded-xl bg-slate-100 py-2 ps-8 pe-3 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E88E5] dark:bg-slate-800 dark:text-white dark:focus:bg-slate-950"
                      />
                    </div>
                  </div>
                  <div className="max-h-72 space-y-0.5 overflow-y-auto p-1.5">
                    {filteredLanguages.map((item) => {
                      const active = item.code === lang;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => {
                            setLang(item.code);
                            setLangPopoverOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-start text-xs transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1E88E5]/12 font-bold text-[#1E88E5] dark:bg-[#1E88E5]/20 dark:text-[#60A5FA]'
                              : 'font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span className="truncate">
                            {item.nativeName}{' '}
                            <span className="text-slate-400 dark:text-slate-500">
                              · {item.name}
                            </span>
                          </span>
                          {active && <Check className="h-3.5 w-3.5 shrink-0 ms-2" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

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

        {/* =================================================================
            DESKTOP FULL-WIDTH 5-COLUMN MEGA-MENU (ALL 50 TOOLS)
           ================================================================= */}
        {megaMenuOpen && (
          <div className="hidden md:block">
            {/* Soft dark scrim backdrop below header */}
            <div
              className="fixed inset-x-0 bottom-0 top-16 z-40 bg-slate-950/35 backdrop-blur-[1px]"
              onClick={() => setMegaMenuOpen(false)}
              aria-hidden="true"
            />

            {/* Full-Width 5-Column Tool Directory Surface */}
            <div
              role="region"
              aria-label="All 50 tools mega-menu"
              onMouseEnter={cancelMegaClose}
              onMouseLeave={scheduleMegaClose}
              className="fixed inset-x-0 top-16 z-50 max-h-[calc(100vh-4.5rem)] overflow-y-auto border-b border-slate-200/90 bg-white shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-[#0F172A] dark:shadow-black/60"
            >
              <div className="w-full px-4 py-7 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-3 lg:grid-cols-5">
                  {CATEGORIES.map((cat) => {
                    const catTools = getToolsByCategory(cat.id);
                    return (
                      <div key={cat.id}>
                        <Link
                          to={`/all-tools?category=${cat.id}`}
                          onClick={() => setMegaMenuOpen(false)}
                          className={`inline-flex items-center gap-1.5 font-display text-xs font-extrabold tracking-wide transition-opacity hover:opacity-80 ${cat.accentText}`}
                        >
                          <span>{t[cat.nameKey]}</span>
                          <span className="font-mono text-[11px] font-medium tabular-nums opacity-70">
                            ({catTools.length})
                          </span>
                        </Link>

                        <ul className="mt-3 space-y-1">
                          {catTools.map((tool) => (
                            <li key={tool.slug}>
                              <Link
                                to={`/tools/${tool.slug}`}
                                onClick={() => setMegaMenuOpen(false)}
                                className="group flex items-center gap-2.5 rounded-lg px-1.5 py-1.5 text-[13px] font-medium text-slate-700 transition-colors hover:bg-slate-100/80 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
                              >
                                <span
                                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-transform duration-150 group-hover:scale-105 ${cat.solidBg} ${cat.solidText}`}
                                >
                                  <ToolIcon
                                    name={tool.icon}
                                    className="h-3.5 w-3.5"
                                    strokeWidth={2.3}
                                  />
                                </span>
                                <span className="truncate">{tool.name}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>

                {/* Clean Mega-Menu Bottom Bar */}
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
                  <span className="font-medium text-slate-500 dark:text-slate-400">
                    100% client-side browser tools · Zero login · Free forever
                  </span>
                  <Link
                    to="/all-tools"
                    onClick={() => setMegaMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 font-bold text-[#1E88E5] hover:underline dark:text-[#60A5FA]"
                  >
                    <span>Explore All 50 Tools</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Sleek Modern Slide-Over Drawer (Mobile + Full Menu Access) */}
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
                    className="flex w-full items-center justify-between rounded-2xl bg-[#3168F6] px-4 py-3.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#2557D6]"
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

                  {/* Clean Language Picker Trigger Row */}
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
