import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  getTranslations,
  LANGUAGES,
  type LanguageCode,
  type LanguageOption,
  type TranslationStrings,
} from '../i18n/translations';

interface I18nContextValue {
  lang: LanguageCode;
  currentLanguage: LanguageOption;
  setLang: (code: LanguageCode) => void;
  t: TranslationStrings;
  languages: LanguageOption[];
}

const I18nContext = createContext<I18nContextValue | null>(null);
const STORAGE_KEY = 'tveezal-lang';

function getInitialLang(): LanguageCode {
  if (typeof window === 'undefined') return 'en';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
    if (stored && LANGUAGES.some((l) => l.code === stored)) {
      return stored;
    }
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>(getInitialLang);

  const currentLanguage = useMemo(
    () => LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0],
    [lang],
  );

  const t = useMemo(() => getTranslations(lang), [lang]);

  useEffect(() => {
    document.documentElement.lang = currentLanguage.code;
    document.documentElement.dir = currentLanguage.dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, currentLanguage.code);
    } catch {
      // Ignore storage write errors
    }
  }, [currentLanguage]);

  const setLang = (code: LanguageCode) => setLangState(code);

  return (
    <I18nContext.Provider
      value={{ lang, currentLanguage, setLang, t, languages: LANGUAGES }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
