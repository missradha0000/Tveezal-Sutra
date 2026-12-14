export type CategoryId = 'pdf' | 'image' | 'text' | 'finance' | 'utility';

export interface CategoryMeta {
  id: CategoryId;
  order: number;
  hex: string;
  darkHex: string;
  nameKey:
    | 'catPdf'
    | 'catImage'
    | 'catText'
    | 'catFinance'
    | 'catUtility';
  shortNameKey:
    | 'navPdf'
    | 'navImage'
    | 'navText'
    | 'navFinance'
    | 'navUtility';
  subtitleKey:
    | 'catPdfDesc'
    | 'catImageDesc'
    | 'catTextDesc'
    | 'catFinanceDesc'
    | 'catUtilityDesc';
  bannerHeadline: string;
  bannerCopy: string;
  featuredSlug: string;
  /** Full solid category-colored surface with WCAG-compliant foreground contrast */
  solidBg: string;
  solidText: string;
  solidButton: string;
  accentText: string;
  accentSoftBg: string;
  accentBorderHover: string;
  accentRing: string;
  accentTintGradient: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'pdf',
    order: 1,
    hex: '#E53935',
    darkHex: '#EF5350',
    nameKey: 'catPdf',
    shortNameKey: 'navPdf',
    subtitleKey: 'catPdfDesc',
    bannerHeadline: 'Merge, split, and compress PDFs instantly',
    bannerCopy: '12 local PDF utilities with zero uploads and crisp document quality.',
    featuredSlug: 'merge-pdf',
    solidBg: 'bg-[#E53935]',
    solidText: 'text-white',
    solidButton: 'bg-[#E53935] text-white hover:bg-[#D32F2F]',
    accentText: 'text-[#E53935] dark:text-[#F87171]',
    accentSoftBg: 'bg-[#E53935]/10 dark:bg-[#E53935]/20',
    accentBorderHover: 'hover:border-[#E53935]/60 dark:hover:border-[#EF5350]/65',
    accentRing: 'focus-visible:ring-[#E53935]',
    accentTintGradient:
      'from-[#E53935]/10 via-[#E53935]/[0.03] to-transparent dark:from-[#E53935]/18 dark:via-[#E53935]/[0.05] dark:to-transparent',
  },
  {
    id: 'image',
    order: 2,
    hex: '#FFB300',
    darkHex: '#FFCA28',
    nameKey: 'catImage',
    shortNameKey: 'navImage',
    subtitleKey: 'catImageDesc',
    bannerHeadline: 'Edit, compress, and convert images in seconds',
    bannerCopy: '12 image and AI vision utilities for cutouts, OCR, passport photos, and more.',
    featuredSlug: 'ai-background-remover',
    solidBg: 'bg-[#FFB300]',
    solidText: 'text-slate-950',
    solidButton: 'bg-[#FFB300] text-slate-950 hover:bg-[#F5A300]',
    accentText: 'text-[#B27700] dark:text-[#FFCA28]',
    accentSoftBg: 'bg-[#FFB300]/16 dark:bg-[#FFB300]/20',
    accentBorderHover: 'hover:border-[#FFB300]/70 dark:hover:border-[#FFCA28]/65',
    accentRing: 'focus-visible:ring-[#FFB300]',
    accentTintGradient:
      'from-[#FFB300]/14 via-[#FFB300]/[0.04] to-transparent dark:from-[#FFB300]/18 dark:via-[#FFB300]/[0.05] dark:to-transparent',
  },
  {
    id: 'text',
    order: 3,
    hex: '#1E88E5',
    darkHex: '#42A5F5',
    nameKey: 'catText',
    shortNameKey: 'navText',
    subtitleKey: 'catTextDesc',
    bannerHeadline: 'Count, speak, compare, and summarize text fast',
    bannerCopy: '10 smart AI and text utilities built directly for writing and editing.',
    featuredSlug: 'word-character-counter',
    solidBg: 'bg-[#1E88E5]',
    solidText: 'text-white',
    solidButton: 'bg-[#1E88E5] text-white hover:bg-[#1976D2]',
    accentText: 'text-[#1E88E5] dark:text-[#60A5FA]',
    accentSoftBg: 'bg-[#1E88E5]/10 dark:bg-[#1E88E5]/20',
    accentBorderHover: 'hover:border-[#1E88E5]/60 dark:hover:border-[#42A5F5]/65',
    accentRing: 'focus-visible:ring-[#1E88E5]',
    accentTintGradient:
      'from-[#1E88E5]/10 via-[#1E88E5]/[0.03] to-transparent dark:from-[#1E88E5]/18 dark:via-[#1E88E5]/[0.05] dark:to-transparent',
  },
  {
    id: 'finance',
    order: 4,
    hex: '#43A047',
    darkHex: '#66BB6A',
    nameKey: 'catFinance',
    shortNameKey: 'navFinance',
    subtitleKey: 'catFinanceDesc',
    bannerHeadline: 'Accurate math for loans, SIP, GST, and savings',
    bannerCopy: '10 clear financial and everyday calculators with instant local figures.',
    featuredSlug: 'home-car-loan-emi-calculator',
    solidBg: 'bg-[#43A047]',
    solidText: 'text-white',
    solidButton: 'bg-[#43A047] text-white hover:bg-[#388E3C]',
    accentText: 'text-[#2E7D32] dark:text-[#66BB6A]',
    accentSoftBg: 'bg-[#43A047]/10 dark:bg-[#43A047]/20',
    accentBorderHover: 'hover:border-[#43A047]/60 dark:hover:border-[#66BB6A]/65',
    accentRing: 'focus-visible:ring-[#43A047]',
    accentTintGradient:
      'from-[#43A047]/10 via-[#43A047]/[0.03] to-transparent dark:from-[#43A047]/18 dark:via-[#43A047]/[0.05] dark:to-transparent',
  },
  {
    id: 'utility',
    order: 5,
    hex: '#8E24AA',
    darkHex: '#BA68C8',
    nameKey: 'catUtility',
    shortNameKey: 'navUtility',
    subtitleKey: 'catUtilityDesc',
    bannerHeadline: 'QR codes, passwords, JSON, and focus timers',
    bannerCopy: '6 fast daily and developer utilities ready offline in your browser.',
    featuredSlug: 'custom-qr-code-generator',
    solidBg: 'bg-[#8E24AA]',
    solidText: 'text-white',
    solidButton: 'bg-[#8E24AA] text-white hover:bg-[#7B1FA2]',
    accentText: 'text-[#8E24AA] dark:text-[#CE93D8]',
    accentSoftBg: 'bg-[#8E24AA]/10 dark:bg-[#8E24AA]/22',
    accentBorderHover: 'hover:border-[#8E24AA]/60 dark:hover:border-[#BA68C8]/65',
    accentRing: 'focus-visible:ring-[#8E24AA]',
    accentTintGradient:
      'from-[#8E24AA]/10 via-[#8E24AA]/[0.03] to-transparent dark:from-[#8E24AA]/20 dark:via-[#8E24AA]/[0.05] dark:to-transparent',
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.id] = cat;
    return acc;
  },
  {} as Record<CategoryId, CategoryMeta>,
);
