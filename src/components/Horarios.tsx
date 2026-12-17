import { AlertTriangle, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

const SAT_IMG =
  'https://images.pexels.com/photos/416796/pexels-photo-416796.jpeg?auto=compress&cs=tinysrgb&w=1200';
const SUN_IMG =
  'https://images.pexels.com/photos/31293420/pexels-photo-31293420.jpeg?auto=compress&cs=tinysrgb&w=1200';

type Item = { name: string; time: string; place: string };

function DayColumn({ title, items, day }: { title: string; items: Item[]; day: 'sat' | 'sun' }) {
  return (
    <div className="bg-card border-2 border-ink rounded-md overflow-hidden">
      <div className="relative bg-ink text-white px-6 py-4 overflow-hidden">
        <img
          src={day === 'sat' ? SAT_IMG : SUN_IMG}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/70 to-ink/40" />
        <div className="relative flex items-center gap-3">
          <span
            className={`font-display text-2xl font-bold px-2.5 py-0.5 rounded-md leading-none ${
              day === 'sat' ? 'bg-accent' : 'bg-club-green'
            }`}
          >
            {day === 'sat' ? '9' : '10'}
          </span>
          <h3 className="font-display text-base md:text-lg font-semibold uppercase tracking-wide leading-snug">{title}</h3>
        </div>
      </div>
      <ol className="divide-y divide-line">
        {items.map((it, idx) => {
          const pending = /pendiente|zehazteke|pendente|tancament|confirmed/i.test(it.time) && !/^(after|al finalizar|proba amaitzean)/i.test(it.time);
          const confirmedPlace = /confirmada|baieztat/i.test(it.place);
          return (
            <li key={it.name} className="relative pl-16 pr-5 md:pr-6 py-5 md:py-6">
              <span
                className={`absolute left-5 top-6 font-display text-xl font-bold w-8 h-8 rounded-md flex items-center justify-center leading-none text-white ${
                  day === 'sat' ? 'bg-accent' : 'bg-club-green'
                }`}
              >
                {idx + 1}
              </span>
              <div className="font-semibold text-[15px] pr-2">{it.name}</div>
              <div className="mt-2.5 space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <Clock size={16} className={`shrink-0 mt-0.5 ${pending ? 'text-amberline' : 'text-ink'}`} />
                  <span className={pending ? 'text-amberline font-medium' : 'text-ink font-medium'}>{it.time}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate2">
                  {confirmedPlace ? (
                    <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-ink" />
                  ) : (
                    <MapPin size={16} className="shrink-0 mt-0.5" />
                  )}
                  <span className="leading-snug">{it.place}</span>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function Horarios() {
  const { t } = useLang();
  const h = t.horarios;

  return (
    <section id="horarios" className="scroll-mt-16 py-16 md:py-24 bg-paper">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-accent font-semibold text-xs tracking-[0.2em] uppercase">{h.eyebrow}</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mt-3 leading-[1.05]">{h.title}</h2>
        </div>

        <div className="mt-8 bg-amberbg border border-amberline/30 rounded-md p-5 flex gap-3 items-start">
          <AlertTriangle size={20} className="text-amberline shrink-0 mt-0.5" />
          <p className="text-sm leading-relaxed text-amberline font-medium">{h.banner}</p>
        </div>

        <div className="mt-8 grid lg:grid-cols-2 gap-6">
          <DayColumn
            day="sat"
            title={h.satTitle}
            items={[
              { name: h.sat1, time: h.sat1Time, place: h.sat1Place },
              { name: h.sat2, time: h.sat2Time, place: h.sat2Place },
              { name: h.sat3, time: h.sat3Time, place: h.sat3Place },
            ]}
          />
          <DayColumn
            day="sun"
            title={h.sunTitle}
            items={[
              { name: h.sun1, time: h.sun1Time, place: h.sun1Place },
              { name: h.sun2, time: h.sun2Time, place: h.sun2Place },
              { name: h.sun3, time: h.sun3Time, place: h.sun3Place },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
