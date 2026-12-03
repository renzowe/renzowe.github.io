import type { ImageMetadata } from 'astro';

// Solo para componentes Astro (usa import.meta.glob de Vite).
// Vite copia al sitio publicado todo lo que haya en src/assets/proyectos/: deja ahí solo las capturas que se muestran.
const capturas = import.meta.glob<{ default: ImageMetadata }>('../assets/proyectos/*.{png,jpg,jpeg,webp}');

/** Devuelve la imagen de src/assets/proyectos/ por nombre de archivo. */
export async function imagenProyecto(archivo: string): Promise<ImageMetadata> {
  const cargar = capturas[`../assets/proyectos/${archivo}`];
  if (!cargar) throw new Error(`No existe la imagen src/assets/proyectos/${archivo}`);
  return (await cargar()).default;
}
