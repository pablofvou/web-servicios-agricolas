import { useState } from 'react';
import { ExternalLink, ShieldCheck, X, UserCheck, Users } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';
import RegistrationWizard, { FEDME_REG_URL, FedmeCta } from '@/components/RegistrationWizard';

type Cta = { label: string; dark: boolean };

function AccessCard({
  title,
  req,
  cta,
  onSelect,
  open,
}: {
  title: string;
  req: string;
  cta: Cta;
  onSelect: () => void;
  open: boolean;
}) {
  const Icon = open ? Users : UserCheck;
  return (
    <article
      className={`bg-card border border-line rounded-md p-6 flex flex-col gap-4 transition-colors relative overflow-hidden hover:border-ink border-t-[3px] ${
        open ? 'border-t-club-fuchsia' : 'border-t-accent'
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`shrink-0 w-9 h-9 rounded-md flex items-center justify-center text-white ${
            open ? 'bg-club-fuchsia' : 'bg-accent'
          }`}
        >
          <Icon size={18} />
        </span>
        <h3 className="font-display text-2xl font-bold uppercase leading-[1.1]">{title}</h3>
      </div>
      <p className="text-sm text-slate2 leading-relaxed flex-1">{req}</p>
      <FedmeCta label={cta.label} full />
    </article>
  );
}

export default function Inscripciones() {
  const { t } = useLang();
  const [modalFor, setModalFor] = useState<string | null>(null);

  const cards = [
    { title: t.ins.c1Title, req: t.ins.c1Req, cta: { label: t.ins.c1Btn, dark: false }, open: false },
    { title: t.ins.c2Title, req: t.ins.c2Req, cta: { label: t.ins.c2Btn, dark: true }, open: true },
    { title: t.ins.c3Title, req: t.ins.c3Req, cta: { label: t.ins.c3Btn, dark: false }, open: false },
    { title: t.ins.c4Title, req: t.ins.c4Req, cta: { label: t.ins.c4Btn, dark: true }, open: true },
  ];

  return (
    <section id="inscripciones" className="scroll-mt-16 py-16 md:py-24 bg-paper2 border-y border-line">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-accent font-semibold text-xs tracking-[0.2em] uppercase">{t.ins.eyebrow}</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mt-3 leading-[1.05]">{t.ins.title}</h2>
          <p className="mt-4 text-slate2 leading-relaxed">{t.ins.lead}</p>
        </div>

        <div className="mt-10">
          <RegistrationWizard />
        </div>

        <div className="mt-10 grid sm:grid-cols-2 gap-6">
          {cards.map((c) => (
            <AccessCard key={c.title} title={c.title} req={c.req} cta={c.cta} open={c.open} onSelect={() => setModalFor(c.title)} />
          ))}
        </div>

        <div className="mt-8 bg-card border border-line rounded-md p-5 flex gap-3 items-start">
          <ShieldCheck size={20} className="text-slate2 shrink-0 mt-0.5" />
          <p className="text-sm text-slate2 leading-relaxed">{t.ins.note}</p>
        </div>
      </div>

      {modalFor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm"
          onClick={() => setModalFor(null)}
        >
          <div
            className="bg-card rounded-md border border-line max-w-md w-full p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-2xl font-bold uppercase">{t.ins.modalTitle}</h3>
              <button onClick={() => setModalFor(null)} className="p-1 text-slate2 hover:text-ink" aria-label="Close">
                <X size={20} />
              </button>
            </div>
            <div className="mt-4 text-sm text-slate2 leading-relaxed">
              <div className="bg-paper2 border border-line rounded-md px-4 py-3 mb-4">
                <span className="font-semibold text-ink">{t.ins.modalSelected}</span>
                <div className="mt-1 font-semibold">{modalFor}</div>
              </div>
              {t.ins.modalBody}
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={FEDME_REG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-accent hover:bg-accent-dark text-white font-semibold px-5 py-3 rounded-md transition-colors text-center text-sm inline-flex items-center justify-center gap-2"
              >
                {t.ins.modalConfirm}
                <ExternalLink size={15} />
              </a>
              <button
                onClick={() => setModalFor(null)}
                className="flex-1 border border-line hover:bg-paper2 font-semibold px-5 py-3 rounded-md transition-colors text-sm"
              >
                {t.ins.modalCancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
