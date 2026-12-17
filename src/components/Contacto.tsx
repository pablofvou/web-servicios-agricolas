import { useState } from 'react';
import { Mail, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';
import { LANGS } from '@/i18n/dictionaries';
import { supabase } from '@/lib/supabase';

export default function Contacto() {
  const { t } = useLang();
  const c = t.contacto;
  
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = c.required;
    if (!form.email.trim()) e.email = c.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = c.invalidEmail;
    if (!form.type) e.type = c.selectType;
    if (!form.message.trim()) e.message = c.required;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    try {
      const { error } = await supabase.from('dudas').insert([
        {
          Nombre: form.name.trim(),
          'Correo electrónico': form.email.trim(),
          'Tipo de consulta': form.type,
          Mensaje: form.message.trim(),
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

  return (
    <section id="contacto" className="scroll-mt-16 py-16 md:py-24 bg-paper">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <span className="text-accent font-semibold text-xs tracking-[0.2em] uppercase">{c.eyebrow}</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mt-3 leading-[1.05]">{c.title}</h2>
            <p className="mt-4 text-slate2 leading-relaxed max-w-md">{c.text}</p>
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <Mail size={20} className="text-accent shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate2">{c.organiza}</div>
                  <div className="font-semibold mt-0.5">Club Montañeros Aragón Barbastro</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-accent shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate2">{c.sede}</div>
                  <div className="font-semibold mt-0.5">{c.sedeV}</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            {status === 'ok' ? (
              <div className="bg-card border border-line rounded-md p-8 text-center h-full flex flex-col items-center justify-center">
                <CheckCircle2 size={44} className="text-ink" />
                <p className="mt-4 text-[15px] leading-relaxed max-w-sm">{c.ok}</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="bg-card border border-line rounded-md p-6 md:p-8">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className={label} htmlFor="ct-name">{c.name} *</label>
                    <input id="ct-name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    {errors.name && <p className={err}>{errors.name}</p>}
                  </div>
                  <div>
                    <label className={label} htmlFor="ct-email">{c.email} *</label>
                    <input id="ct-email" type="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    {errors.email && <p className={err}>{errors.email}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className={label} htmlFor="ct-type">{c.type} *</label>
                    <select id="ct-type" className={field} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                      <option value="">—</option>
                      <option value="deportista">{c.type1}</option>
                      <option value="club">{c.type2}</option>
                      <option value="prensa">{c.type3}</option>
                      <option value="publico">{c.type4}</option>
                    </select>
                    {errors.type && <p className={err}>{errors.type}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className={label} htmlFor="ct-message">{c.message} *</label>
                    <textarea id="ct-message" rows={5} className={`${field} resize-y`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                    {errors.message && <p className={err}>{errors.message}</p>}
                  </div>
                </div>

                {status === 'error' && (
                  <div className="mt-5 flex items-start gap-2 bg-amberbg border border-amberline/30 rounded-md px-4 py-3 text-sm text-amberline font-medium">
                    <AlertCircle size={18} className="shrink-0 mt-0.5" />
                    {c.error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="mt-6 w-full sm:w-auto bg-accent hover:bg-accent-dark disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-md transition-colors text-sm"
                >
                  {status === 'sending' ? '...' : c.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { lang, setLang, t } = useLang();
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-10">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-center">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">{t.footer.organizador}</div>
            <div className="font-display text-lg font-semibold uppercase mt-0.5">Club Montañeros Aragón Barbastro</div>
          </div>
          <div className="hidden sm:block h-8 w-px bg-white/15" />
          {['FEDME', 'FAM', 'Aramón Cerler'].map((b) => (
            <div key={b}>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">{t.footer.colaboradores}</div>
              <div className="font-display text-lg font-semibold uppercase mt-0.5">{b}</div>
            </div>
          ))}
        </div>
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>{t.footer.rights}</p>
          <div className="flex items-center gap-1">
            {LANGS.map((l, i) => (
              <span key={l.code} className="flex items-center">
                {i > 0 && <span className="mx-1 text-white/25">·</span>}
                <button
                  onClick={() => setLang(l.code)}
                  className={`uppercase transition-colors ${
                    lang === l.code ? 'text-accent font-bold' : 'hover:text-white'
                  }`}
                >
                  {l.label}
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
