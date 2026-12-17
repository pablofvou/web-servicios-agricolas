import { Calendar, MapPin, Flag, Users } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

const HERO_IMG =
  'https://images.pexels.com/photos/34935272/pexels-photo-34935272.jpeg?auto=compress&cs=tinysrgb&w=1920';

export default function Hero({ onInscribirse }: { onInscribirse: () => void }) {
  const { t } = useLang();

  const stats = [
    { icon: Calendar, label: t.stats.fechas, value: t.stats.fechasV, dot: 'bg-accent' },
    { icon: MapPin, label: t.stats.sede, value: t.stats.sedeV, dot: 'bg-club-green' },
    { icon: Flag, label: t.stats.modalidades, value: t.stats.modalidadesV, dot: 'bg-club-fuchsia' },
    { icon: Users, label: t.stats.participacion, value: t.stats.participacionV, dot: 'bg-ink' },
  ];

  return (
    <section id="hero" className="relative">
      <div className="relative bg-ink text-white overflow-hidden">
        <img
          src={HERO_IMG}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[center_30%] opacity-40 scale-105"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/85 to-ink" />
        <div className="absolute inset-0 topo-texture" />
        <div className="absolute inset-x-0 bottom-0 h-1.5 flex">
          <span className="flex-1 bg-accent" />
          <span className="flex-1 bg-club-green" />
          <span className="flex-1 bg-club-fuchsia" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <div className="h-1.5 bg-accent -mx-4 lg:-mx-8" />
          <div className="py-16 md:py-24 max-w-3xl">
            <span className="inline-block border border-white/25 bg-white/5 backdrop-blur-sm px-3 py-1.5 text-[11px] md:text-xs font-semibold tracking-[0.12em] uppercase">
              {t.hero.badge}
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-[1.02] mt-6 tracking-tight">
              {t.hero.title}
            </h1>
            <p className="mt-5 text-base md:text-lg text-white/75 leading-relaxed max-w-2xl">{t.hero.subtitle}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                onClick={onInscribirse}
                className="bg-accent hover:bg-accent-dark text-white font-semibold px-6 py-3.5 rounded-md transition-colors text-center"
              >
                {t.hero.ctaPrimary}
              </button>
              <a
                href="#pruebas"
                className="border border-white/40 hover:border-white hover:bg-white/10 text-white font-semibold px-6 py-3.5 rounded-md transition-colors text-center"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-paper border-b border-line">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-line sm:border-x border-line">
            {stats.map(({ icon: Icon, label, value, dot }, i) => (
              <div
                key={label}
                className={`flex gap-3 px-5 py-5 ${i > 0 ? 'sm:border-l border-line' : ''}`}
              >
                <span className="relative shrink-0 mt-0.5">
                  <Icon size={20} className="text-ink" />
                  <span className={`absolute -right-1 -top-1 h-2 w-2 rounded-full ${dot}`} />
                </span>
                <div>
                  <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate2">{label}</div>
                  <div className="mt-0.5 text-sm font-semibold leading-snug">{value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
