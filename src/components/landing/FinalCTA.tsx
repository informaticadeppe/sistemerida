import { Clock, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { site } from '@/lib/site';
import { panelStrong, sectionShell, WhatsAppCta } from './parts';

const reassurance = [
  { icon: MapPin, text: 'Atención directa en Mérida' },
  { icon: Clock, text: 'Respuesta el mismo día hábil' },
  { icon: ShieldCheck, text: 'Sin contratos de licencia forzosos' },
];

export function FinalCTA() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="scroll-mt-[72px]">
      <div className="relative isolate overflow-hidden border-t border-white/10 bg-brand-primary-deep">
        <img
          src="/assets/hero-andes-dusk.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary-deep via-brand-primary-deep/95 to-brand-primary-deep/70" />
        <div aria-hidden="true" className="brand-aurora absolute inset-0" />
        <div aria-hidden="true" className="brand-grid-lines absolute inset-0" />

        <div className={`${sectionShell} py-16 sm:py-20`}>
          <div className="grid gap-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-accent/30 bg-brand-accent/[0.08] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brand-accent-light">
                <MessageCircle className="h-3 w-3" aria-hidden="true" />
                Hablemos hoy
              </span>
              <h2
                id="contacto-title"
                className="mt-5 text-[29px] font-extrabold leading-[1.1] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[42px]"
              >
                Deja el cuaderno donde está.
                <span className="mt-1 block text-brand-accent-light">
                  Tu negocio puede trabajar solo.
                </span>
              </h2>
              <p className="mt-4 max-w-[34rem] text-[15.5px] leading-relaxed text-white/70">
                Escríbenos por WhatsApp y te decimos, sin compromiso, qué procesos conviene automatizar
                primero y cuánto tomaría. Si no somos la solución, te lo decimos claro.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <WhatsAppCta message={site.messages.final} className="w-full sm:w-auto">
                  Escribir por WhatsApp
                </WhatsAppCta>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-white/20 px-5 text-[15px] font-semibold text-white transition-colors hover:border-brand-secondary/60 hover:bg-white/[0.07]"
                >
                  Enviar un correo
                </a>
              </div>
            </div>

            <div className={`${panelStrong} p-5 sm:p-6`}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                Contacto directo
              </p>
              <dl className="mt-4 space-y-4">
                <div>
                  <dt className="text-[11.5px] uppercase tracking-[0.1em] text-white/55">WhatsApp</dt>
                  <dd className="mt-0.5 font-display text-[17px] font-semibold text-white">
                    {site.whatsapp.display}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11.5px] uppercase tracking-[0.1em] text-white/55">Correo</dt>
                  <dd className="mt-0.5 break-all text-[15px] font-medium text-white">{site.email}</dd>
                </div>
                <div>
                  <dt className="text-[11.5px] uppercase tracking-[0.1em] text-white/55">
                    Ubicación
                  </dt>
                  <dd className="mt-0.5 text-[15px] font-medium text-white">{site.location.display}</dd>
                </div>
              </dl>
              <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                {reassurance.map((item) => (
                  <li key={item.text} className="flex items-center gap-2.5 text-[13px] text-white/70">
                    <item.icon
                      className="h-3.5 w-3.5 shrink-0 text-brand-secondary-light"
                      aria-hidden="true"
                    />
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}