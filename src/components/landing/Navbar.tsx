import { useEffect, useState } from 'react';
import { Menu, X, CalendarCheck } from 'lucide-react';
import { NAV_LINKS } from '@/lib/site';
import { ActionButton } from './primitives';
import { useDiagnostic } from './DiagnosticDialog';
import { cn } from '@/lib/utils';

export function BrandMark({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <a
      href="#inicio"
      className="group flex min-h-[44px] items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-azure focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
      aria-label="SisteMérida — ir al inicio"
    >
      <span
        className={cn(
          'relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl font-display text-[15px] font-semibold tracking-tight',
          tone === 'dark'
            ? 'bg-brand-ink text-white'
            : 'bg-gradient-to-br from-brand-azure to-brand-emerald text-white shadow-[0_8px_20px_-10px_rgba(43,107,255,0.9)]',
        )}
      >
        SM
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-brand-mint" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[19px] font-semibold tracking-[-0.03em]',
            tone === 'dark' ? 'text-brand-ink' : 'text-white',
          )}
        >
          SisteMérida
        </span>
        <span
          className={cn(
            'mt-1 text-[10px] font-semibold uppercase tracking-[0.16em]',
            tone === 'dark' ? 'text-brand-muted' : 'text-white/55',
          )}
        >
          Automatización y sistemas
        </span>
      </span>
    </a>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openDiagnostic } = useDiagnostic();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const onDark = !scrolled && !menuOpen;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 border-b transition-all duration-300',
        onDark
          ? 'border-transparent bg-transparent'
          : 'border-brand-line bg-white/92 shadow-[0_1px_0_rgba(10,23,48,0.05)] backdrop-blur-xl',
      )}
    >
      <div className="mx-auto flex h-[68px] w-full max-w-[1180px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[76px]">
        <BrandMark tone={onDark ? 'light' : 'dark'} />

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'group relative rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-azure focus-visible:ring-offset-2 focus-visible:ring-offset-transparent',
                onDark ? 'text-white/70 hover:text-white' : 'text-brand-ink/75 hover:text-brand-ink',
              )}
            >
              <span className="relative">
                {link.label}
                <span
                  className={cn(
                    'absolute -bottom-1 left-0 h-[2px] w-0 transition-all duration-200 group-hover:w-full',
                    onDark ? 'bg-brand-mint' : 'bg-brand-azure',
                  )}
                />
              </span>
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ActionButton variant={onDark ? 'azure' : 'primary'} onClick={openDiagnostic}>
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Solicitar Diagnóstico
          </ActionButton>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          className={cn(
            'flex h-11 w-11 items-center justify-center rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-azure focus-visible:ring-offset-2 lg:hidden',
            onDark
              ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
              : 'border-brand-line bg-white text-brand-ink hover:bg-brand-fog',
          )}
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen ? (
        <div id="mobile-menu" className="border-t border-brand-line bg-white lg:hidden">
          <nav aria-label="Navegación móvil" className="mx-auto flex max-w-[1180px] flex-col gap-1 px-5 py-5 sm:px-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[46px] items-center justify-between rounded-xl px-3 text-[15px] font-medium text-brand-ink transition-colors hover:bg-brand-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-azure"
              >
                {link.label}
                <span aria-hidden="true" className="text-brand-muted">
                  →
                </span>
              </a>
            ))}
            <ActionButton
              variant="azure"
              size="lg"
              className="mt-3 w-full"
              onClick={() => {
                setMenuOpen(false);
                openDiagnostic();
              }}
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Solicitar Diagnóstico
            </ActionButton>
          </nav>
        </div>
      ) : null}
    </header>
  );
}