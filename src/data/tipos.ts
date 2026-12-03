/** Texto traducible: el español es obligatorio; los demás idiomas se agregan después. */
export type Texto = { es: string; en?: string };

export type Categoria = 'datos' | 'sistemas';

/** principal: bloque grande · destacado: fila o columna con detalle · mas: tabla "Más proyectos". */
export type Nivel = 'principal' | 'destacado' | 'mas';

export type Proyecto = {
  id: string;
  categoria: Categoria;
  nivel: Nivel;
  titulo: Texto;
  descripcion: Texto;
  herramientas: string[];
  /** Nombre del archivo en src/assets/proyectos/. Sin imagen se muestra "Captura pendiente". */
  imagen?: { archivo: string; alt: Texto };
  /** Cada botón aparece solo si su link está definido. */
  links: { reporte?: string; github?: string };
  /** URL de "Publicar en la web" para el iframe. Solo el proyecto principal. */
  embed?: string;
  resultados?: { cifra: string; texto: Texto }[];
  stack?: { etiqueta: Texto; valor: string }[];
};

/** Datos de contacto. Cada botón aparece solo si su dato está definido. */
export type Contacto = {
  /** Número con código de país, por ejemplo '+51 987 654 321'. */
  whatsapp?: string;
  correo?: string;
  linkedin?: string;
  github?: string;
  /** Ruta del PDF dentro de public/, por ejemplo '/cv.pdf'. */
  cv?: string;
};
