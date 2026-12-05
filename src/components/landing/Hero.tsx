import { ArrowRight, Check, DatabaseZap, QrCode, WifiOff } from 'lucide-react';
import { site } from '@/lib/site';
import { sectionShell, WhatsAppCta } from './parts';

const cashRows = [
  { label: 'Efectivo bolívares', value: 'Bs. 5.240,00' },
  { label: 'Efectivo divisas', value: '$ 84,00' },
  { label: 'Pago móvil', value: 'Bs. 3.180,00' },
  { label: 'Punto de venta', value: 'Bs. 4.060,00' },
];

const trustPoints = ['Sistemas a la medida', 'Modo sin internet real', 'Soporte local en Mérida'];

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate scroll-mt-[72px] overflow-hidden bg-brand-primary-deep"
    >
      <img
        src="/assets/hero-andes-dusk.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.28]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-primary-deep via-brand-primary-deep/95 to-brand-primary-deep/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-primary-deep via-transparent to-brand-primary-deep/70" />
      <div aria-hidden="true" className="brand-aurora absolute inset-0" />
      <div aria-hidden="true" className="brand-grid-lines absolute inset-0" />

      <div className={`${sectionShell} pb-16 pt-12 sm:pb-20 lg:pb-24 lg:pt-16`}>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-14">
          <div className="animate-rise-in">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-brand-accent/25 bg-brand-accent/[0.08] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent-light">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-brand-accent"
              />
              Mérida, Venezuela
            </span>

            <h1
              id="hero-title"
              className="mt-6 text-[38px] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-[48px] lg:text-[58px]"
            >
              Ponle orden a tu negocio.
              <span className="mt-1 block text-brand-secondary-light">
                Automatiza tu día a día.
              </span>
            </h1>

            <p className="mt-6 max-w-[35rem] text-[16px] leading-[1.65] text-white/65 sm:text-[16.5px]">
              Deja atrás el cuaderno y las hojas de Excel sueltas. Diseñamos{' '}
              <strong className="font-semibold text-white">
                sistemas web para caja, inventario y reportes
              </strong>{' '}
              que siguen trabajando aunque se caiga el internet o falle la luz.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppCta message={site.messages.hero} className="w-full sm:w-auto">
                Hablemos por WhatsApp
              </WhatsAppCta>
              <a
                href="#soluciones"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border border-white/20 px-5 text-[15px] font-semibold leading-none text-white transition-colors hover:border-brand-secondary/60 hover:bg-white/[0.07]"
              >
                Ver soluciones
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-center gap-2 text-[13px] text-white/60">
                  <Check className="h-4 w-4 shrink-0 text-brand-secondary-light" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative animate-rise-in pb-6 [animation-delay:120ms]">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[32px] bg-brand-secondary/[0.12] blur-3xl"
            />
            <div
              aria-hidden="true"
              className="surface-panel-strong relative p-4 shadow-mock sm:p-5"
            >
              <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3.5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">
                    Cierre de caja
                  </p>
                  <p className="mt-1 font-display text-[17px] font-bold text-white">Hoy · 28 nov</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-accent/35 bg-brand-accent/10 px-2.5 py-1 text-[10.5px] font-semibold text-brand-accent-light">
                  <WifiOff className="h-3 w-3" aria-hidden="true" />
                  Sin conexión
                </span>
              </div>

              <dl className="mt-3.5 space-y-2.5">
                {cashRows.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-3">
                    <dt className="text-[13px] text-white/65">{row.label}</dt>
                    <dd className="font-display text-[13.5px] font-semibold tabular-nums text-white">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 rounded-xl border border-brand-secondary/20 bg-brand-secondary/[0.08] px-3.5 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/45">
                    Total del día
                  </span>
                  <span className="font-display text-[13px] font-semibold text-brand-secondary-light">
                    $ 96,40
                  </span>
                </div>
                <p className="mt-1 font-display text-[23px] font-extrabold tracking-[-0.02em] text-white">
                  Bs. 12.480,00
                </p>
              </div>

              <p className="mt-3 flex items-start gap-2 text-[11.5px] leading-snug text-white/55">
                <DatabaseZap className="mt-px h-3.5 w-3.5 shrink-0 text-brand-accent" aria-hidden="true" />
                Guardado en el equipo. 3 movimientos esperan sincronizar.
              </p>
            </div>

            <div
              aria-hidden="true"
              className="surface-panel absolute -bottom-1 left-4 hidden rounded-xl px-3.5 py-2.5 shadow-mock sm:block"
            >
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/55">
                Constancia
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-[12.5px] font-semibold text-white">
                <QrCode className="h-3.5 w-3.5 text-brand-secondary-light" aria-hidden="true" />
                Generada con QR
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}