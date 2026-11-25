import { ArrowRight, CheckCircle2, Minus, XCircle } from 'lucide-react';
import { Container, SectionHeading } from './primitives';

const BEFORE = [
  { title: 'Datos repartidos en cinco archivos', detail: 'Cada área tiene su versión y nadie sabe cuál es la buena.' },
  { title: 'Cierres de caja calculados a mano', detail: 'Horas cuadrando montos y diferencias que no se explican.' },
  { title: 'Errores de cobro y doble facturación', detail: 'Se detectan días después, cuando el cliente ya reclamó.' },
  { title: 'Reportes que llegan tarde', detail: 'Para cuando el informe está listo, la decisión ya pasó.' },
];

const AFTER = [
  { title: 'Una sola fuente de verdad', detail: 'Cada venta, movimiento y producto actualizado al instante.' },
  { title: 'Cierre de caja automático', detail: 'Bimonetario, con conciliación y alertas de diferencia.' },
  { title: 'Inventario que se actualiza solo', detail: 'Mínimos, reposición y trazabilidad sin revisar estantes.' },
  { title: 'Reportes en un clic', detail: 'Desde el teléfono, con la fecha y el filtro que necesites.' },
];

export function ProblemSolution() {
  return (
    <section
      id="problema"
      aria-labelledby="problema-title"
      className="relative scroll-mt-24 overflow-hidden bg-section-light py-20 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-grid-soft opacity-[0.55] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_20%,transparent_78%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-24 h-[320px] w-[320px] rounded-full bg-brand-azure/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-10 h-[280px] w-[280px] rounded-full bg-brand-emerald/10 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <SectionHeading
            id="problema-title"
            eyebrow="El problema vs. la solución"
            title={
              <>
                El trabajo manual no es un detalle:
                <span className="bg-gradient-to-r from-brand-azure to-brand-forest bg-clip-text text-transparent">
                  {' '}
                  te está costando dinero.
                </span>
              </>
            }
          />
          <p className="max-w-lg text-[16px] leading-[1.72] text-brand-muted lg:pb-2">
            La mayoría de los negocios no tienen un problema de esfuerzo, sino de sistema. Cuando la información vive
            en archivos sueltos, cada tarea se repite y cada error se paga dos veces.
          </p>
        </div>

        <div className="relative mt-12 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-6">
          <span
            className="absolute left-1/2 top-1/2 z-10 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brand-line bg-white text-brand-muted shadow-[0_10px_24px_-14px_rgba(10,23,48,0.45)] lg:flex"
            aria-hidden="true"
          >
            <Minus className="h-4 w-4" />
          </span>

          <div className="card-surface rounded-2xl border border-brand-line p-6 shadow-[0_1px_2px_rgba(10,23,48,0.04)] sm:p-8">
            <div className="flex items-center justify-between gap-3 border-b border-brand-line pb-5">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand-muted">Hoy</p>
                <h3 className="mt-1.5 font-display text-[19px] font-semibold tracking-[-0.02em] text-brand-ink">
                  La operación en Excel
                </h3>
              </div>
              <span className="rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-[10.5px] font-semibold text-red-700">
                Riesgo alto
              </span>
            </div>

            <ul className="mt-5 space-y-4">
              {BEFORE.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <XCircle className="mt-0.5 h-[18px] w-[18px] shrink-0 text-red-400" strokeWidth={1.9} aria-hidden="true" />
                  <div>
                    <p className="text-[14.5px] font-semibold leading-snug text-brand-ink/85">{item.title}</p>
                    <p className="mt-1 text-[13px] leading-[1.6] text-brand-muted">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl border border-dashed border-brand-line bg-brand-fog/60 px-4 py-3">
              <p className="text-[12px] leading-relaxed text-brand-muted">
                Costo invisible: <span className="font-semibold text-brand-ink">entre 8 y 15 horas semanales</span> en
                tareas que un sistema resuelve solo.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-band-gradient p-6 text-white shadow-[0_28px_60px_-32px_rgba(11,42,107,0.7)] sm:p-8">
            <div className="pointer-events-none absolute inset-0 bg-blueprint-light opacity-50" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-brand-mint/25 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative">
              <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-5">
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand-mint">
                    Con SisteMérida
                  </p>
                  <h3 className="mt-1.5 font-display text-[19px] font-semibold tracking-[-0.02em] text-white">
                    La operación en un sistema
                  </h3>
                </div>
                <span className="rounded-full border border-brand-mint/30 bg-brand-mint/15 px-2.5 py-1 text-[10.5px] font-semibold text-brand-mint">
                  Control total
                </span>
              </div>

              <ul className="mt-5 space-y-4">
                {AFTER.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-mint"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[14.5px] font-semibold leading-snug text-white">{item.title}</p>
                      <p className="mt-1 text-[13px] leading-[1.6] text-white/65">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center justify-between gap-4 rounded-xl bg-white/10 px-4 py-3">
                <p className="text-[12px] leading-relaxed text-white/75">
                  Mismo equipo. <span className="font-semibold text-white">Un tercio del tiempo administrativo.</span>
                </p>
                <a
                  href="#soluciones"
                  className="group inline-flex shrink-0 items-center gap-1.5 rounded-lg text-[12.5px] font-semibold text-brand-mint transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 focus-visible:ring-offset-brand-deep"
                >
                  Ver cómo
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}