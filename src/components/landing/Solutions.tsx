import { ArrowUpRight, Boxes, ChartColumnBig, CloudOff, QrCode, WifiOff } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { site, whatsappLink } from '@/lib/site';
import {
  darkSection,
  panel,
  panelStrong,
  sectionShell,
  SectionHeading,
  WhatsAppGlyph,
} from './parts';

type Solution = {
  index: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  message: string;
  featured?: boolean;
};

const solutions: Solution[] = [
  {
    index: '01',
    icon: Boxes,
    title: 'Control de caja e inventarios bimonetarios',
    description:
      'Una sola pantalla para vender, cobrar en bolívares o divisas y saber qué queda en el anaquel. Sin recalcular a mano ni cerrar con dudas.',
    features: [
      'Cierre diario automático por método de pago',
      'Inventario con alertas de stock mínimo',
      'Precios y totales actualizados a tasa del día',
    ],
    message: site.messages.caja,
  },
  {
    index: '02',
    icon: QrCode,
    title: 'Reportes y constancias con QR automáticos',
    description:
      'Cada venta, pago o entrega genera su comprobante verificable. La información se ordena sola para que tú solo revises y firmes.',
    features: [
      'Constancias y recibos con QR verificable',
      'Reportes de ventas, gastos y utilidad',
      'Exportación a Excel y PDF cuando la necesites',
    ],
    message: site.messages.reportes,
  },
  {
    index: '03',
    icon: CloudOff,
    title: 'Sistemas web a medida con modo sin internet',
    description:
      'Diseñamos el sistema alrededor de tu operación real: si el internet cae o se va la luz, el equipo sigue registrando y sincroniza al volver.',
    features: [
      'Operación offline con guardado local',
      'Sincronización automática al reconectar',
      'Acceso desde celular, tablet y computadora',
    ],
    message: site.messages.offline,
    featured: true,
  },
];

export function Solutions() {
  return (
    <section id="soluciones" aria-labelledby="soluciones-title" className={darkSection}>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-secondary/40 to-transparent"
      />
      <div className={`${sectionShell} py-16 sm:py-20 lg:py-24`}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            titleId="soluciones-title"
            label="Soluciones"
            title={
              <>
                Tres formas de ordenar
                <br className="hidden sm:block" /> tu operación.
              </>
            }
            description="No vendemos licencias genéricas. Configuramos el sistema con los datos de tu negocio y lo ajustamos a cómo trabajas hoy."
          />
          <div className={`${panel} flex shrink-0 items-center gap-2.5 px-4 py-3 text-[13px] text-white/60`}>
            <WifiOff className="h-4 w-4 shrink-0 text-brand-secondary-light" aria-hidden="true" />
            El modo sin internet está en las tres soluciones.
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-3">
          {solutions.map((solution) => (
            <article
              key={solution.index}
              className={cn(
                'group flex flex-col p-5 transition-all duration-200 hover:-translate-y-0.5 sm:p-6',
                solution.featured
                  ? 'surface-panel-strong border-brand-accent/25 shadow-mock hover:border-brand-accent/45'
                  : `${panel} hover:border-brand-secondary/35`,
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    'flex h-11 w-11 items-center justify-center rounded-xl border',
                    solution.featured
                      ? 'border-brand-accent/30 bg-brand-accent/[0.12] text-brand-accent-light'
                      : 'border-white/10 bg-brand-secondary/[0.1] text-brand-secondary-light',
                  )}
                >
                  <solution.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span
                  className={cn(
                    'font-display text-[13px] font-bold tracking-[0.08em]',
                    solution.featured ? 'text-brand-accent' : 'text-white/45',
                  )}
                >
                  {solution.index}
                </span>
              </div>

              <h3 className="mt-5 text-[18.5px] font-bold leading-[1.3] text-white">
                {solution.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-white/60 sm:text-[14px]">
                {solution.description}
              </p>

              <ul className="mt-5 flex-1 space-y-2.5">
                {solution.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-2.5 text-[14px] leading-snug text-white/70 sm:text-[13.5px]"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full',
                        solution.featured ? 'bg-brand-accent' : 'bg-brand-secondary',
                      )}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={whatsappLink(solution.message)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'mt-6 inline-flex min-h-[44px] items-center justify-between gap-3 rounded-[10px] border px-4 text-[14px] font-semibold transition-colors',
                  solution.featured
                    ? 'border-brand-accent/35 bg-brand-accent/[0.08] text-white hover:bg-brand-accent/[0.14]'
                    : 'border-white/12 bg-white/[0.03] text-white hover:border-brand-secondary/45 hover:bg-white/[0.07]',
                )}
              >
                <span className="flex items-center gap-2">
                  <WhatsAppGlyph className="h-4 w-4" />
                  Consultar esta solución
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <p className="mt-8 flex items-start gap-2.5 text-[13px] leading-snug text-white/65">
          <ChartColumnBig
            className="mt-px h-4 w-4 shrink-0 text-brand-secondary-light"
            aria-hidden="true"
          />
          Cada solución se entrega con tablero de indicadores, usuarios por rol y respaldo de datos.
        </p>
      </div>
    </section>
  );
}