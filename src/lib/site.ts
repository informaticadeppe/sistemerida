/**
 * Single source of truth for brand and contact data.
 * Replace the WhatsApp number and email with the real business details.
 */
export const site = {
  name: 'SisteMérida',
  tagline: 'Soluciones de desarrollo inteligente',
  claim: 'Software a la medida para comercios y empresas de Venezuela',
  logo: '/assets/logo-sistemerida.png',
  logoEmblem: '/assets/icono.png',
  location: {
    city: 'Mérida',
    state: 'Mérida',
    country: 'Venezuela',
    display: 'Mérida, Venezuela',
    timezone: 'GMT-4',
  },
  whatsapp: {
    // International format, digits only (Venezuela = 58).
    number: '584264745246',
    display: '+58 426-474-5246',
  },
  email: 'sistemerida@gmail.com',
  hours: 'Lunes a viernes · 8:00 a 18:00',
  nav: [
    { label: 'Problema', href: '#problema' },
    { label: 'Soluciones', href: '#soluciones' },
    { label: 'Método', href: '#metodologia' },
    { label: 'Casos', href: '#casos' },
  ],
  messages: {
    default:
      'Hola SisteMérida 👋 Quiero información sobre sus sistemas para automatizar mi negocio.',
    hero:
      'Hola SisteMérida 👋 Vi su página y quiero automatizar los procesos de mi negocio. ¿Me pueden asesorar?',
    caja:
      'Hola SisteMérida 👋 Me interesa el control de caja e inventarios bimonetarios (bolívares y dólares).',
    reportes:
      'Hola SisteMérida 👋 Quiero automatizar reportes y constancias con código QR.',
    offline:
      'Hola SisteMérida 👋 Necesito un sistema web que siga funcionando sin internet o si se va la luz.',
    diagnostico:
      'Hola SisteMérida 👋 Quiero agendar un diagnóstico para revisar los procesos de mi negocio. ¿Cuándo podemos hablar?',
    final:
      'Hola SisteMérida 👋 Estoy listo para dejar el cuaderno y el Excel. Quiero conversar sobre un sistema para mi negocio.',
  },
} as const;

export type SiteMessageKey = keyof typeof site.messages;

export function whatsappLink(message: string = site.messages.default): string {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(
  subject = 'Consulta sobre automatización de procesos',
  body = site.messages.default,
): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}