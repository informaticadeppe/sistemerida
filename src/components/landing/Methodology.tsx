import { useCallback, useEffect, useState } from 'react';
import { ClipboardList, Code2, GraduationCap, ArrowRight, Check, CheckCircle2, Pause, Play } from 'lucide-react';
import { Container, SectionHeading, ActionButton } from './primitives';
import { useDiagnostic } from './DiagnosticDialog';
import { cn } from '@/lib/utils';

const STEP_MS = 3000;

const STEPS = [
  {
    id: 'diagnostico',
    icon: ClipboardList,
    title: 'Diagnóstico de tus procesos actuales',
    short: 'Diagnóstico',
    description:
      'Revisamos cómo trabajas hoy: planillas, cierres, inventario y reportes. Identificamos dónde se pierde tiempo y qué conviene automatizar primero.',
    deliverable: 'Mapa de procesos + propuesta de alcance',
    duration: '1 a 2 sesiones',
    accent: 'from-brand-azure to-brand-deep',
    chip: 'bg-brand-azure/10 text-brand-deep',
    glow: 'bg-brand-azure/25',
    outcome: 'Sabes exactamente qué automatizar primero',
  },
  {
    id: 'desarrollo',
    icon: Code2,
    title: 'Desarrollo ágil a medida',
    short: 'Desarrollo',
    description:
      'Construimos por módulos y te mostramos avances cada semana. Nada de proyectos de seis meses sin ver resultados.',
    deliverable: 'Sistema funcionando por etapas',
    duration: '2 a 6 semanas',
    accent: 'from-brand-mint to-brand-emerald',
    chip: 'bg-brand-emerald/12 text-brand-forest',
    glow: 'bg-brand-emerald/25',
    outcome: 'Ves el sistema crecer semana a semana',
  },
  {
    id: 'implementacion',
    icon: GraduationCap,
    title: 'Implementación y capacitación',
    short: 'Implementación',
    description:
      'Migración de tus datos, puesta en marcha acompañada y entrenamiento a tu equipo en su propio idioma, sin manuales de 80 páginas.',
    deliverable: 'Equipo operando + soporte continuo',
    duration: '1 semana',
    accent: 'from-brand-deep to-brand-forest',
    chip: 'bg-brand-forest/10 text-brand-forest',
    glow: 'bg-brand-forest/25',
    outcome: 'Tu equipo opera el sistema sin depender de nosotros',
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

export function Methodology() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pausedByUser, setPausedByUser] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const { openDiagnostic } = useDiagnostic();

  const active = STEPS[activeIndex];
  const autoplay = !pausedByUser && !reducedMotion;

  useEffect(() => {
    if (!autoplay) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % STEPS.length);
    }, STEP_MS);

    return () => window.clearInterval(timer);
  }, [autoplay]);

  const select = useCallback((index: number) => {
    setActiveIndex(index);
    setPausedByUser(true);
  }, []);

  return (
    <section
      id="metodologia"
      aria-labelledby="metodologia-title"
      className="relative overflow-hidden bg-section-cool py-20 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-grid-soft opacity-40 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_40%,#000_25%,transparent_80%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-10 h-[320px] w-[320px] rounded-full bg-brand-emerald/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-28 bottom-10 h-[300px] w-[300px] rounded-full bg-brand-azure/12 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <SectionHeading
            id="metodologia-title"
            eyebrow="Cómo trabajamos"
            title={
              <>
                Tres pasos. Sin
                <br className="hidden sm:block" /> sorpresas ni letra pequeña.
              </>
            }
          />
          <div className="lg:pb-2">
            <p className="max-w-lg text-[15.5px] leading-[1.72] text-brand-muted">
              Así entregamos cada proyecto: nuestro método es parte de lo que vendemos. Mira qué pasa en cada etapa y
              qué recibes al final.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white/80 px-3 py-1.5">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {autoplay ? (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-emerald opacity-70" />
                  ) : null}
                  <span
                    className={cn('relative inline-flex h-2 w-2 rounded-full', autoplay ? 'bg-brand-emerald' : 'bg-brand-muted/50')}
                  />
                </span>
                <span className="text-[11.5px] font-semibold text-brand-ink">
                  {autoplay ? 'Recorrido automático' : pausedByUser ? 'Recorrido detenido' : 'Recorrido en pausa'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPausedByUser((prev) => !prev)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-brand-line bg-white/70 px-2.5 text-[11.5px] font-semibold text-brand-ink transition-colors hover:border-brand-azure/35 hover:text-brand-azure focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-azure focus-visible:ring-offset-2"
              >
                {pausedByUser ? (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    Reanudar
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    Pausar
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-8">
          <ol className="space-y-3" aria-label="Etapas del método de trabajo">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === activeIndex;

              return (
                <li key={step.id}>
                  <button
                    type="button"
                    onClick={() => select(index)}
                    aria-current={isActive ? 'step' : undefined}
                    className={cn(
                      'group relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-azure focus-visible:ring-offset-2',
                      isActive
                        ? 'border-transparent bg-white shadow-[0_26px_60px_-34px_rgba(10,23,48,0.45)]'
                        : 'border-brand-line bg-white/45 hover:border-brand-azure/25 hover:bg-white/80',
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={cn(
                          'relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-all duration-300',
                          isActive
                            ? `bg-gradient-to-br ${step.accent} text-white shadow-[0_12px_26px_-12px_rgba(10,23,48,0.6)]`
                            : 'bg-white text-brand-navy ring-1 ring-brand-line group-hover:ring-brand-azure/30',
                        )}
                      >
                        <Icon className="h-[20px] w-[20px]" strokeWidth={isActive ? 2 : 1.8} aria-hidden="true" />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="tabular text-[10.5px] font-semibold tracking-[0.14em] text-brand-muted">
                            PASO 0{index + 1}
                          </span>
                          <span className={cn('rounded-full px-2 py-0.5 text-[10.5px] font-semibold', step.chip)}>
                            {step.duration}
                          </span>
                        </span>
                        <span
                          className={cn(
                            'mt-1.5 block font-display text-[16px] font-semibold leading-[1.32] tracking-[-0.02em] sm:text-[17px]',
                            isActive ? 'text-brand-ink' : 'text-brand-ink/80',
                          )}
                        >
                          {step.short}
                        </span>
                        {isActive ? (
                          <span className="mt-2 block text-[12.5px] leading-[1.6] text-brand-muted">
                            {step.description}
                          </span>
                        ) : null}
                      </span>
                    </div>

                    <span className="mt-3 flex items-center gap-2 border-t border-brand-line pt-3">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-muted">
                        Entregable
                      </span>
                      <span className="text-[11.5px] font-medium text-brand-ink/80">{step.deliverable}</span>
                    </span>

                    {isActive ? (
                      <span
                        className={cn(
                          'absolute inset-x-0 bottom-0 h-[3px] overflow-hidden rounded-b-2xl bg-brand-line',
                        )}
                        aria-hidden="true"
                      >
                        <span
                          key={`step-${step.id}-${autoplay ? 'run' : 'hold'}`}
                          className={cn(
                            'block h-full bg-gradient-to-r',
                            step.accent,
                            autoplay ? 'timeline-fill' : 'w-full',
                          )}
                          style={autoplay ? { ['--timeline-duration' as string]: `${STEP_MS}ms` } : undefined}
                        />
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="relative">
            <div
              className={`pointer-events-none absolute -inset-4 rounded-[32px] blur-2xl transition-colors duration-500 ${active.glow}`}
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-[24px] border border-white/15 bg-brand-midnight p-5 shadow-[0_36px_80px_-42px_rgba(10,23,48,0.7)] sm:p-6">
              <div className="pointer-events-none absolute inset-0 bg-blueprint-light opacity-20" aria-hidden="true" />

              <div className="relative flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${active.accent} text-white`}
                  >
                    <active.icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
                      Etapa {activeIndex + 1} de {STEPS.length}
                    </p>
                    <p className="mt-0.5 font-display text-[14.5px] font-semibold text-white">{active.short}</p>
                  </div>
                </div>
                <span className="tabular rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-1 text-[10.5px] font-semibold text-white/60">
                  0{activeIndex + 1} / 0{STEPS.length}
                </span>
              </div>

              <div key={active.id} className="rise-in relative mt-5">
                <StepVisual stepId={active.id} />
              </div>

              <div className="relative mt-5 flex items-start gap-2.5 rounded-xl border border-brand-mint/20 bg-brand-mint/[0.08] px-3.5 py-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-mint" strokeWidth={2} aria-hidden="true" />
                <p className="text-[12.5px] leading-snug text-white/80">
                  <span className="font-semibold text-white">Resultado: </span>
                  {active.outcome}
                </p>
              </div>
            </div>

            <ActionButton variant="azure" size="lg" className="mt-4 w-full" onClick={openDiagnostic}>
              Empezar por el paso 1
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </ActionButton>
          </div>
        </div>
      </Container>
    </section>
  );
}

function StepVisual({ stepId }: { stepId: string }) {
  if (stepId === 'diagnostico') return <DiagnosticPanel />;
  if (stepId === 'desarrollo') return <SprintPanel />;
  return <RolloutPanel />;
}

function PanelShell({ title, meta, children }: { title: string; meta: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11.5px] font-semibold text-white">{title}</p>
        <p className="text-[10.5px] font-medium text-white/40">{meta}</p>
      </div>
      {children}
    </div>
  );
}

function DiagnosticPanel() {
  const processes = [
    { name: 'Cierre de caja', hours: 12, width: 'w-[92%]', tone: 'from-red-400 to-red-500', note: 'Manual' },
    { name: 'Inventario', hours: 6, width: 'w-[52%]', tone: 'from-amber-300 to-amber-400', note: '3 archivos' },
    { name: 'Facturación', hours: 4, width: 'w-[34%]', tone: 'from-brand-azure to-brand-mint', note: 'Parcial' },
    { name: 'Reportes', hours: 3, width: 'w-[26%]', tone: 'from-brand-mint to-brand-emerald', note: 'Automatizable' },
  ];

  return (
    <PanelShell title="Mapa de procesos" meta="Semana 0 · Diagnóstico">
      <div className="mt-4 space-y-3">
        {processes.map((process, index) => (
          <div key={process.name}>
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11.5px] font-medium text-white/75">{process.name}</p>
              <p className="tabular text-[10.5px] text-white/40">
                {process.hours} h/sem · {process.note}
              </p>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${process.tone} transition-all duration-700`}
                style={{ width: `${[92, 52, 34, 26][index]}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-brand-azure/30 bg-brand-azure/[0.14] px-3 py-2.5">
        <p className="text-[11px] leading-snug text-white/75">
          <span className="font-semibold text-white">Oportunidad detectada:</span> 21 h/semana automatizables
        </p>
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-azure text-white">
          <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
        </span>
      </div>
    </PanelShell>
  );
}

function SprintPanel() {
  const columns = [
    { title: 'En desarrollo', items: ['Caja bimonetaria', 'Roles y permisos'], tone: 'border-white/15' },
    { title: 'En revisión', items: ['Inventario por sede'], tone: 'border-brand-azure/40' },
    { title: 'Listo', items: ['Login y accesos', 'Panel de ventas'], tone: 'border-brand-mint/40' },
  ];

  return (
    <PanelShell title="Tablero del proyecto" meta="Semana 3 de 5 · Entrega parcial">
      <div className="mt-4 grid grid-cols-3 gap-2">
        {columns.map((column) => (
          <div key={column.title} className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.08em] text-white/40">{column.title}</p>
            <div className="mt-2 space-y-1.5">
              {column.items.map((item) => (
                <p
                  key={item}
                  className={`rounded-md border bg-white/[0.06] px-2 py-1.5 text-[10px] font-medium leading-tight text-white/80 ${column.tone}`}
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-3">
        <div className="flex items-center justify-between">
          <p className="text-[10.5px] font-medium text-white/60">Avance del módulo principal</p>
          <p className="tabular text-[10.5px] font-semibold text-brand-mint">68%</p>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-brand-mint to-brand-emerald" />
        </div>
        <p className="mt-2 text-[10px] text-white/40">Entrega revisable cada viernes. Sin cajas negras.</p>
      </div>
    </PanelShell>
  );
}

function RolloutPanel() {
  const checklist = [
    'Datos migrados y verificados',
    'Equipo capacitado por área',
    'Manuales cortos y en video',
  ];

  return (
    <PanelShell title="Puesta en marcha" meta="Semana 6 · Implementación">
      <div className="mt-4 space-y-2">
        {checklist.map((item) => (
          <div key={item} className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-mint/20 text-brand-mint">
              <Check className="h-3 w-3" strokeWidth={3.2} aria-hidden="true" />
            </span>
            <p className="text-[11.5px] font-medium text-white/80">{item}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/40">Primeros usuarios</p>
          <div className="mt-1.5 flex -space-x-2">
            {['MR', 'JL', 'AP', 'CG'].map((initials, index) => (
              <span
                key={initials}
                className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-brand-midnight text-[9.5px] font-bold text-white ${
                  ['bg-brand-azure', 'bg-brand-forest', 'bg-brand-emerald', 'bg-brand-navy'][index]
                }`}
                aria-hidden="true"
              >
                {initials}
              </span>
            ))}
            <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-brand-midnight bg-white/15 text-[9.5px] font-bold text-white">
              +6
            </span>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-mint/30 bg-brand-mint/10 px-2.5 py-1 text-[10px] font-semibold text-brand-mint">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-mint" aria-hidden="true" />
          Soporte activo
        </span>
      </div>
    </PanelShell>
  );
}