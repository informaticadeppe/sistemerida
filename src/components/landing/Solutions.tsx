import { useCallback, useEffect, useState } from 'react';
import { Workflow, LayoutDashboard, FileCheck2, Database, ArrowRight, ChevronDown, Pause, Play } from 'lucide-react';
import { Container, SectionHeading } from './primitives';
import { useDiagnostic } from './DiagnosticDialog';
import { cn } from '@/lib/utils';

const AUTOPLAY_MS = 3000;

const SOLUTIONS = [
  {
    id: 'flujos',
    icon: Workflow,
    label: 'Procesos y flujos',
    title: 'Automatización de procesos y flujos administrativos',
    description:
      'Aprobaciones, solicitudes, notificaciones y tareas repetitivas que hoy dependen de un correo o de la memoria de alguien.',
    bullets: [
      { label: 'Flujos de aprobación', detail: 'con trazabilidad por etapa' },
      { label: 'Alertas automáticas', detail: 'por WhatsApp o correo' },
      { label: 'Reglas de negocio', detail: 'sin papeles ni firmas físicas' },
    ],
    image: '/assets/solutions-automation-workflow.jpg',
    imageAlt: 'Flujo de tareas conectadas que se ejecutan automáticamente',
    accent: 'from-brand-azure to-brand-deep',
    halo: 'bg-brand-azure/25',
  },
  {
    id: 'sistemas',
    icon: LayoutDashboard,
    label: 'Sistemas operativos',
    title: 'Sistemas web y control operativo a medida',
    description:
      'Inventario, caja, facturación y gestión en un solo lugar, accesible desde la computadora del mostrador o el teléfono.',
    bullets: [
      { label: 'Caja bimonetaria', detail: 'con tasa del día y arqueo' },
      { label: 'Inventario por sede', detail: 'con alertas de mínimo' },
      { label: 'Roles y permisos', detail: 'por usuario y área' },
    ],
    image: '/assets/solutions-operational-system.jpg',
    imageAlt: 'Paneles de inventario, caja y reportes integrados en una plataforma',
    accent: 'from-brand-mint to-brand-emerald',
    halo: 'bg-brand-emerald/25',
  },
  {
    id: 'documentos',
    icon: FileCheck2,
    label: 'Documentos y reportes',
    title: 'Documentos y reportes generados automáticamente',
    description:
      'Constancias, solvencias y reportes en PDF con validación QR, sin armarlos uno por uno ni perseguir firmas.',
    bullets: [
      { label: 'PDF con validación QR', detail: 'verificable en línea' },
      { label: 'Plantillas propias', detail: 'con la identidad de tu empresa' },
      { label: 'Historial auditable', detail: 'de cada emisión' },
    ],
    image: '/assets/solutions-documents-qr.jpg',
    imageAlt: 'Documentos PDF generados automáticamente con sello de validación QR',
    accent: 'from-brand-azure to-brand-mint',
    halo: 'bg-brand-azure/20',
  },
  {
    id: 'datos',
    icon: Database,
    label: 'Datos y dashboards',
    title: 'Integración de datos y dashboards en tiempo real',
    description:
      'Conectamos la información que ya tienes dispersa y la convertimos en indicadores claros para decidir el mismo día.',
    bullets: [
      { label: 'Fuentes consolidadas', detail: 'en un solo modelo de datos' },
      { label: 'Indicadores clave', detail: 'de ventas, caja y stock' },
      { label: 'Exportación a Excel', detail: 'cuando la necesites' },
    ],
    image: '/assets/solutions-data-dashboards.jpg',
    imageAlt: 'Flujos de datos convergentes hacia un panel de indicadores en tiempo real',
    accent: 'from-brand-deep to-brand-forest',
    halo: 'bg-brand-forest/25',
  },
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(query.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function Solutions() {
  const [activeId, setActiveId] = useState(SOLUTIONS[0].id);
  const [pausedByUser, setPausedByUser] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const { openDiagnostic } = useDiagnostic();

  const activeIndex = Math.max(
    SOLUTIONS.findIndex((s) => s.id === activeId),
    0,
  );
  const active = SOLUTIONS[activeIndex];
  const autoplay = !pausedByUser && !reducedMotion;

  useEffect(() => {
    if (!autoplay) return;

    const timer = window.setInterval(() => {
      setActiveId((current) => {
        const index = SOLUTIONS.findIndex((s) => s.id === current);
        return SOLUTIONS[(index + 1) % SOLUTIONS.length].id;
      });
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [autoplay]);

  const select = useCallback((id: string) => {
    setActiveId(id);
    setPausedByUser(true);
  }, []);

  return (
    <section
      id="soluciones"
      aria-labelledby="soluciones-title"
      className="relative overflow-hidden bg-section-tint py-20 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-28 top-1/3 h-[360px] w-[360px] rounded-full bg-brand-azure/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-[320px] w-[320px] rounded-full bg-brand-emerald/15 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="soluciones-title"
            eyebrow="Soluciones"
            title={
              <>
                Cuatro formas de quitarle
                <br className="hidden sm:block" /> trabajo manual a tu equipo.
              </>
            }
          />
          <p className="max-w-md text-[15.5px] leading-[1.7] text-brand-muted lg:pb-2">
            El recorrido avanza solo cada 3 segundos y vuelve a empezar. Toca una solución para detenerlo y verla con
            detalle.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-8">
          <div className="lg:sticky lg:top-28">
            <SolutionVisual active={active} activeIndex={activeIndex} autoplay={autoplay} />
            <button
              type="button"
              onClick={openDiagnostic}
              className="group mt-4 flex w-full items-center justify-between gap-3 rounded-2xl border border-brand-line bg-white/80 px-5 py-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-azure/35 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-azure focus-visible:ring-offset-2"
            >
              <span>
                <span className="block text-[13.5px] font-semibold text-brand-ink">
                  ¿No sabes cuál necesitas primero?
                </span>
                <span className="mt-0.5 block text-[12px] text-brand-muted">
                  Te ayudamos a priorizar en 15 minutos.
                </span>
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-azure to-brand-deep text-white transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-muted">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {autoplay ? (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-emerald opacity-70" />
                  ) : null}
                  <span
                    className={cn(
                      'relative inline-flex h-2 w-2 rounded-full',
                      autoplay ? 'bg-brand-emerald' : 'bg-brand-muted/50',
                    )}
                  />
                </span>
                {autoplay ? 'Recorrido automático' : pausedByUser ? 'Recorrido detenido' : 'Recorrido en pausa'}
              </p>

              <button
                type="button"
                onClick={() => setPausedByUser((prev) => !prev)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-brand-line bg-white/70 px-2.5 text-[11.5px] font-semibold text-brand-ink transition-colors hover:border-brand-azure/35 hover:text-brand-azure focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-azure focus-visible:ring-offset-2"
              >
                {pausedByUser ? (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    Reanudar recorrido
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    Pausar
                  </>
                )}
              </button>
            </div>

            <ul className="space-y-3" role="tablist" aria-label="Soluciones de SisteMérida" aria-orientation="vertical">
              {SOLUTIONS.map((solution, index) => {
                const Icon = solution.icon;
                const isActive = solution.id === active.id;

                return (
                  <li
                    key={solution.id}
                    className={cn(
                      'group relative overflow-hidden rounded-2xl border transition-all duration-300',
                      isActive
                        ? 'border-transparent bg-white shadow-[0_26px_60px_-34px_rgba(10,23,48,0.45)]'
                        : 'border-brand-line bg-white/45 hover:border-brand-azure/25 hover:bg-white/80',
                    )}
                  >
                    {isActive ? (
                      <span
                        className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${solution.accent}`}
                        aria-hidden="true"
                      />
                    ) : null}

                    <button
                      type="button"
                      role="tab"
                      id={`tab-${solution.id}`}
                      aria-selected={isActive}
                      aria-controls={`panel-${solution.id}`}
                      onClick={() => select(solution.id)}
                      className="flex w-full items-start gap-4 p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-azure"
                    >
                      <span
                        className={cn(
                          'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300',
                          isActive
                            ? `bg-gradient-to-br ${solution.accent} text-white shadow-[0_12px_26px_-14px_rgba(43,107,255,0.8)]`
                            : 'bg-white text-brand-navy ring-1 ring-brand-line group-hover:ring-brand-azure/30',
                        )}
                      >
                        <Icon className="h-[20px] w-[20px]" strokeWidth={isActive ? 2 : 1.8} aria-hidden="true" />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="tabular text-[10.5px] font-semibold tracking-[0.14em] text-brand-muted">
                            0{index + 1}
                          </span>
                          <span
                            className={cn(
                              'text-[10.5px] font-semibold uppercase tracking-[0.12em]',
                              isActive ? 'text-brand-azure' : 'text-brand-muted/70',
                            )}
                          >
                            {solution.label}
                          </span>
                        </span>
                        <span
                          className={cn(
                            'mt-1.5 block font-display text-[16px] font-semibold leading-[1.32] tracking-[-0.02em] sm:text-[17px]',
                            isActive ? 'text-brand-ink' : 'text-brand-ink/80',
                          )}
                        >
                          {solution.title}
                        </span>
                      </span>

                      <ChevronDown
                        className={cn(
                          'mt-1 h-4 w-4 shrink-0 transition-transform duration-300',
                          isActive ? 'rotate-180 text-brand-azure' : 'text-brand-muted/60 group-hover:text-brand-ink',
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <div id={`panel-${solution.id}`} role="tabpanel" aria-labelledby={`tab-${solution.id}`} hidden={!isActive}>
                      <div className="px-5 pb-5">
                        <div className="border-t border-brand-line pt-4 pl-[60px]">
                          <p className="text-[13.5px] leading-[1.68] text-brand-muted">{solution.description}</p>

                          <ul className="mt-4 space-y-2">
                            {solution.bullets.map((bullet) => (
                              <li key={bullet.label} className="flex items-start gap-2">
                                <span
                                  className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r ${solution.accent}`}
                                  aria-hidden="true"
                                />
                                <span className="text-[12.5px] leading-snug text-brand-ink/80">
                                  <span className="font-semibold text-brand-ink">{bullet.label}</span>{' '}
                                  <span className="text-brand-muted">{bullet.detail}</span>
                                </span>
                              </li>
                            ))}
                          </ul>

                          <button
                            type="button"
                            onClick={openDiagnostic}
                            className="group/link mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-lg text-[13px] font-semibold text-brand-azure transition-colors hover:text-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-azure focus-visible:ring-offset-2"
                          >
                            Quiero esta solución
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

function SolutionVisual({
  active,
  activeIndex,
  autoplay,
}: {
  active: (typeof SOLUTIONS)[number];
  activeIndex: number;
  autoplay: boolean;
}) {
  const Icon = active.icon;

  return (
    <div className="relative">
      <div
        className={`pointer-events-none absolute -inset-5 rounded-[34px] blur-2xl transition-colors duration-500 ${active.halo}`}
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-[24px] border border-white/15 bg-brand-midnight shadow-[0_36px_80px_-42px_rgba(10,23,48,0.7)]">
        <div className="relative aspect-[16/11] w-full">
          {SOLUTIONS.map((solution, index) => (
            <img
              key={solution.id}
              src={solution.image}
              alt={solution.imageAlt}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className={cn(
                'absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out',
                solution.id === active.id ? 'scale-100 opacity-100' : 'scale-105 opacity-0',
              )}
            />
          ))}

          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-midnight via-brand-midnight/40 to-transparent"
            aria-hidden="true"
          />

          <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-brand-midnight/50 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/85 backdrop-blur-md">
              <Icon className="h-3.5 w-3.5 text-brand-mint" strokeWidth={2} aria-hidden="true" />
              {active.label}
            </span>
            <span className="tabular rounded-full border border-white/15 bg-brand-midnight/50 px-2.5 py-1.5 text-[10.5px] font-semibold text-white/60 backdrop-blur-md">
              0{activeIndex + 1} / 0{SOLUTIONS.length}
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <div className="flex items-end justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-mint">
                  En funcionamiento
                </p>
                <p
                  key={active.id}
                  className="rise-in mt-1.5 font-display text-[16px] font-semibold leading-snug tracking-[-0.02em] text-white sm:text-[17px]"
                >
                  {active.title}
                </p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md">
                <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </span>
            </div>

            <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
              {SOLUTIONS.map((solution) => (
                <span
                  key={solution.id}
                  className={cn(
                    'relative h-1 overflow-hidden rounded-full transition-all duration-500',
                    solution.id === active.id ? 'w-10 bg-white/25' : 'w-4 bg-white/25',
                  )}
                >
                  {solution.id === active.id ? (
                    autoplay ? (
                      <span
                        key={`bar-${active.id}`}
                        className="timeline-fill absolute inset-0 block rounded-full bg-brand-mint"
                        style={{ ['--timeline-duration' as string]: `${AUTOPLAY_MS}ms` }}
                      />
                    ) : (
                      <span className="absolute inset-0 block rounded-full bg-brand-mint" />
                    )
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}