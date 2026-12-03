import type { ImageMetadata } from 'astro';

// Solo para componentes Astro (usa import.meta.glob de Vite).
const capturas = import.meta.glob<{ default: ImageMetadata }>('../assets/proyectos/*.{png,jpg,jpeg,webp}', {
  eager: true,
});

/** Devuelve la imagen de src/assets/proyectos/ por nombre de archivo. */
export function imagenProyecto(archivo: string): ImageMetadata {
  const modulo = capturas[`../assets/proyectos/${archivo}`];
  if (!modulo) throw new Error(`No existe la imagen src/assets/proyectos/${archivo}`);
  return modulo.default;
}
