import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function Faq() {
  const { t } = useLang();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-16 py-16 md:py-24 bg-paper2 border-y border-line">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-accent font-semibold text-xs tracking-[0.2em] uppercase">{t.faq.eyebrow}</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mt-3 leading-[1.05]">{t.faq.title}</h2>
        </div>

        <div className="mt-10 max-w-3xl space-y-3">
          {t.faq.items.map((item, i) => {
            const open = openIdx === i;
            return (
              <div key={i} className="bg-card border border-line rounded-md overflow-hidden">
                <button
                  onClick={() => setOpenIdx(open ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 md:px-6 py-4 text-left"
                  aria-expanded={open}
                >
                  <span className="font-display text-lg md:text-xl font-semibold uppercase leading-snug">{item.q}</span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-accent transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-200 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 md:px-6 pb-5 text-slate2 text-[15px] leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
