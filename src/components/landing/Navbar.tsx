import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { site } from '@/lib/site';
import { BrandLock, WhatsAppCta } from './parts';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b border-white/[0.07] bg-brand-primary-deep/90 backdrop-blur-lg transition-colors duration-300',
        scrolled && 'border-white/12 bg-brand-primary-deep/97 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.95)]',
      )}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <a
          href="#inicio"
          aria-label="SisteMérida, ir al inicio"
          className="shrink-0 rounded-md"
          onClick={() => setOpen(false)}
        >
          <BrandLock />
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-8 lg:flex">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-2 text-[14px] font-medium text-white/75 transition-colors hover:text-white"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px scale-x-0 bg-brand-accent transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppCta
            message={site.messages.default}
            className="hidden px-4 text-[14px] sm:inline-flex"
          >
            Escríbenos
          </WhatsAppCta>
          <button
            type="button"
            aria-label={open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/20 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden">
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 top-[72px] z-30 cursor-default bg-brand-primary-deep/70 backdrop-blur-sm"
          />
          <div
            id="menu-movil"
            className="fixed inset-x-0 top-[72px] z-40 border-b border-white/10 bg-brand-primary-deep px-5 pb-7 pt-3 shadow-mock sm:px-8"
          >
            <nav aria-label="Navegación móvil" className="flex flex-col divide-y divide-white/10">
              {site.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 text-[16.5px] font-medium text-white"
                >
                  {item.label}
                  <ArrowUpRight className="h-4 w-4 text-white/45" />
                </a>
              ))}
            </nav>
            <WhatsAppCta message={site.messages.default} className="mt-6 w-full">
              Hablemos por WhatsApp
            </WhatsAppCta>
            <p className="mt-4 text-[13px] text-white/65">
              {site.whatsapp.display} · {site.location.display}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}