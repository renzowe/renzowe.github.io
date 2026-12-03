import { es, type UI } from './es';
import type { Texto } from '../data/tipos';

export const idiomas = ['es'] as const;
export type Idioma = (typeof idiomas)[number];

const diccionarios: Record<Idioma, UI> = { es };

/** Textos fijos de la interfaz para un idioma. */
export function textos(idioma: Idioma): UI {
  return diccionarios[idioma];
}

/** Texto de un dato traducible; si falta el idioma pedido, usa el español. */
export function tr(texto: Texto, idioma: Idioma): string {
  return texto[idioma] ?? texto.es;
}
