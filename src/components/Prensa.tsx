import { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';
import type { Dict } from '@/i18n/dictionaries';
import { supabase } from '@/lib/supabase';

type Errors = Partial<Record<'name' | 'media' | 'email' | 'phone' | 'days', string>>;

export default function Prensa() {
  const { t } = useLang();
  const p = t.prensa;

  const [form, setForm] = useState({ name: '', media: '', scope: 'especializada', email: '', phone: '', sat: false, sun: false });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');

  const validate = (): boolean => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = p.required;
    if (!form.media.trim()) e.media = p.required;
    if (!form.email.trim()) e.email = p.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = p.invalidEmail;
    if (!form.phone.trim()) e.phone = p.required;
    else if (!/^[+\d][\d\s\-()]{6,}$/.test(form.phone.trim())) e.phone = p.invalidPhone;
    if (!form.sat && !form.sun) e.days = p.selectDays;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    try {
      const { error } = await supabase.from('acreditaciones_prensa').insert([
        {
          'Nombre y apellidos': form.name.trim(),
          'Medio de comunicación': form.media.trim(),
          'Ámbito del medio': form.scope,
          'Correo electrónico': form.email.trim(),
          'Teléfono de contacto': form.phone.trim(),
          'Cobertura sábado': form.sat,
          'Cobertura domingo': form.sun,
        },
      ]);
      if (error) throw error;
      setStatus('ok');
    } catch {
      setStatus('error');
    }
  };

  const field = 'w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate2/50 focus:outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-colors';
  const label = 'block text-xs font-semibold uppercase tracking-[0.1em] text-slate2 mb-1.5';
  const err = 'mt-1.5 text-xs text-accent font-medium';

  if (status === 'ok') {
    return (
      <section id="prensa" className="scroll-mt-16 py-16 md:py-24 bg-paper">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Header p={p} />
          <div className="mt-10 max-w-2xl bg-card border border-line rounded-md p-8 text-center">
            <CheckCircle2 size={44} className="mx-auto text-ink" />
            <p className="mt-4 text-[15px] leading-relaxed">{p.ok}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="prensa" className="scroll-mt-16 py-16 md:py-24 bg-paper">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Header p={p} />

        <form onSubmit={onSubmit} noValidate className="mt-10 max-w-3xl bg-card border-2 border-ink rounded-md p-6 md:p-8">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className={label} htmlFor="pr-name">{p.name} *</label>
              <input id="pr-name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              {errors.name && <p className={err}>{errors.name}</p>}
            </div>
            <div>
              <label className={label} htmlFor="pr-media">{p.media} *</label>
              <input id="pr-media" className={field} value={form.media} onChange={(e) => setForm({ ...form, media: e.target.value })} />
              {errors.media && <p className={err}>{errors.media}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className={label} htmlFor="pr-scope">{p.scope}</label>
              <select id="pr-scope" className={field} value={form.scope} onChange={(e) => setForm({ ...form, scope: e.target.value })}>
                <option value="especializada">{p.scope1}</option>
                <option value="autonomica">{p.scope2}</option>
                <option value="nacional">{p.scope3}</option>
                <option value="freelance">{p.scope4}</option>
              </select>
            </div>
            <div>
              <label className={label} htmlFor="pr-email">{p.email} *</label>
              <input id="pr-email" type="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              {errors.email && <p className={err}>{errors.email}</p>}
            </div>
            <div>
              <label className={label} htmlFor="pr-phone">{p.phone} *</label>
              <input id="pr-phone" type="tel" className={field} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              {errors.phone && <p className={err}>{errors.phone}</p>}
            </div>
            <div className="sm:col-span-2">
              <span className={label}>{p.days} *</span>
              <div className="flex flex-wrap gap-4">
                {[
                  { k: 'sat' as const, label: p.daySat },
                  { k: 'sun' as const, label: p.daySun },
                ].map(({ k, label: dayLabel }) => (
                  <label key={k} className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form[k]}
                      onChange={(e) => setForm({ ...form, [k]: e.target.checked })}
                      className="h-4 w-4 accent-[#D31A26]"
                    />
                    {dayLabel}
                  </label>
                ))}
              </div>
              {errors.days && <p className={err}>{errors.days}</p>}
            </div>
          </div>

          {status === 'error' && (
            <div className="mt-5 flex items-start gap-2 bg-amberbg border border-amberline/30 rounded-md px-4 py-3 text-sm text-amberline font-medium">
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              {p.error}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="mt-6 w-full sm:w-auto bg-accent hover:bg-accent-dark disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-md transition-colors text-sm"
          >
            {status === 'sending' ? '...' : p.submit}
          </button>
        </form>
      </div>
    </section>
  );
}

function Header({ p }: { p: Dict['prensa'] }) {
  return (
    <div className="max-w-3xl">
      <span className="text-accent font-semibold text-xs tracking-[0.2em] uppercase">{p.eyebrow}</span>
      <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mt-3 leading-[1.05]">{p.title}</h2>
      <p className="mt-4 text-slate2 leading-relaxed">{p.lead}</p>
    </div>
  );
}
