import { Check, Clock, TriangleAlert, WifiOff } from 'lucide-react';
import { darkSection, panel, panelStrong, sectionShell, SectionHeading, WhatsAppCta } from './parts';
import { site } from '@/lib/site';

const manualPain = [
  'Cierres de caja hechos de memoria al final del día.',
  'Inventario en un cuaderno y precios en tres hojas de Excel.',
  'Bolívares y dólares anotados en columnas distintas que no cuadran.',
  'Reportes, constancias y recibos que se hacen a mano, uno por uno.',
  'Si se va la luz o el internet, el negocio se detiene.',
];

const automatedGain = [
  { text: 'Cierre de caja automático con totales por método de pago.', offline: false },
  { text: 'Inventario y precios en un solo lugar, actualizados al instante.', offline: false },
  { text: 'Caja bimonetaria: bolívares y divisas cuadran en la misma pantalla.', offline: false },
  { text: 'Reportes y constancias con QR generados en segundos.', offline: false },
  { text: 'Sigue registrando ventas sin internet y sincroniza cuando vuelve.', offline: true },
];

export function ProblemSolution() {
  return (
    <section id="problema" aria-labelledby="problema-title" className={darkSection}>
      <div aria-hidden="true" className="brand-aurora absolute inset-0 opacity-70" />
      <div className={`${sectionShell} py-16 sm:py-20 lg:py-24`}>
        <SectionHeading
          titleId="problema-title"
          label="El cambio real"
          title={
            <>
              El trabajo manual no se acaba.{' '}
              <span className="text-brand-secondary-light">Solo cambia de forma.</span>
            </>
          }
          description="La mayoría de los comercios en Mérida no pierde dinero por falta de ventas, sino por procesos repetidos a mano. Esto es lo que cambia cuando el sistema trabaja por ti."
        />

        <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-6">
          <div className={`${panel} p-5 sm:p-7`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-[17px] font-bold text-white">Hoy, con cuaderno y Excel</h3>
              <span className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-white/55">
                Trabajo manual
              </span>
            </div>
            <ul className="mt-5 space-y-3.5">
              {manualPain.map((item) => (
                <li key={item} className="flex gap-3 text-[14.5px] leading-snug text-white/60">
                  <TriangleAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent/80"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-3 text-[13px] text-white/55">
              <Clock className="h-4 w-4 shrink-0 text-white/45" aria-hidden="true" />
              Horas perdidas cada semana que nadie factura.
            </div>
          </div>

          <div className={`relative overflow-hidden ${panelStrong} p-5 sm:p-7`}>
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-secondary/20 blur-3xl"
            />
            <div className="relative flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-[17px] font-bold text-white">Con SisteMérida</h3>
              <span className="rounded-full border border-brand-secondary/35 bg-brand-secondary/[0.12] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-brand-secondary-light">
                Control automático
              </span>
            </div>
            <ul className="relative mt-5 space-y-3.5">
              {automatedGain.map((item) => (
                <li
                  key={item.text}
                  className={
                    item.offline
                      ? '-mx-2 flex gap-3 rounded-xl bg-brand-accent/[0.09] px-2 py-2.5 text-[14.5px] font-medium leading-snug text-white ring-1 ring-inset ring-brand-accent/30'
                      : 'flex gap-3 text-[14.5px] leading-snug text-white/75'
                  }
                >
                  {item.offline ? (
                    <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
                  ) : (
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-secondary-light"
                      aria-hidden="true"
                    />
                  )}
                  {item.text}
                </li>
              ))}
            </ul>
            <div className="relative mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[13px] text-white/55">
                En tiempo real, desde el teléfono o la computadora.
              </p>
              <WhatsAppCta
                message={site.messages.diagnostico}
                className="w-full shrink-0 px-4 text-[14px] sm:w-auto"
              >
                Revisar mi caso
              </WhatsAppCta>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}