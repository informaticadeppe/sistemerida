/**
 * Datos de contacto y navegación de SisteMérida.
 * Cambia WHATSAPP_NUMBER por el número real de la empresa.
 * Formato: código de país + número, sin "+", sin espacios ni guiones.
 */
export const WHATSAPP_NUMBER = '584264745246';

export const CONTACT = {
  phoneDisplay: '+58 426 474 5246',
  email: 'contacto@sistemerida.com',
  location: 'Mérida, Venezuela',
  hours: 'Lunes a viernes · 8:00 a 17:00',
};

export const NAV_LINKS = [
  { label: 'Soluciones', href: '#soluciones' },
  { label: 'Cómo trabajamos', href: '#metodologia' },
  { label: 'Casos de uso', href: '#casos-de-uso' },
] as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_DEFAULT_MESSAGE =
  'Hola SisteMérida, quiero agendar una asesoría de 15 minutos para revisar qué procesos puedo automatizar en mi negocio.';