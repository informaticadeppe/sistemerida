import { ArrowRight, ArrowUpRight, Check, Sparkles, ShieldCheck, Timer, Zap } from 'lucide-react';
import { ActionLink, Container, WhatsAppGlyph } from './primitives';
import { WHATSAPP_DEFAULT_MESSAGE, whatsappLink } from '@/lib/site';

const TRUST_POINTS = ['Diagnóstico sin costo', 'Sin contratos forzosos', 'Soporte en español'];

const HERO_HIGHLIGHTS = [
  { icon: Timer, label: 'Tiempo recuperado' },
  { icon: ShieldCheck, label: 'Datos centralizados' },
  { icon: Sparkles, label: 'Reportes automáticos' },
];

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden bg-hero-mesh">
      <div className="pointer-events-none absolute inset-0 bg-blueprint-light opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative pb-20 pt-[104px] sm:pb-24 lg:pb-28 lg:pt-[146px]">
        <div className="grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14">
          <div className="rise-in max-w-xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] py-1.5 pl-2 pr-4 backdrop-blur-sm">
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-brand-mint to-brand-emerald px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#04231C]">
                <Zap className="h-2.5 w-2.5" strokeWidth={2.6} aria-hidden="true" />
                Automatización
              </span>
              <span className="text-[12.5px] font-medium text-white/70">Software a medida en Mérida, Venezuela</span>
            </div>

            <h1
              id="hero-title"
              className="mt-7 font-display text-[38px] font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-[46px] lg:text-[58px]"
            >
              Automatiza tus Procesos.
              <br />
              <span className="text-gradient-vivid">Recupera tu tiempo.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[16.5px] leading-[1.72] text-white/65 sm:text-[17.5px]">
              Creamos sistemas web a medida para que dejes atrás los cuadernos y las hojas de Excel: controla caja,
              inventarios, facturación y reportes en tiempo real.{' '}
              <span className="font-medium text-white/95">
                Diseñados para nuestra realidad: siguen trabajando aunque se caiga el internet o falle la luz.
              </span>
            </p>


            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ActionLink
                href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
                className="w-full sm:w-auto"
              >
                <WhatsAppGlyph />
                Hablar por WhatsApp
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ActionLink>
              <ActionLink href="#soluciones" variant="outline-light" size="lg" className="w-full sm:w-auto">
                Ver Soluciones
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </ActionLink>
            </div>

            <ul className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5">
              {TRUST_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-1.5 text-[13px] font-medium text-white/55">
                  <Check className="h-3.5 w-3.5 text-brand-mint" strokeWidth={3} aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative rise-in">
            <HeroVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -inset-6 rounded-[34px] bg-gradient-to-br from-brand-azure/30 via-transparent to-brand-emerald/25 blur-2xl"
        aria-hidden="true"
      />

      <figure className="relative overflow-hidden rounded-[24px] border border-white/15 bg-brand-midnight shadow-[0_44px_90px_-46px_rgba(0,0,0,0.85)]">
        <img
          src="/assets/hero-automation-engine.jpg"
          alt="Representación del flujo de automatización: documentos y tareas dispersas que se ordenan en un solo sistema"
          width={1280}
          height={720}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover"
        />

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-midnight via-brand-midnight/25 to-transparent"
          aria-hidden="true"
        />

        <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <div className="rounded-xl border border-white/15 bg-brand-midnight/60 px-3.5 py-3 backdrop-blur-md">
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-mint">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-mint" aria-hidden="true" />
              Antes y después
            </p>
            <p className="mt-1.5 text-[12.5px] leading-snug text-white/80">
              De planillas dispersas y horas perdidas a un sistema único que trabaja solo.
            </p>
          </div>
        </figcaption>
      </figure>

      <ul className="mt-3 grid grid-cols-3 gap-2">
        {HERO_HIGHLIGHTS.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="flex flex-col items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.06] px-2 py-3 text-center backdrop-blur-sm"
          >
            <Icon className="h-4 w-4 text-brand-mint" strokeWidth={1.9} aria-hidden="true" />
            <span className="text-[10.5px] font-semibold leading-tight text-white/70">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}