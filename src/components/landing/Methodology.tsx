import { ClipboardCheck, CodeXml, Rocket } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { darkSection, panel, sectionShell, SectionHeading } from './parts';

type Step = {
  index: string;
  icon: LucideIcon;
  title: string;
  description: string;
  deliverable: string;
  duration: string;
};

const steps: Step[] = [
  {
    index: '01',
    icon: ClipboardCheck,
    title: 'Diagnóstico',
    description:
      'Visitamos o conversamos con tu equipo, revisamos cómo vendes, compras y cierras el día. Detectamos dónde se pierde tiempo y dinero.',
    deliverable: 'Mapa de procesos y propuesta cerrada',
    duration: '1 semana',
  },
  {
    index: '02',
    icon: CodeXml,
    title: 'Desarrollo',
    description:
      'Construimos el sistema con tus productos, precios, usuarios y reglas reales. Lo pruebas mientras avanza, no al final.',
    deliverable: 'Sistema configurado y probado',
    duration: '2 a 4 semanas',
  },
  {
    index: '03',
    icon: Rocket,
    title: 'Implementación',
    description:
      'Cargamos tus datos, entrenamos a tu personal y acompañamos la primera semana de operación con soporte directo.',
    deliverable: 'Equipo operando + soporte',
    duration: '1 semana',
  },
];

export function Methodology() {
  return (
    <section id="metodologia" aria-labelledby="metodologia-title" className={darkSection}>
      <div aria-hidden="true" className="brand-aurora absolute inset-0 opacity-60" />
      <div className={`${sectionShell} py-16 sm:py-20 lg:py-24`}>
        <SectionHeading
          titleId="metodologia-title"
          label="Metodología"
          title="Tres pasos, sin sorpresas ni letra pequeña."
          description="Un proceso corto y transparente. Sabes qué se entrega, cuándo y cuánto cuesta desde el primer día."
        />

        <ol className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {steps.map((step, position) => (
            <li key={step.index} className="relative">
              {position < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-[46px] top-[78px] hidden h-px w-[calc(100%-30px)] border-t border-dashed border-brand-secondary/30 lg:block"
                />
              )}
              <div className={`relative flex h-full flex-col ${panel} p-5 sm:p-6`}>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-brand-secondary/[0.1] text-brand-secondary-light">
                    <step.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-[26px] font-extrabold leading-none tracking-[-0.04em] text-white/15">
                    {step.index}
                  </span>
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-3">
                  <h3 className="text-[18px] font-bold text-white">{step.title}</h3>
                  <span className="shrink-0 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-brand-accent/90">
                    {step.duration}
                  </span>
                </div>

                <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-white/60 sm:text-[14px]">
                  {step.description}
                </p>

                <div className="mt-5 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
                    Entregable
                  </p>
                  <p className="mt-1 text-[13.5px] font-semibold leading-snug text-white/90">
                    {step.deliverable}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}