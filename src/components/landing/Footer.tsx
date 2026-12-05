import { Mail, MapPin, Phone } from 'lucide-react';
import { site, whatsappLink } from '@/lib/site';
import { BrandLock, sectionShell } from './parts';

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-primary-deep pb-8 pt-12 text-white">
      <div className={sectionShell}>
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)_minmax(0,1fr)] lg:gap-12">
          <div>
            <a href="#inicio" aria-label="SisteMérida, ir al inicio" className="inline-block rounded-md">
              <BrandLock emblemClassName="h-11 w-11" wordmarkClassName="text-[19px]" />
            </a>
            <p className="mt-5 max-w-[26rem] text-[13.5px] leading-relaxed text-white/65">
              Automatización de procesos administrativos y operativos para empresas y comercios en
              Venezuela. Sistemas web a la medida que siguen trabajando sin internet.
            </p>
          </div>

          <nav aria-label="Navegación del pie de página">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
              Secciones
            </h2>
            <ul className="mt-4 space-y-2.5">
              {[...site.nav, { label: 'Contacto', href: '#contacto' }].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[13.5px] text-white/70 transition-colors hover:text-brand-accent-light"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
              Contacto
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={whatsappLink(site.messages.default)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-[13.5px] text-white/70 transition-colors hover:text-white"
                >
                  <Phone className="mt-px h-4 w-4 shrink-0 text-brand-secondary-light" aria-hidden="true" />
                  {site.whatsapp.display}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-start gap-2.5 break-all text-[13.5px] text-white/70 transition-colors hover:text-white"
                >
                  <Mail className="mt-px h-4 w-4 shrink-0 text-brand-secondary-light" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[13.5px] text-white/70">
                <MapPin className="mt-px h-4 w-4 shrink-0 text-brand-secondary-light" aria-hidden="true" />
                <span>
                  {site.location.display}
                  <span className="mt-0.5 block text-[12.5px] text-white/55">{site.hours}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12.5px] text-white/55">
            © {year} {site.name}. Todos los derechos reservados.
          </p>
          <p className="text-[12.5px] text-white/55">
            Hecho en {site.location.city}, {site.location.country}.
          </p>
        </div>
      </div>
    </footer>
  );
}