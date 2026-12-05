import { ArrowUpRight, Crosshair, Quote, Smartphone, Store, Warehouse } from 'lucide-react';
import { site, whatsappLink } from '@/lib/site';
import { darkSection, panel, sectionShell, SectionHeading, WhatsAppGlyph } from './parts';

const cases = [
  {
    id: 'abastos',
    image: '/assets/usecase-abastos.png',
    alt: 'Mostrador de un abasto con una tableta mostrando el punto de venta',
    label: 'Abasto y carnicería',
    title: 'Cierre de caja que antes tomaba una hora',
    quote:
      'Antes sumábamos el cuaderno y las facturas a mano. Ahora el cierre del día sale solo y las divisas cuadran.',
    outcome: 'Cierre diario en 5 minutos',
    detail: 'Caja bimonetaria · Inventario · Pago móvil',
  },
  {
    id: 'ferreteria',
    image: '/assets/usecase-ferreteria.png',
    alt: 'Trabajador revisando inventario con una tableta entre estantes de ferretería',
    label: 'Ferretería y distribuidora',
    title: 'Inventario sin buscar en tres cuadernos',
    quote:
      'Lo que se vendía sin registrar aparecía como faltante. Hoy cada salida queda en el sistema y el stock mínimo avisa solo.',
    outcome: 'Sin faltantes sin explicar',
    detail: 'Kardex · Compras · Alertas de stock',
  },
];

export function UseCases() {
  return (
    <section id="casos" aria-labelledby="casos-title" className={darkSection}>
      <div className={`${sectionShell} py-16 sm:py-20 lg:py-24`}>
        <SectionHeading
          titleId="casos-title"
          label="Casos de uso"
          title="Así se ve el sistema en la operación real."
          description="Ejemplos del tipo de negocio que atendemos en Mérida. Los datos que mostramos son ilustrativos, pero los problemas son los mismos que escuchamos cada semana."
        />

        <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-2">
          {cases.map((item) => (
            <article
              key={item.id}
              className={`group flex flex-col overflow-hidden ${panel} transition-colors duration-200 hover:border-brand-secondary/35`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary-deep via-brand-primary-deep/45 to-transparent" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-brand-primary-deep/80 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-brand-accent-light backdrop-blur-sm">
                  <Store className="h-3 w-3" aria-hidden="true" />
                  {item.label}
                </span>
                <p className="absolute inset-x-4 bottom-4 font-display text-[17px] font-bold leading-tight text-white sm:text-[18px]">
                  {item.title}
                </p>
              </div>

              <div className="flex flex-1 flex-col bg-brand-primary-deep/40 p-5 sm:p-6">
                <p className="flex gap-2.5 text-[14.5px] italic leading-relaxed text-white/60">
                  <Quote className="mt-0.5 h-4 w-4 shrink-0 text-brand-secondary" aria-hidden="true" />
                  {item.quote}
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-secondary/30 bg-brand-secondary/[0.1] px-2.5 py-1 text-[11.5px] font-semibold text-brand-secondary-light">
                    <Crosshair className="h-3 w-3" aria-hidden="true" />
                    {item.outcome}
                  </span>
                  <span className="text-[11.5px] text-white/65">{item.detail}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={`mt-5 grid gap-5 ${panel} p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-8`}>
          <div className="flex gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-brand-secondary/[0.1] text-brand-secondary-light">
              <Warehouse className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-[16.5px] font-bold text-white">
                ¿Tu operación es distinta a estos casos?
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/60">
                Trabajamos con farmacias, talleres, colegios, clínicas y servicios. Si hay un proceso
                repetido, se puede automatizar.
              </p>
            </div>
          </div>
          <a
            href={whatsappLink(site.messages.diagnostico)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] border border-white/12 bg-white/[0.04] px-4 text-[14px] font-semibold text-white transition-colors hover:border-brand-accent/45 hover:bg-white/[0.08]"
          >
            <WhatsAppGlyph className="h-4 w-4" />
            Contar mi caso
            <ArrowUpRight className="h-4 w-4 text-brand-secondary-light" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-6 flex items-center gap-2 text-[13px] text-white/65">
          <Smartphone className="h-4 w-4 shrink-0 text-brand-secondary-light" aria-hidden="true" />
          Todo funciona en el celular del mostrador y en la computadora de la oficina.
        </p>
      </div>
    </section>
  );
}