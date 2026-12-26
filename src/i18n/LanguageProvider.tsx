import { useEffect, useState, type ReactNode } from 'react';
import { LanguageContext } from './languageContext';
import { translations } from './translations';
import type { Language } from './types';

function idiomaInicial(): Language {
  try {
    const guardado = localStorage.getItem('portfolio-lang');
    if (guardado === 'es' || guardado === 'en') {
      return guardado;
    }
    const preferidos = navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];
    return preferidos[0]?.toLowerCase().startsWith('en') ? 'en' : 'es';
  } catch {
    return 'es';
  }
}

interface LanguageProviderProps {
  children: ReactNode;
}

const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguageState] = useState<Language>(idiomaInicial);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('portfolio-lang', lang);
    } catch {
      return;
    }
  };

  useEffect(() => {
    const t = translations[language];
    document.documentElement.lang = language;
    document.title = t.meta.title;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = t.meta.metaDescription;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageProvider;
