import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';
import { LANGS } from '@/i18n/dictionaries';

type Props = { onInscribirse: () => void };

export default function Navbar({ onInscribirse }: Props) {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('hashchange', close);
    return () => window.removeEventListener('hashchange', close);
  }, []);

  const links = [
    ['#pruebas', t.nav.pruebas],
    ['#inscripciones', t.nav.inscripciones],
    ['#horarios', t.nav.horarios],
    ['#acompanantes', t.nav.acompanantes],
    ['#prensa', t.nav.prensa],
    ['#faq', t.nav.faq],
    ['#contacto', t.nav.contacto],
  ];

  return (
    <header className="sticky top-0 z-40 bg-ink text-white border-b-2 border-accent">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="#" className="shrink-0 leading-tight">
            <span className="font-display text-xl font-800 tracking-tight block text-lg uppercase">Skimo Cerler 2027</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-white/50">Club Montañeros Aragón Barbastro</span>
          </a>

          <nav className="hidden xl:flex items-center gap-5 text-[13px] font-medium">
            {links.map(([href, label]) => (
              <a key={href} href={href} className="text-white/75 hover:text-white transition-colors">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center rounded-md border border-white/20 overflow-hidden text-[11px] font-semibold">
              {LANGS.map((l, i) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`px-2 py-1.5 transition-colors ${
                    lang === l.code ? 'bg-accent text-white' : 'text-white/60 hover:text-white hover:bg-white/10'
                  } ${i > 0 ? 'border-l border-white/20' : ''}`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <button
              onClick={onInscribirse}
              className="hidden sm:inline-flex bg-accent hover:bg-accent-dark text-white text-sm font-semibold px-4 py-2 rounded-md transition-colors"
            >
              {t.nav.inscribirse}
            </button>

            <button
              className="xl:hidden p-2 text-white/80 hover:text-white"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="xl:hidden border-t border-white/10 bg-ink px-4 pb-4 pt-2">
          <nav className="flex flex-col">
            {links.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="py-2.5 text-white/80 hover:text-white border-b border-white/5 text-sm">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 mt-4">
            <div className="flex items-center rounded-md border border-white/20 overflow-hidden text-xs font-semibold">
              {LANGS.map((l, i) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`px-2.5 py-1.5 transition-colors ${
                    lang === l.code ? 'bg-accent text-white' : 'text-white/60 hover:text-white'
                  } ${i > 0 ? 'border-l border-white/20' : ''}`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                setOpen(false);
                onInscribirse();
              }}
              className="flex-1 bg-accent hover:bg-accent-dark text-white text-sm font-semibold px-4 py-2.5 rounded-md"
            >
              {t.nav.inscribirse}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
