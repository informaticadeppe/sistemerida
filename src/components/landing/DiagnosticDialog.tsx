import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { CONTACT, WHATSAPP_DEFAULT_MESSAGE, whatsappLink } from '@/lib/site';
import { ActionButton, WhatsAppGlyph } from './primitives';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';

type DiagnosticContextValue = {
  openDiagnostic: () => void;
};

const DiagnosticContext = createContext<DiagnosticContextValue | null>(null);

export function useDiagnostic() {
  const ctx = useContext(DiagnosticContext);
  if (!ctx) throw new Error('useDiagnostic must be used inside DiagnosticProvider');
  return ctx;
}

const PROCESS_OPTIONS = [
  'Caja y control de cobros',
  'Inventario y almacén',
  'Facturación y constancias',
  'Reportes y dashboards',
  'Documentos y expedientes',
  'Aún no lo tengo claro',
];

type FormState = {
  name: string;
  company: string;
  phone: string;
  process: string;
  detail: string;
};

const EMPTY_FORM: FormState = { name: '', company: '', phone: '', process: '', detail: '' };

const fieldBase =
  'w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-brand-ink placeholder:text-brand-muted/60 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-brand-azure/30 focus:border-brand-azure';

export function DiagnosticProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openDiagnostic = useCallback(() => setOpen(true), []);
  const value = useMemo(() => ({ openDiagnostic }), [openDiagnostic]);

  return (
    <DiagnosticContext.Provider value={value}>
      {children}
      <DiagnosticDialog open={open} onOpenChange={setOpen} />
    </DiagnosticContext.Provider>
  );
}

function DiagnosticDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sentLink, setSentLink] = useState<string | null>(null);

  const update = (key: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const reset = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setSentLink(null);
    setSubmitting(false);
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) reset();
    onOpenChange(next);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Indica tu nombre para saber con quién hablamos.';
    if (!form.company.trim()) nextErrors.company = 'Escribe el nombre de tu empresa o negocio.';
    if (!/^[0-9+\s()-]{7,}$/.test(form.phone.trim())) nextErrors.phone = 'Usa un número de WhatsApp válido.';
    if (!form.process) nextErrors.process = 'Selecciona el proceso que más te cuesta hoy.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    const message = [
      'Hola SisteMérida, quiero agendar el diagnóstico gratuito de 15 minutos.',
      '',
      `Nombre: ${form.name.trim()}`,
      `Empresa: ${form.company.trim()}`,
      `WhatsApp: ${form.phone.trim()}`,
      `Proceso a revisar: ${form.process}`,
      form.detail.trim() ? `Detalle: ${form.detail.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const link = whatsappLink(message);
    setSentLink(link);
    window.open(link, '_blank', 'noopener,noreferrer');
    setSubmitting(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[92vh] w-[calc(100%-1.5rem)] max-w-[520px] overflow-y-auto rounded-2xl border-brand-line p-0 sm:rounded-3xl">
        {sentLink ? (
          <div className="p-7 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-mint to-brand-emerald text-[#04231C]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-[24px] font-semibold leading-tight tracking-[-0.02em] text-brand-ink">
              Tu mensaje está listo
            </h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-brand-muted">
              Abrimos WhatsApp con el resumen de tu solicitud. Solo pulsa enviar y te respondemos con dos horarios
              disponibles para el diagnóstico de 15 minutos.
            </p>
            <ActionButton
              variant="whatsapp"
              size="lg"
              className="mt-6 w-full"
              onClick={() => window.open(sentLink, '_blank', 'noopener,noreferrer')}
            >
              <WhatsAppGlyph />
              Abrir WhatsApp de nuevo
            </ActionButton>
            <p className="mt-4 text-center text-[13px] text-brand-muted">
              ¿Prefieres correo? Escríbenos a{' '}
              <a className="font-semibold text-brand-azure underline underline-offset-2" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8" noValidate>
            <DialogHeader className="text-left">
              <DialogTitle className="font-display text-[24px] font-semibold leading-tight tracking-[-0.02em] text-brand-ink">
                Solicitar diagnóstico
              </DialogTitle>
              <DialogDescription className="mt-2 text-[14px] leading-[1.65] text-brand-muted">
                15 minutos, sin costo y sin compromiso. Revisamos tu operación actual y te decimos qué automatizar
                primero.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-6 space-y-4">
              <Field label="Nombre y apellido" htmlFor="diag-name" error={errors.name} required>
                <input
                  id="diag-name"
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Ej. María Rangel"
                  aria-invalid={Boolean(errors.name)}
                  className={`${fieldBase} ${errors.name ? 'border-red-400' : 'border-brand-line'}`}
                />
              </Field>

              <Field label="Empresa o negocio" htmlFor="diag-company" error={errors.company} required>
                <input
                  id="diag-company"
                  value={form.company}
                  onChange={update('company')}
                  placeholder="Ej. Comercial Los Andes"
                  aria-invalid={Boolean(errors.company)}
                  className={`${fieldBase} ${errors.company ? 'border-red-400' : 'border-brand-line'}`}
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="WhatsApp" htmlFor="diag-phone" error={errors.phone} required>
                  <input
                    id="diag-phone"
                    inputMode="tel"
                    value={form.phone}
                    onChange={update('phone')}
                    placeholder="0412 000 0000"
                    aria-invalid={Boolean(errors.phone)}
                    className={`${fieldBase} ${errors.phone ? 'border-red-400' : 'border-brand-line'}`}
                  />
                </Field>

                <Field label="Proceso a revisar" htmlFor="diag-process" error={errors.process} required>
                  <select
                    id="diag-process"
                    value={form.process}
                    onChange={update('process')}
                    aria-invalid={Boolean(errors.process)}
                    className={`${fieldBase} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235B6B84%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:18px_18px] bg-[right_14px_center] bg-no-repeat pr-10 ${
                      errors.process ? 'border-red-400' : 'border-brand-line'
                    }`}
                  >
                    <option value="">Selecciona una opción</option>
                    {PROCESS_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="¿Qué te quita más tiempo hoy?" htmlFor="diag-detail" hint="Opcional">
                <textarea
                  id="diag-detail"
                  value={form.detail}
                  onChange={update('detail')}
                  rows={3}
                  placeholder="Ej. Llevamos el inventario en tres archivos y el cierre de caja se hace a mano cada noche."
                  className={`${fieldBase} resize-none border-brand-line`}
                />
              </Field>
            </div>

            <ActionButton type="submit" variant="whatsapp" size="lg" className="mt-6 w-full" disabled={submitting}>
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <WhatsAppGlyph />}
              Continuar por WhatsApp
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </ActionButton>

            <p className="mt-4 text-[12px] leading-relaxed text-brand-muted">
              Usamos tus datos solo para coordinar esta asesoría. No enviamos publicidad ni compartimos tu información.
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-center gap-1 text-[12.5px] font-semibold text-brand-ink">
        {label}
        {required ? <span className="text-brand-forest">*</span> : null}
        {hint ? <span className="font-normal text-brand-muted">· {hint}</span> : null}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-[12px] font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function DiagnosticLink({ children }: { children: ReactNode }) {
  const { openDiagnostic } = useDiagnostic();
  return (
    <button type="button" onClick={openDiagnostic} className="contents text-left">
      {children}
    </button>
  );
}

export { WHATSAPP_DEFAULT_MESSAGE };