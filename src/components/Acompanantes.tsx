import { Eye, Mountain } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function Acompanantes() {
  const { t } = useLang();
  const a = t.acomp;

  return (
    <section id="acompanantes" className="scroll-mt-16 py-16 md:py-24 bg-paper2 border-y border-line">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-accent font-semibold text-xs tracking-[0.2em] uppercase">{a.eyebrow}</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mt-3 leading-[1.05]">{a.title}</h2>
          <p className="mt-4 text-slate2 leading-relaxed">{a.lead}</p>
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-6">
          {[
            { icon: Eye, tag: a.t1Tag, title: a.t1Title, text: a.t1Text },
            { icon: Mountain, tag: a.t2Tag, title: a.t2Title, text: a.t2Text },
          ].map(({ icon: Icon, tag, title, text }) => (
            <article key={tag} className="bg-card border border-line rounded-md p-6 md:p-8">
              <div className="flex items-center gap-2.5 text-accent">
                <Icon size={20} />
                <span className="text-xs font-semibold tracking-[0.14em] uppercase">{tag}</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold uppercase mt-3 leading-[1.1]">{title}</h3>
              <p className="mt-3 text-slate2 text-[15px] leading-relaxed">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
