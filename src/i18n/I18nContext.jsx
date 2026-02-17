import { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { DICT, SUPPORTED_LANGS } from './translations';

const STORAGE_KEY = 'eutanasia_lang';

const I18nContext = createContext(null);

function safeLang(code) {
  const ok = SUPPORTED_LANGS.some((l) => l.code === code);
  return ok ? code : 'pt';
}

export function I18nProvider({ children }) {
  const [lang, setLang] = useState('pt');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setLang(safeLang(saved));
    } catch {
      // ignore
    }
  }, []);

  const api = useMemo(() => {
    const dict = DICT[lang] || DICT.pt;

    const t = (path, fallback = '') => {
      const parts = String(path).split('.');
      let cur = dict;
      for (const p of parts) {
        cur = cur?.[p];
      }
      return typeof cur === 'string' ? cur : fallback || path;
    };

    const setLanguage = (code) => {
      const next = safeLang(code);
      setLang(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore
      }
    };

    return { lang, setLang: setLanguage, t, SUPPORTED_LANGS };
  }, [lang]);

  return <I18nContext.Provider value={api}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    return {
      lang: 'pt',
      setLang: () => {},
      t: (k, f = '') => f || k,
      SUPPORTED_LANGS,
    };
  }
  return ctx;
}
