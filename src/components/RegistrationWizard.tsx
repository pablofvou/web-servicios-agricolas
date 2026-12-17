import { useState } from 'react';
import { AlertTriangle, ArrowLeft, Compass, ExternalLink, RotateCcw, Ticket } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export const FEDME_REG_URL =
  'https://inscripciones.fedme.es/es/evento/-iii-y-iv-copa-de-espana-skimo-aramon-cerler-xxvi-cronoescalada-memorial-del-recuerdo-y-iii-open-spr/inscripcion/selecciona-tarifa?auto=1&frm=1&tit=1&cmp=1';

export function FedmeCta({ label, full }: { label: string; full?: boolean }) {
  return (
    <a
      href={FEDME_REG_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold px-5 py-3 rounded-md transition-colors text-sm ${full ? 'w-full' : ''}`}
    >
      {label}
      <ExternalLink size={16} />
    </a>
  );
}

type Answers = {
  race: 'sprint' | 'vertical' | 'both' | null;
  license: 'fedme' | 'fam' | 'other' | 'open' | null;
  part: 'oficial' | 'memorial' | null;
  reg: 'individual' | 'grupal' | null;
};

type Result = { kind: 'rate'; name: string } | { kind: 'open' } | { kind: 'notice' };

function computeResult(a: Answers): Result {
  const { race, license, part, reg } = a;
  if (license === 'open') return { kind: 'open' };
  if (part === 'memorial') {
    if (license === 'other')
      return { kind: 'rate', name: "XXVI Cronoescalada 'Memorial del Recuerdo' Federados en Montaña en otras autonomías (43,00 €)" };
    return { kind: 'rate', name: "XXVI Cronoescalada 'Memorial del recuerdo' Federados FEDME y FAM (37,00 €)" };
  }
  if (license === 'fedme') {
    const suffix = reg === 'grupal' ? ' Grupal' : '';
    const price = reg === 'grupal' ? '37,00 €/individual' : '37,00 €';
    const priceBoth = reg === 'grupal' ? '72,00 €/individual' : '72,00 €';
    if (race === 'sprint') return { kind: 'rate', name: `Copa de España Sprint FEDME${suffix} (${price})` };
    if (race === 'vertical') return { kind: 'rate', name: `Copa de España Vertical FEDME${suffix} (${price})` };
    return { kind: 'rate', name: `Copa de España Sprint FEDME + Copa de España Vertical FEDME${suffix} (${priceBoth})` };
  }
  if (license === 'fam') {
    if (race === 'sprint') return { kind: 'rate', name: 'Copa de Aragón Sprint Federados FAM (37,00 €)' };
    if (race === 'vertical') return { kind: 'rate', name: 'Cto. de Aragón Vertical Federados FAM (37,00 €)' };
    return {
      kind: 'rate',
      name: 'Copa de Aragón Sprint Federados FAM + Cto. de Aragón Vertical Federados FAM (72,00 €)',
    };
  }
  return { kind: 'notice' };
}

export default function RegistrationWizard() {
  const { t } = useLang();
  const a = t.ins;
  const [answers, setAnswers] = useState<Answers>({ race: null, license: null, part: null, reg: null });

  const step =
    answers.race === null ? 0 : answers.license === null ? 1 : answers.part === null ? 2 : answers.reg === null ? 3 : 4;

  const steps: { title: string; options: { v: string; label: string }[]; pick: (v: string) => void }[] = [
    {
      title: a.step1,
      options: [
        { v: 'sprint', label: a.step1o1 },
        { v: 'vertical', label: a.step1o2 },
        { v: 'both', label: a.step1o3 },
      ],
      pick: (v) => setAnswers((p) => ({ ...p, race: v as 'sprint' | 'vertical' | 'both' })),
    },
    {
      title: a.step2,
      options: [
        { v: 'fedme', label: a.step2o1 },
        { v: 'fam', label: a.step2o2 },
        { v: 'other', label: a.step2o3 },
        { v: 'open', label: a.step2o4 },
      ],
      pick: (v) => setAnswers((p) => ({ ...p, license: v as 'fedme' | 'fam' | 'other' | 'open' })),
    },
    {
      title: a.step3,
      options: [
        { v: 'oficial', label: a.step3o1 },
        { v: 'memorial', label: a.step3o2 },
      ],
      pick: (v) => setAnswers((p) => ({ ...p, part: v as 'oficial' | 'memorial' })),
    },
    {
      title: a.step4,
      options: [
        { v: 'individual', label: a.step4o1 },
        { v: 'grupal', label: a.step4o2 },
      ],
      pick: (v) => setAnswers((p) => ({ ...p, reg: v as 'individual' | 'grupal' })),
    },
  ];

  const back = () =>
    setAnswers((p) => {
      if (p.reg !== null) return { ...p, reg: null };
      if (p.part !== null) return { ...p, part: null };
      if (p.license !== null) return { ...p, license: null };
      if (p.race !== null) return { ...p, race: null };
      return p;
    });

  const restart = () => setAnswers({ race: null, license: null, part: null, reg: null });

  const result = step === 4 ? computeResult(answers) : null;

  return (
    <div className="bg-card border-2 border-ink rounded-md overflow-hidden">
      <div className="px-6 md:px-8 pt-6 md:pt-8">
        <div className="flex items-center gap-2.5">
          <span className="shrink-0 w-9 h-9 rounded-md bg-accent text-white flex items-center justify-center">
            <Compass size={18} />
          </span>
          <h3 className="font-display text-2xl md:text-3xl font-bold uppercase">{a.title}</h3>
        </div>
        <p className="text-slate2 text-sm mt-2 leading-relaxed">{a.lead}</p>
        <div className="flex gap-1.5 mt-5" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-200 ${i <= Math.min(step, 3) ? 'bg-accent' : 'bg-line'}`}
            />
          ))}
        </div>
      </div>

      <div className="px-6 md:px-8 pb-6 md:pb-8 pt-5">
        {step < 4 ? (
          <>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-slate2">
                {a.stepN} {step + 1} {a.stepOf}
              </span>
              {step > 0 && (
                <button
                  onClick={back}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate2 hover:text-ink transition-colors"
                >
                  <ArrowLeft size={14} />
                  {a.back}
                </button>
              )}
            </div>
            <h4 className="font-display text-xl md:text-2xl font-bold uppercase mt-2 leading-snug">{steps[step].title}</h4>
            <div className="grid sm:grid-cols-2 gap-2.5 mt-4">
              {steps[step].options.map((o) => (
                <button
                  key={o.v}
                  onClick={() => steps[step].pick(o.v)}
                  className="text-left border border-line rounded-md px-4 py-3.5 text-sm font-semibold leading-snug hover:border-accent hover:bg-accent/5 transition-colors"
                >
                  {o.label}
                </button>
              ))}
            </div>
          </>
        ) : (
          result && (
            <div>
              {result.kind === 'rate' ? (
                <div className="bg-ink text-white rounded-md p-6">
                  <div className="flex items-center gap-2 text-club-fuchsia">
                    <Ticket size={18} />
                    <span className="text-xs font-semibold tracking-[0.14em] uppercase">{a.resultTitle}</span>
                  </div>
                  <p className="text-white/60 text-sm mt-2">{a.resultLead}</p>
                  <div className="font-display text-2xl md:text-3xl font-bold leading-tight mt-2">{result.name}</div>
                  <div className="mt-5">
                    <FedmeCta label={a.goToFedme} />
                  </div>
                </div>
              ) : (
                <div className="bg-amberbg border border-amberline/30 rounded-md p-6">
                  <div className="flex items-center gap-2 text-amberline">
                    <AlertTriangle size={18} />
                    <span className="text-xs font-semibold tracking-[0.14em] uppercase">
                      {result.kind === 'open' ? a.openTitle : a.otherTitle}
                    </span>
                  </div>
                  <p className="text-amberline text-sm font-medium mt-2 leading-relaxed">
                    {result.kind === 'open' ? a.openNotice : a.otherNotice}
                  </p>
                  <div className="mt-5">
                    <FedmeCta label={a.goToFedme} />
                  </div>
                </div>
              )}
              <button
                onClick={restart}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate2 hover:text-ink transition-colors"
              >
                <RotateCcw size={14} />
                {a.restart}
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
}
