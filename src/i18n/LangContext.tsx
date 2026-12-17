import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { dictionaries, type Dict, type Lang } from './dictionaries';

type LangContextType = { lang: Lang; setLang: (l: Lang) => void; t: Dict };

const LangContext = createContext<LangContextType>({ lang: 'es', setLang: () => {}, t: dictionaries.es });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('es');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
