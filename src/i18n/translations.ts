export type LanguageCode =
  | 'en'
  | 'hi'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'ja'
  | 'ko'
  | 'id'
  | 'tr'
  | 'ru'
  | 'it'
  | 'nl'
  | 'pl'
  | 'vi'
  | 'th'
  | 'bn'
  | 'ta'
  | 'te'
  | 'mr'
  | 'gu'
  | 'ur'
  | 'ms'
  | 'uk'
  | 'cs'
  | 'ro'
  | 'el'
  | 'sv'
  | 'fa';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr' },
  { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', dir: 'ltr' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', dir: 'ltr' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', dir: 'ltr' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', dir: 'ltr' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', dir: 'ltr' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', dir: 'ltr' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', dir: 'ltr' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', dir: 'ltr' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', dir: 'ltr' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย', dir: 'ltr' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', dir: 'ltr' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', dir: 'ltr' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', dir: 'ltr' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', dir: 'ltr' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', dir: 'ltr' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', dir: 'rtl' },
  { code: 'ms', name: 'Malay', nativeName: 'Bahasa Melayu', dir: 'ltr' },
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська', dir: 'ltr' },
  { code: 'cs', name: 'Czech', nativeName: 'Čeština', dir: 'ltr' },
  { code: 'ro', name: 'Romanian', nativeName: 'Română', dir: 'ltr' },
  { code: 'el', name: 'Greek', nativeName: 'Ελληνικά', dir: 'ltr' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska', dir: 'ltr' },
  { code: 'fa', name: 'Persian', nativeName: 'فارسی', dir: 'rtl' },
];

export interface TranslationStrings {
  tagline: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  searchNoResults: string;
  clearSearch: string;
  popularTools: string;
  allCategories: string;
  exploreAll50: string;
  seeAll: string;
  showLess: string;
  toolsCountLabel: string;
  openTool: string;
  menuLabel: string;
  languageTitle: string;
  searchLanguagePlaceholder: string;
  categoriesHeading: string;
  pagesHeading: string;
  navPdf: string;
  navImage: string;
  navText: string;
  navFinance: string;
  navUtility: string;
  catPdf: string;
  catImage: string;
  catText: string;
  catFinance: string;
  catUtility: string;
  catPdfDesc: string;
  catImageDesc: string;
  catTextDesc: string;
  catFinanceDesc: string;
  catUtilityDesc: string;
  workspaceReadyTitle: string;
  workspaceReadyBody: string;
  workspaceZeroLoginNote: string;
  backToHome: string;
  faqTitle: string;
  faqSubtitle: string;
  directoryTitle: string;
  directorySubtitle: string;
  aboutUs: string;
  privacyPolicy: string;
  termsConditions: string;
  contactUs: string;
  footerPrivacyLine: string;
  lightMode: string;
  darkMode: string;
}

const EN: TranslationStrings = {
  tagline: 'Every Smart Tool You Need, in One Place.',
  heroSubtitle:
    '50 fast, browser-native utilities across PDF, Image, Text, Finance, and Dev workflows. Zero login, free forever, and private on your device.',
  searchPlaceholder: 'Search 50 smart tools (e.g., Merge PDF, OCR, EMI, QR, JSON)...',
  searchNoResults: 'No matching tools found. Try a different keyword or browse categories below.',
  clearSearch: 'Clear',
  popularTools: 'Popular right now',
  allCategories: 'All 5 Categories',
  exploreAll50: 'Explore All 50 Tools',
  seeAll: 'See All',
  showLess: 'Show Less',
  toolsCountLabel: 'tools',
  openTool: 'Open Tool',
  menuLabel: 'Menu',
  languageTitle: 'Language',
  searchLanguagePlaceholder: 'Filter 30 languages...',
  categoriesHeading: 'Tool Categories',
  pagesHeading: 'Company & Legal',
  navPdf: 'PDF',
  navImage: 'Image & AI',
  navText: 'Text',
  navFinance: 'Finance',
  navUtility: 'Utilities',
  catPdf: 'PDF Tools',
  catImage: 'Image & AI Vision Tools',
  catText: 'Smart AI & Text Tools',
  catFinance: 'Finance & Calculators',
  catUtility: 'Daily Utility & Developer Tools',
  catPdfDesc: 'Merge, split, compress, number, watermark, protect, and edit PDF metadata locally.',
  catImageDesc: 'Remove backgrounds, compress, resize, crop, OCR, make passport photos, and convert.',
  catTextDesc: 'Count words, convert case, speak or dictate text, compare diffs, and summarize.',
  catFinanceDesc: 'Calculate age, loan EMIs, SIP, GST, discounts, BMI, FD/RD interest, and units.',
  catUtilityDesc: 'Build QR codes, passwords, YouTube thumbnails, JSON, Base64, and focus timers.',
  workspaceReadyTitle: 'Ready to process',
  workspaceReadyBody:
    'Drop or enter your input here once the client-side tool engine is connected. Instant, private, and 100% local in your browser.',
  workspaceZeroLoginNote: '100% Client-Side · Files Never Leave Your Device · Zero Login',
  backToHome: 'All Tools',
  faqTitle: 'Frequently Asked Questions',
  faqSubtitle: 'Clear answers about client-side privacy, browser speed, and free access.',
  directoryTitle: 'Complete Directory of All 50 Tools',
  directorySubtitle: 'Jump directly to any utility across our 5 color-coded browser suites.',
  aboutUs: 'About Us',
  privacyPolicy: 'Privacy Policy',
  termsConditions: 'Terms & Conditions',
  contactUs: 'Contact Us',
  footerPrivacyLine: '100% client-side browser utility suite. Free and instant with zero login.',
  lightMode: 'Switch to light mode',
  darkMode: 'Switch to dark mode',
};

const PARTIAL_TRANSLATIONS: Record<
  Exclude<LanguageCode, 'en'>,
  Partial<TranslationStrings>
> = {
  hi: {
    tagline: 'आपका हर स्मार्ट टूल, एक ही जगह पर।',
    heroSubtitle:
      'PDF, इमेज, टेक्स्ट, फाइनेंस और डेवलपर कार्यों के लिए 50 तेज़ ब्राउज़र टूल। बिना लॉगिन, बिल्कुल मुफ़्त और सुरक्षित।',
    searchPlaceholder: '50 स्मार्ट टूल खोजें (जैसे Merge PDF, OCR, EMI, JSON)...',
    popularTools: 'लोकप्रिय टूल',
    allCategories: 'सभी 5 श्रेणियाँ',
    exploreAll50: 'सभी 50 टूल देखें',
    seeAll: 'सभी देखें',
    showLess: 'कम दिखाएँ',
    toolsCountLabel: 'टूल',
    menuLabel: 'मेनू',
    languageTitle: 'भाषा',
    categoriesHeading: 'टूल श्रेणियाँ',
    pagesHeading: 'जानकारी और नियम',
    catPdf: 'PDF टूल',
    catImage: 'इमेज और AI विज़न टूल',
    catText: 'स्मार्ट AI और टेक्स्ट टूल',
    catFinance: 'फाइनेंस और कैलकुलेटर',
    catUtility: 'दैनिक और डेवलपर टूल',
    workspaceReadyTitle: 'टूल वर्कस्पेस तैयार है',
    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
    directoryTitle: 'सभी 50 टूल की पूरी सूची',
    aboutUs: 'हमारे बारे में',
    privacyPolicy: 'गोपनीयता नीति',
    termsConditions: 'नियम एवं शर्तें',
    contactUs: 'संपर्क करें',
  },
  es: {
    tagline: 'Cada herramienta inteligente que necesitas, en un solo lugar.',
    heroSubtitle:
      '50 utilidades rápidas en tu navegador para PDF, imágenes, texto, finanzas y desarrollo. Sin registro y gratis.',
    searchPlaceholder: 'Buscar entre 50 herramientas (PDF, OCR, EMI, JSON)...',
    popularTools: 'Populares ahora',
    allCategories: 'Las 5 categorías',
    exploreAll50: 'Explorar las 50 herramientas',
    seeAll: 'Ver todo',
    showLess: 'Ver menos',
    toolsCountLabel: 'herramientas',
    menuLabel: 'Menú',
    languageTitle: 'Idioma',
    categoriesHeading: 'Categorías',
    pagesHeading: 'Información y legal',
    catPdf: 'Herramientas PDF',
    catImage: 'Imagen y Visión IA',
    catText: 'IA y Herramientas de Texto',
    catFinance: 'Finanzas y Calculadoras',
    catUtility: 'Utilidades y Desarrollo',
    workspaceReadyTitle: 'Espacio de herramienta listo',
    faqTitle: 'Preguntas frecuentes',
    directoryTitle: 'Directorio completo de las 50 herramientas',
    aboutUs: 'Acerca de',
    privacyPolicy: 'Política de Privacidad',
    termsConditions: 'Términos y Condiciones',
    contactUs: 'Contacto',
  },
  fr: {
    tagline: 'Tous vos outils intelligents, réunis au même endroit.',
    heroSubtitle:
      '50 utilitaires rapides dans votre navigateur pour PDF, images, texte, finance et développement. Sans compte.',
    searchPlaceholder: 'Rechercher parmi 50 outils (PDF, OCR, JSON)...',
    popularTools: 'Populaires',
    allCategories: 'Les 5 catégories',
    exploreAll50: 'Explorer les 50 outils',
    seeAll: 'Tout voir',
    showLess: 'Réduire',
    toolsCountLabel: 'outils',
    menuLabel: 'Menu',
    languageTitle: 'Langue',
    categoriesHeading: 'Catégories',
    pagesHeading: 'À propos et légal',
    catPdf: 'Outils PDF',
    catImage: 'Image & Vision IA',
    catText: 'IA & Outils Texte',
    catFinance: 'Finance & Calculatrices',
    catUtility: 'Utilitaires & Développeurs',
    workspaceReadyTitle: 'Espace outil prêt',
    faqTitle: 'Questions fréquentes',
    directoryTitle: 'Répertoire complet des 50 outils',
    aboutUs: 'À propos',
    privacyPolicy: 'Confidentialité',
    termsConditions: 'Conditions',
    contactUs: 'Contact',
  },
  de: {
    tagline: 'Jedes smarte Werkzeug, das du brauchst, an einem Ort.',
    heroSubtitle:
      '50 schnelle Browser-Werkzeuge für PDF, Bild, Text, Finanzen und Entwicklung. Ohne Anmeldung, kostenlos und privat.',
    searchPlaceholder: '50 Tools durchsuchen (PDF, OCR, JSON)...',
    popularTools: 'Beliebt',
    allCategories: 'Alle 5 Kategorien',
    exploreAll50: 'Alle 50 Tools entdecken',
    seeAll: 'Alle anzeigen',
    showLess: 'Weniger',
    toolsCountLabel: 'Tools',
    menuLabel: 'Menü',
    languageTitle: 'Sprache',
    categoriesHeading: 'Kategorien',
    pagesHeading: 'Über uns & Rechtliches',
    catPdf: 'PDF-Werkzeuge',
    catImage: 'Bild- & KI-Vision-Tools',
    catText: 'KI- & Text-Tools',
    catFinance: 'Finanzen & Rechner',
    catUtility: 'Alltags- & Entwickler-Tools',
    workspaceReadyTitle: 'Tool-Arbeitsbereich bereit',
    faqTitle: 'Häufig gestellte Fragen',
    directoryTitle: 'Alle 50 Tools im Überblick',
    aboutUs: 'Über uns',
    privacyPolicy: 'Datenschutz',
    termsConditions: 'AGB',
    contactUs: 'Kontakt',
  },
  pt: {
    tagline: 'Todas as ferramentas inteligentes que você precisa, em um só lugar.',
    heroSubtitle:
      '50 utilitários rápidos no navegador para PDF, imagem, texto, finanças e código. Sem login e 100% gratuito.',
    searchPlaceholder: 'Pesquisar 50 ferramentas (PDF, OCR, JSON)...',
    popularTools: 'Populares agora',
    allCategories: 'Todas as 5 categorias',
    exploreAll50: 'Explorar todas as 50 ferramentas',
    seeAll: 'Ver tudo',
    showLess: 'Mostrar menos',
    toolsCountLabel: 'ferramentas',
    menuLabel: 'Menu',
    languageTitle: 'Idioma',
    categoriesHeading: 'Categorias',
    catPdf: 'Ferramentas PDF',
    catImage: 'Imagem e Visão IA',
    catText: 'IA e Ferramentas de Texto',
    catFinance: 'Finanças e Calculadoras',
    catUtility: 'Utilitários e Desenvolvedor',
    workspaceReadyTitle: 'Área da ferramenta pronta',
    faqTitle: 'Perguntas frequentes',
    directoryTitle: 'Diretório completo das 50 ferramentas',
    aboutUs: 'Sobre nós',
    privacyPolicy: 'Privacidade',
    termsConditions: 'Termos e Condições',
    contactUs: 'Contato',
  },
  ar: {
    tagline: 'كل أداة ذكية تحتاجها، في مكان واحد.',
    heroSubtitle:
      '50 أداة سريعة تعمل داخل المتصفح لملفات PDF والصور والنصوص والمالية والمطورين. بدون تسجيل دخول ومجاناً.',
    searchPlaceholder: 'ابحث في 50 أداة ذكية (PDF، صور، نصوص، JSON)...',
    popularTools: 'الأكثر استخداماً',
    allCategories: 'جميع الفئات الخمس',
    exploreAll50: 'استكشف جميع الأدوات الـ 50',
    seeAll: 'عرض الكل',
    showLess: 'عرض أقل',
    toolsCountLabel: 'أدوات',
    menuLabel: 'القائمة',
    languageTitle: 'اللغة',
    categoriesHeading: 'فئات الأدوات',
    catPdf: 'أدوات PDF',
    catImage: 'أدوات الصور والذكاء البصري',
    catText: 'أدوات النصوص الذكية',
    catFinance: 'المالية والحاسبات',
    catUtility: 'الأدوات اليومية والمطورين',
    workspaceReadyTitle: 'مساحة عمل الأداة جاهزة',
    faqTitle: 'الأسئلة الشائعة',
    directoryTitle: 'الدليل الكامل لجميع الأدوات الـ 50',
    aboutUs: 'من نحن',
    privacyPolicy: 'سياسة الخصوصية',
    termsConditions: 'الشروط والأحكام',
    contactUs: 'اتصل بنا',
  },
  ja: {
    tagline: '必要なスマートツールを、すべてひとつに。',
    heroSubtitle:
      'PDF・画像・テキスト・金融・開発向けの50種類のブラウザ完結ツール。ログイン不要、完全無料。',
    searchPlaceholder: '50種類のツールを検索（PDF、OCR、JSONなど）...',
    popularTools: '人気のツール',
    allCategories: '全5カテゴリー',
    exploreAll50: '全50ツールを見る',
    seeAll: 'すべて表示',
    showLess: '折りたたむ',
    toolsCountLabel: 'ツール',
    menuLabel: 'メニュー',
    languageTitle: '言語',
    categoriesHeading: 'カテゴリー',
    catPdf: 'PDFツール',
    catImage: '画像・AIビジョンツール',
    catText: 'スマートAI・テキストツール',
    catFinance: '金融・計算ツール',
    catUtility: '日常・開発者ツール',
    workspaceReadyTitle: 'ツールワークスペース準備完了',
    faqTitle: 'よくある質問',
    directoryTitle: '全50ツール一覧ディレクトリ',
    aboutUs: '私たちについて',
    privacyPolicy: 'プライバシーポリシー',
    termsConditions: '利用規約',
    contactUs: 'お問い合わせ',
  },
  ko: {
    tagline: '필요한 모든 스마트 도구를 한 곳에서.',
    heroSubtitle:
      'PDF, 이미지, 텍스트, 금융, 개발을 위한 50가지 브라우저 전용 유틸리티. 로그인 없이 즉시 무료 사용.',
    searchPlaceholder: '50개 스마트 도구 검색 (PDF, OCR, JSON 등)...',
    popularTools: '인기 도구',
    allCategories: '전체 5개 카테고리',
    exploreAll50: '50개 도구 모두 보기',
    seeAll: '모두 보기',
    showLess: '접기',
    toolsCountLabel: '개 도구',
    menuLabel: '메뉴',
    languageTitle: '언어',
    categoriesHeading: '카테고리',
    catPdf: 'PDF 도구',
    catImage: '이미지 및 AI 비전 도구',
    catText: '스마트 AI 및 텍스트 도구',
    catFinance: '금융 및 계산기',
    catUtility: '일상 및 개발자 도구',
    workspaceReadyTitle: '도구 워크스페이스 준비 완료',
    faqTitle: '자주 묻는 질문',
    directoryTitle: '전체 50개 도구 디렉토리',
    aboutUs: '소개',
    privacyPolicy: '개인정보처리방침',
    termsConditions: '이용약관',
    contactUs: '문의하기',
  },
  id: {
    tagline: 'Semua Alat Cerdas yang Anda Butuhkan, di Satu Tempat.',
    searchPlaceholder: 'Cari 50 alat cerdas (PDF, OCR, EMI, JSON)...',
    popularTools: 'Populer saat ini',
    allCategories: 'Semua 5 Kategori',
    exploreAll50: 'Jelajahi Semua 50 Alat',
    seeAll: 'Lihat Semua',
    showLess: 'Ringkas',
    languageTitle: 'Bahasa',
    faqTitle: 'Pertanyaan Umum',
    directoryTitle: 'Direktori Lengkap 50 Alat',
  },
  tr: {
    tagline: 'İhtiyacınız Olan Her Akıllı Araç, Tek Bir Yerde.',
    searchPlaceholder: '50 akıllı araçta ara (PDF, OCR, JSON)...',
    popularTools: 'Şu an popüler',
    allCategories: 'Tüm 5 Kategori',
    exploreAll50: 'Tüm 50 Aracı Keşfet',
    seeAll: 'Tümünü Gör',
    showLess: 'Daha Az',
    languageTitle: 'Dil',
    faqTitle: 'Sıkça Sorulan Sorular',
    directoryTitle: 'Tüm 50 Aracın Tam Dizini',
  },
  ru: {
    tagline: 'Все нужные умные инструменты в одном месте.',
    searchPlaceholder: 'Поиск по 50 инструментам (PDF, OCR, JSON)...',
    popularTools: 'Популярные',
    allCategories: 'Все 5 категорий',
    exploreAll50: 'Все 50 инструментов',
    seeAll: 'Показать все',
    showLess: 'Свернуть',
    languageTitle: 'Язык',
    faqTitle: 'Частые вопросы',
    directoryTitle: 'Полный каталог всех 50 инструментов',
  },
  it: {
    tagline: 'Ogni strumento intelligente di cui hai bisogno, in un unico posto.',
    searchPlaceholder: 'Cerca tra 50 strumenti (PDF, OCR, JSON)...',
    popularTools: 'Popolari ora',
    allCategories: 'Tutte le 5 categorie',
    exploreAll50: 'Esplora tutti i 50 strumenti',
    seeAll: 'Vedi tutto',
    showLess: 'Mostra meno',
    languageTitle: 'Lingua',
    faqTitle: 'Domande frequenti',
  },
  nl: {
    tagline: 'Elke slimme tool die je nodig hebt, op één plek.',
    searchPlaceholder: 'Zoek in 50 tools (PDF, OCR, JSON)...',
    popularTools: 'Nu populair',
    exploreAll50: 'Bekijk alle 50 tools',
    seeAll: 'Alles bekijken',
    showLess: 'Minder tonen',
    languageTitle: 'Taal',
  },
  pl: {
    tagline: 'Każde inteligentne narzędzie, którego potrzebujesz, w jednym miejscu.',
    searchPlaceholder: 'Szukaj wśród 50 narzędzi...',
    popularTools: 'Popularne teraz',
    exploreAll50: 'Poznaj wszystkie 50 narzędzi',
    seeAll: 'Zobacz wszystko',
    showLess: 'Pokaż mniej',
    languageTitle: 'Język',
  },
  vi: {
    tagline: 'Mọi công cụ thông minh bạn cần, ở cùng một nơi.',
    searchPlaceholder: 'Tìm kiếm 50 công cụ...',
    popularTools: 'Phổ biến',
    exploreAll50: 'Khám phá tất cả 50 công cụ',
    seeAll: 'Xem tất cả',
    showLess: 'Thu gọn',
    languageTitle: 'Ngôn ngữ',
  },
  th: {
    tagline: 'ทุกเครื่องมืออัจฉริยะที่คุณต้องการ รวมไว้ในที่เดียว',
    searchPlaceholder: 'ค้นหา 50 เครื่องมือ...',
    popularTools: 'ยอดนิยมตอนนี้',
    exploreAll50: 'ดูเครื่องมือทั้งหมด 50 รายการ',
    seeAll: 'ดูทั้งหมด',
    showLess: 'แสดงน้อยลง',
    languageTitle: 'ภาษา',
  },
  bn: {
    tagline: 'আপনার প্রয়োজনীয় প্রতিটি স্মার্ট টুল, এক জায়গায়।',
    searchPlaceholder: '৫০টি স্মার্ট টুল খুঁজুন...',
    popularTools: 'জনপ্রিয় টুল',
    exploreAll50: 'সব ৫০টি টুল দেখুন',
    seeAll: 'সব দেখুন',
    showLess: 'কম দেখুন',
    languageTitle: 'ভাষা',
  },
  ta: {
    tagline: 'உங்களுக்குத் தேவையான அனைத்து ஸ்மார்ட் கருவிகளும் ஒரே இடத்தில்.',
    searchPlaceholder: '50 ஸ்மார்ட் கருவிகளைத் தேடுங்கள்...',
    popularTools: 'பிரபலமானவை',
    exploreAll50: 'அனைத்து 50 கருவிகளையும் காண்க',
    seeAll: 'அனைத்தையும் காண்க',
    showLess: 'குறைவாகக் காட்டு',
    languageTitle: 'மொழி',
  },
  te: {
    tagline: 'మీకు అవసరమైన ప్రతి స్మార్ట్ టూల్, ఒకే చోట.',
    searchPlaceholder: '50 స్మార్ట్ టూల్స్‌లో వెతకండి...',
    popularTools: 'ప్రసిద్ధ టూల్స్',
    exploreAll50: 'మొత్తం 50 టూల్స్ చూడండి',
    seeAll: 'అన్నీ చూడండి',
    showLess: 'తక్కువ చూపించు',
    languageTitle: 'భాష',
  },
  mr: {
    tagline: 'तुम्हाला हवे असलेले प्रत्येक स्मार्ट टूल, एकाच ठिकाणी.',
    searchPlaceholder: '50 स्मार्ट टूल्स शोधा...',
    popularTools: 'लोकप्रिय टूल्स',
    exploreAll50: 'सर्व 50 टूल्स पहा',
    seeAll: 'सर्व पहा',
    showLess: 'कमी दाखवा',
    languageTitle: 'भाषा',
  },
  gu: {
    tagline: 'તમને જોઈતું દરેક સ્માર્ટ ટૂલ, એક જ જગ્યાએ.',
    searchPlaceholder: '50 સ્માર્ટ ટૂલ્સ શોધો...',
    popularTools: 'લોકપ્રિય ટૂલ્સ',
    exploreAll50: 'બધા 50 ટૂલ્સ જુઓ',
    seeAll: 'બધા જુઓ',
    showLess: 'ઓછું બતાવો',
    languageTitle: 'ભાષા',
  },
  ur: {
    tagline: 'آپ کا ہر سمارٹ ٹول، ایک ہی جگہ پر۔',
    searchPlaceholder: '50 سمارٹ ٹولز تلاش کریں...',
    popularTools: 'مقبول ٹولز',
    exploreAll50: 'تمام 50 ٹولز دیکھیں',
    seeAll: 'سب دیکھیں',
    showLess: 'کم دکھائیں',
    languageTitle: 'زبان',
  },
  ms: {
    tagline: 'Setiap Alat Pintar yang Anda Perlukan, di Satu Tempat.',
    searchPlaceholder: 'Cari 50 alat pintar...',
    popularTools: 'Popular sekarang',
    exploreAll50: 'Terokai Semua 50 Alat',
    seeAll: 'Lihat Semua',
    showLess: 'Kurangkan',
    languageTitle: 'Bahasa',
  },
  uk: {
    tagline: 'Кожен розумний інструмент, який вам потрібен, в одному місці.',
    searchPlaceholder: 'Пошук серед 50 інструментів...',
    popularTools: 'Популярні зараз',
    exploreAll50: 'Переглянути всі 50 інструментів',
    seeAll: 'Дивитись усе',
    showLess: 'Згорнути',
    languageTitle: 'Мова',
  },
  cs: {
    tagline: 'Každý chytrý nástroj, který potřebujete, na jednom místě.',
    searchPlaceholder: 'Hledat mezi 50 nástroji...',
    popularTools: 'Oblíbené nyní',
    exploreAll50: 'Prozkoumat všech 50 nástrojů',
    seeAll: 'Zobrazit vše',
    showLess: 'Zobrazit méně',
    languageTitle: 'Jazyk',
  },
  ro: {
    tagline: 'Fiecare instrument inteligent de care ai nevoie, într-un singur loc.',
    searchPlaceholder: 'Caută printre cele 50 de instrumente...',
    popularTools: 'Populare acum',
    exploreAll50: 'Explorează toate cele 50 de instrumente',
    seeAll: 'Vezi tot',
    showLess: 'Arată mai puțin',
    languageTitle: 'Limbă',
  },
  el: {
    tagline: 'Κάθε έξυπνο εργαλείο που χρειάζεστε, σε ένα μέρος.',
    searchPlaceholder: 'Αναζήτηση σε 50 έξυπνα εργαλεία...',
    popularTools: 'Δημοφιλή τώρα',
    exploreAll50: 'Εξερευνήστε και τα 50 εργαλεία',
    seeAll: 'Δείτε όλα',
    showLess: 'Λιγότερα',
    languageTitle: 'Γλώσσα',
  },
  sv: {
    tagline: 'Varje smart verktyg du behöver, på ett och samma ställe.',
    searchPlaceholder: 'Sök bland 50 smarta verktyg...',
    popularTools: 'Populära nu',
    exploreAll50: 'Utforska alla 50 verktyg',
    seeAll: 'Visa alla',
    showLess: 'Visa färre',
    languageTitle: 'Språk',
  },
  fa: {
    tagline: 'هر ابزار هوشمندی که نیاز دارید، در یک مکان.',
    searchPlaceholder: 'جستجو در ۵۰ ابزار هوشمند...',
    popularTools: 'محبوب‌ترین‌ها',
    exploreAll50: 'مشاهده همه ۵۰ ابزار',
    seeAll: 'مشاهده همه',
    showLess: 'نمایش کمتر',
    languageTitle: 'زبان',
  },
};

export function getTranslations(code: LanguageCode): TranslationStrings {
  if (code === 'en') {
    return EN;
  }
  return { ...EN, ...PARTIAL_TRANSLATIONS[code] };
}
