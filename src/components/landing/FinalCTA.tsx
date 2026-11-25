import { ArrowUpRight, Clock3, ShieldCheck, MessageSquare } from 'lucide-react';
import { ActionButton, ActionLink, Container, WhatsAppGlyph } from './primitives';
import { useDiagnostic } from './DiagnosticDialog';
import { WHATSAPP_DEFAULT_MESSAGE, whatsappLink, CONTACT } from '@/lib/site';

const ASSURANCES = [
  { icon: Clock3, text: '15 minutos, sin costo' },
  { icon: MessageSquare, text: 'Sin discurso de ventas' },
  { icon: ShieldCheck, text: 'Confidencialidad de tus datos' },
];

export function FinalCTA() {
  const { openDiagnostic } = useDiagnostic();

  return (
    <section
      id="diagnostico"
      aria-labelledby="cta-title"
      className="relative overflow-hidden bg-section-tint px-5 pb-20 pt-16 sm:px-8 lg:pb-28 lg:pt-20"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-dots-soft opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_10%,transparent_75%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[24px] bg-hero-mesh px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
        <div className="pointer-events-none absolute inset-0 bg-blueprint-light opacity-40" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-24 -top-28 h-[420px] w-[420px] rounded-full bg-brand-azure/30 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 left-1/3 h-[320px] w-[320px] rounded-full bg-brand-emerald/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
          <div>
            <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-mint">
              <span className="h-[2px] w-6 bg-brand-mint" aria-hidden="true" />
              Asesoría gratuita
            </p>
            <h2
              id="cta-title"
              className="mt-5 max-w-xl font-display text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[38px] lg:text-[42px]"
            >
              Descubre hoy qué procesos de tu negocio puedes automatizar.
            </h2>
            <p className="mt-5 max-w-lg text-[15.5px] leading-[1.72] text-white/65">
              Agenda 15 minutos con nosotros. Revisamos tu operación actual, identificamos las dos tareas que más
              tiempo te consumen y te decimos con claridad si un sistema las resuelve.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ActionButton variant="light" size="lg" onClick={openDiagnostic} className="w-full sm:w-auto">
                Agendar asesoría gratuita
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </ActionButton>
              <ActionLink
                href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline-light"
                size="lg"
                className="w-full sm:w-auto"
              >
                <WhatsAppGlyph />
                Escribir por WhatsApp
              </ActionLink>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {ASSURANCES.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2 text-[12.5px] font-medium text-white/55">
                  <Icon className="h-4 w-4 text-brand-mint" strokeWidth={1.7} aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm sm:p-6">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/45">
              Qué revisamos en la llamada
            </p>
            <ol className="mt-4 space-y-3.5">
              {[
                'Dónde se concentra el trabajo manual de tu equipo.',
                'Qué datos ya tienes y cuáles faltan para operar.',
                'Qué módulo conviene construir primero.',
                'Un estimado de tiempo y alcance, sin compromiso.',
              ].map((item, i) => (
                <li key={item} className="flex gap-3">
                  <span className="tabular flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-brand-mint/40 bg-brand-mint/10 text-[10.5px] font-semibold text-brand-mint">
                    {i + 1}
                  </span>
                  <span className="text-[13px] leading-[1.6] text-white/75">{item}</span>
                </li>
              ))}
            </ol>
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
              <p className="text-[11.5px] text-white/40">También puedes escribirnos directo</p>
              <a
                href={`mailto:${CONTACT.email}`}
                className="rounded text-[11.5px] font-semibold text-white/80 underline decoration-white/30 underline-offset-2 transition-colors hover:text-white hover:decoration-brand-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 focus-visible:ring-offset-brand-midnight"
              >
                {CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}