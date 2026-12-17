import { Zap, TrendingUp } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

const SAT_CARD_IMG =
  'https://images.pexels.com/photos/416796/pexels-photo-416796.jpeg?auto=compress&cs=tinysrgb&w=1200';
const SUN_CARD_IMG =
  'https://images.pexels.com/photos/31427174/pexels-photo-31427174.jpeg?auto=compress&cs=tinysrgb&w=1200';

function RaceCard({
  badge,
  title,
  chips,
  desc,
  who,
  icon: Icon,
  img,
  color,
}: {
  badge: string;
  title: string;
  chips: string[];
  desc: string;
  who: { label: string; text: string }[];
  icon: typeof Zap;
  img: string;
  color: 'accent' | 'green';
}) {
  const { t } = useLang();
  return (
    <article className="bg-card border border-line rounded-md overflow-hidden flex flex-col">
      <div className="relative h-28 md:h-32 bg-ink overflow-hidden">
        <img src={img} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
        <div className="relative h-full px-6 flex items-center gap-3">
          <span
            className={`shrink-0 w-11 h-11 rounded-md flex items-center justify-center text-white ${
              color === 'accent' ? 'bg-accent' : 'bg-club-green'
            }`}
          >
            <Icon size={22} />
          </span>
          <span className="font-display text-sm md:text-base font-semibold tracking-[0.14em] uppercase text-white drop-shadow">
            {badge}
          </span>
        </div>
      </div>
      <div className="h-1" style={{ width: '100%' }}>
        <div className={`h-full w-1/3 ${color === 'accent' ? 'bg-accent' : 'bg-club-green'}`} />
      </div>
      <div className="p-6 md:p-8 flex-1 flex flex-col gap-6">
        <h3 className="font-display text-3xl md:text-4xl font-bold uppercase leading-[1.05]">{title}</h3>

        <div>
          <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate2 mb-2.5">{t.pruebas.champs}</div>
          <div className="flex flex-wrap gap-2">
            {chips.map((c, i) => {
              const isFederated = !c.includes('Open') && !c.includes('prueba Open');
              return (
                <span
                  key={c}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold border ${
                    isFederated
                      ? 'bg-club-green/10 text-club-green-dark border-club-green/30'
                      : 'bg-club-fuchsia/10 text-club-fuchsia-dark border-club-fuchsia/30'
                  }`}
                >
                  {c}
                </span>
              );
            })}
          </div>
        </div>

        <p className="text-slate2 text-[15px] leading-relaxed">{desc}</p>

        <div className="border-t border-line pt-5">
          <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate2 mb-4">{t.pruebas.whoTitle}</div>
          <ul className="space-y-4">
            {who.map((w) => (
              <li key={w.label} className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-accent" />
                <div>
                  <div className="font-semibold text-sm">{w.label}</div>
                  <p className="text-sm text-slate2 leading-relaxed mt-0.5">{w.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default function Pruebas() {
  const { t } = useLang();
  const p = t.pruebas;

  return (
    <section id="pruebas" className="scroll-mt-16 py-16 md:py-24 bg-paper">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-accent font-semibold text-xs tracking-[0.2em] uppercase">{p.eyebrow}</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mt-3 leading-[1.05]">{p.title}</h2>
          <p className="mt-4 text-slate2 leading-relaxed">{p.lead}</p>
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-6">
          <RaceCard
            badge={p.t1Badge}
            title={p.t1Title}
            icon={Zap}
            img={SAT_CARD_IMG}
            color="accent"
            chips={[p.chip1, p.chip2, p.chip3]}
            desc={p.desc1}
            who={[
              { label: p.who1Title, text: p.who1Text },
              { label: p.who1OpenTitle, text: p.who1OpenText },
            ]}
          />
          <RaceCard
            badge={p.t2Badge}
            title={p.t2Title}
            icon={TrendingUp}
            img={SUN_CARD_IMG}
            color="green"
            chips={[p.chip1, p.chip2, p.chip4, p.chip3]}
            desc={p.desc2}
            who={[
              { label: p.who2a, text: p.who2aText },
              { label: p.who2b, text: p.who2bText },
              { label: p.who2c, text: p.who2cText },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
