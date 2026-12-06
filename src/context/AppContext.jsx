import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../i18n/translations';
const Ctx = createContext();
export const useApp = () => useContext(Ctx);
const read = (k, d) => { try { return localStorage.getItem(k) || d; } catch { return d; } };
export function AppProvider({ children }) {
  const [lang, setLang] = useState(read('lang', 'en'));
  const [theme, setTheme] = useState(read('theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  const t = translations[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.theme = theme;
    document.title = t.meta.title;
    document.querySelector('meta[name=description]')?.setAttribute('content', t.meta.desc);
    try { localStorage.setItem('lang', lang); localStorage.setItem('theme', theme); } catch {}
  }, [lang, theme, t]);
  const toggleTheme = () => setTheme((x) => (x === 'dark' ? 'light' : 'dark'));
  return <Ctx.Provider value={{ lang, setLang, theme, toggleTheme, t }}>{children}</Ctx.Provider>;
}
