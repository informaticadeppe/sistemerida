import { Mail, MapPin, Phone, ArrowUp } from 'lucide-react';
import { Container, WhatsAppGlyph } from './primitives';
import { BrandMark } from './Navbar';
import { CONTACT, NAV_LINKS, WHATSAPP_DEFAULT_MESSAGE, whatsappLink } from '@/lib/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-brand-ink text-white">
      {/* Barra superior degradada */}
      <div
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-brand-azure via-brand-mint to-brand-emerald"
        aria-hidden="true"
      />

      {/* Destellos ambientales de color */}
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-azure/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-brand-emerald/10 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-12">
          <div>
            {/* Ajuste automático por si BrandMark tiene texto oscuro */}
            <div className="[&_span]:text-white">
              <BrandMark />
            </div>
            <p className="mt-5 max-w-xs text-[13.5px] leading-[1.7] text-white/70">
              Automatización de procesos administrativos y operativos para empresas, comercios y organizaciones.
            </p>
            <a
              href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2.5 rounded-xl bg-brand-emerald px-4 text-[13px] font-semibold text-brand-ink shadow-lg shadow-brand-emerald/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink"
            >
              <WhatsAppGlyph className="h-4 w-4 text-brand-ink" />
              Hablar por WhatsApp
            </a>
          </div>

          <nav aria-label="Enlaces de la página">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-mint">
              Explorar
            </h2>
            <ul className="mt-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[38px] items-center rounded-md text-[13.5px] font-medium text-white/75 transition-colors hover:text-brand-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#diagnostico"
                  className="inline-flex min-h-[38px] items-center rounded-md text-[13.5px] font-medium text-white/75 transition-colors hover:text-brand-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink"
                >
                  Asesoría gratuita
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-mint">
              Contacto
            </h2>
            <ul className="mt-4 space-y-3.5">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-brand-mint">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="pt-1 text-[13.5px] leading-snug text-white/80">{CONTACT.location}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-brand-mint">
                  <Phone className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </span>
                <a
                  href={`tel:+${CONTACT.phoneDisplay.replace(/\D/g, '')}`}
                  className="rounded pt-1 text-[13.5px] leading-snug text-white/80 transition-colors hover:text-brand-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-brand-mint">
                  <Mail className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </span>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="rounded break-all pt-1 text-[13.5px] leading-snug text-white/80 transition-colors hover:text-brand-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink"
                >
                  {CONTACT.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-[12px] text-white/50">{CONTACT.hours}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-[12px] text-white/55">
            © {year} SisteMérida. Todos los derechos reservados.
          </p>
          <a
            href="#inicio"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-white/5 px-3 text-[12px] font-semibold text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink"
          >
            Volver arriba
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
