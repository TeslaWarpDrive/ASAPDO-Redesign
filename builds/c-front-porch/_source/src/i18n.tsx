import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { L } from './data';

type Lang = 'en' | 'es';
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (s: L) => string; r: string };
const LangContext = createContext<Ctx>({ lang: 'en', setLang: () => {}, t: (s) => s.en, r: './' });

export function LangProvider({ children, r }: { children: ReactNode; r: string }) {
  const [lang, setLangState] = useState<Lang>('en');
  useEffect(() => {
    try { const saved = localStorage.getItem('asap-lang'); if (saved === 'es') setLangState('es'); } catch { /* private mode */ }
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = (l: Lang) => { setLangState(l); try { localStorage.setItem('asap-lang', l); } catch { /* ignore */ } };
  return <LangContext.Provider value={{ lang, setLang, t: (s) => s[lang], r }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/** Inline bilingual text: <T en="..." es="..." /> */
export function T({ en, es }: { en: string; es: string }) {
  const { lang } = useLang();
  return <>{lang === 'es' ? es : en}</>;
}
