import type { Contacto } from './tipos';

// Completa aquí tus datos. Lo que no esté definido no se muestra en la página.
export const contacto: Contacto = {
  whatsapp: '+51 928 690 800',
  correo: 'renzo.wong.e@gmail.com',
  github: 'https://github.com/renzowe',
};

export function enlaceWhatsapp(numero: string): string {
  return `https://wa.me/${numero.replace(/\D/g, '')}`;
}

export function enlaceCorreo(correo: string): string {
  return `mailto:${correo}`;
}
