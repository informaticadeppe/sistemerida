import { useState } from 'react';
import { Container, SectionHeading } from './primitives';
import { ArrowRight, BadgeCheck, Building2, Network, Store } from 'lucide-react';

const CASES = [
  {
    id: 'comercio',
    tab: 'Comercios',
    icon: Store,
    title: 'Retail con inventario repartido entre varias sedes',
    context:
      'Tres sucursales, cuatro archivos de Excel y un cierre de caja que se cuadraba cada noche a mano.',
    before: 'Reporte de stock desactualizado 2 días',
    after: 'Stock unificado y actualizado al instante',
    points: [
      'Caja bimonetaria con tasa del día y arqueo automático',
      'Inventario compartido entre sedes con alertas de mínimo',
      'Cierre de caja listo en minutos, no en una jornada completa',
    ],
    metric: { value: '−94%', label: 'tiempo de cierre semanal' },
    accent: 'from-brand-azure to-brand-deep',
  },
  {
    id: 'servicios',
    tab: 'Servicios',
    icon: Building2,
    title: 'Empresa de servicios que emitía documentos a mano',
    context:
      'Cada documento se redactaba en Word, se imprimía y se firmaba. El cliente esperaba hasta dos días.',
    before: 'Documentos entregados en 48 horas',
    after: 'Documentos con QR en minutos',
    points: [
      'Generación automática en PDF con la identidad de la empresa',
      'Validación por código QR desde cualquier teléfono',
      'Historial de emisiones consultable y auditable',
    ],
    metric: { value: '2 min', label: 'emisión y validación' },
    accent: 'from-brand-mint to-brand-emerald',
  },
  {
    id: 'organizaciones',
    tab: 'Organizaciones',
    icon: BadgeCheck,
    title: 'Organización con solicitudes en papel',
    context:
      'Las solicitudes internas pasaban de escritorio en escritorio y nadie sabía en qué estado estaban.',
    before: 'Solicitudes sin seguimiento',
    after: 'Flujo con estados y responsables',
    points: [
      'Flujos de aprobación con trazabilidad por etapa',
      'Notificaciones automáticas al responsable actual',
      'Tablero con tiempos de respuesta por área',
    ],
    metric: { value: '3×', label: 'más rápido en aprobaciones' },
    accent: 'from-brand-deep to-brand-forest',
  },
  {
    id: 'datos',
    tab: 'Datos',
    icon: Network,
    title: 'Gerencia sin visibilidad de sus indicadores',
    context:
      'Cada área entregaba su reporte en un formato distinto y consolidarlos tomaba días de trabajo.',
    before: 'Indicadores consolidados cada mes',
    after: 'Panel único actualizado en tiempo real',
    points: [
      'Conexión de fuentes dispersas en un solo modelo de datos',
      'Indicadores de ventas, caja, stock y productividad',
      'Alertas cuando un indicador sale del rango esperado',
    ],
    metric: { value: 'Tiempo real', label: 'visibilidad de la operación' },
    accent: 'from-brand-azure to-brand-emerald',
  },
];

export function UseCases() {
  const [active, setActive] = useState(CASES[0].id);
  const current = CASES.find((c) => c.id === active) ?? CASES[0];
  const Icon = current.icon;

  return (
    <section
      id="casos-de-uso"
      aria-labelledby="casos-title"
      className="relative overflow-hidden bg-section-light py-20 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-dots-soft opacity-40 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_35%,#000_20%,transparent_78%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-28 top-24 h-[320px] w-[320px] rounded-full bg-brand-azure/12 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative">
        <SectionHeading
          id="casos-title"
          eyebrow="Casos de uso"
          title={
            <>
              Problemas reales que ya
              <br className="hidden sm:block" /> convertimos en sistemas.
            </>
          }
          description="Ejemplos de operaciones que dejaron de depender de planillas, papel y memoria humana."
        />

        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Casos de uso por sector">
          {CASES.map((c) => {
            const TabIcon = c.icon;
            const isActive = c.id === active;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`case-${c.id}`}
                id={`tab-${c.id}`}
                onClick={() => setActive(c.id)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 text-[13.5px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-azure focus-visible:ring-offset-2 ${
                  isActive
                    ? 'border-transparent bg-gradient-to-r from-brand-azure to-brand-deep text-white shadow-[0_12px_26px_-16px_rgba(43,107,255,0.9)]'
                    : 'border-brand-line bg-white text-brand-ink/75 hover:border-brand-azure/30 hover:text-brand-ink'
                }`}
              >
                <TabIcon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                {c.tab}
              </button>
            );
          })}
        </div>

        <div
          id={`case-${current.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          key={current.id}
          className="rise-in card-surface mt-6 grid gap-6 overflow-hidden rounded-[20px] border border-brand-line p-6 shadow-[0_24px_60px_-38px_rgba(10,23,48,0.4)] sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:p-10"
        >
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-muted">
              <Icon className="h-4 w-4 text-brand-azure" strokeWidth={1.8} aria-hidden="true" />
              {current.tab}
            </div>
            <h3 className="mt-4 max-w-md font-display text-[23px] font-semibold leading-[1.28] tracking-[-0.025em] text-brand-ink sm:text-[26px]">
              {current.title}
            </h3>
            <p className="mt-3.5 max-w-lg text-[15px] leading-[1.7] text-brand-muted">{current.context}</p>

            <ul className="mt-6 space-y-3">
              {current.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    className={`mt-2 h-1 w-1 shrink-0 rounded-full bg-gradient-to-r ${current.accent}`}
                    aria-hidden="true"
                  />
                  <span className="text-[14px] leading-[1.6] text-brand-ink/80">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <div className="rounded-xl border border-brand-line bg-brand-fog/70 px-4 py-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-muted">Antes</p>
              <p className="mt-1.5 text-[13.5px] font-medium text-brand-muted line-through decoration-red-300">
                {current.before}
              </p>
            </div>
            <div className="rounded-xl border border-brand-emerald/25 bg-brand-emerald/[0.08] px-4 py-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-forest">Después</p>
              <p className="mt-1.5 text-[13.5px] font-semibold text-brand-ink">{current.after}</p>
            </div>

            <div
              className={`mt-auto flex items-end justify-between gap-3 rounded-xl bg-gradient-to-br ${current.accent} px-4 py-4 text-white shadow-[0_18px_38px_-22px_rgba(10,23,48,0.7)]`}
            >
              <div>
                <p className="tabular font-display text-[26px] font-semibold leading-none tracking-[-0.03em]">
                  {current.metric.value}
                </p>
                <p className="mt-1.5 text-[11.5px] leading-snug text-white/75">{current.metric.label}</p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15" aria-hidden="true">
                <Icon className="h-4 w-4" strokeWidth={1.8} />
              </span>
            </div>

            <a
              href="#diagnostico"
              className="group inline-flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-brand-line bg-white px-4 text-[13.5px] font-semibold text-brand-ink transition-colors hover:border-brand-azure/35 hover:bg-brand-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-azure focus-visible:ring-offset-2"
            >
              Quiero algo así
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}