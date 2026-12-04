/** Texto traducible: el español es obligatorio; los demás idiomas se agregan después. */
export type Texto = { es: string; en?: string };

export type Categoria = 'datos' | 'sistemas';

/** principal: bloque grande · destacado: fila o columna con detalle · mas: tabla "Más proyectos". */
export type Nivel = 'principal' | 'destacado' | 'mas';

/** Una captura del reporte. El archivo va en src/assets/proyectos/. */
export type Captura = {
  archivo: string;
  /** Nombre corto de la pestaña, por ejemplo "Clientes". */
  etiqueta: Texto;
  alt: Texto;
};

export type Proyecto = {
  id: string;
  categoria: Categoria;
  nivel: Nivel;
  titulo: Texto;
  descripcion: Texto;
  herramientas: string[];
  /** Capturas en el orden de las pestañas. Sin capturas, la fila muestra solo el texto. */
  imagenes?: Captura[];
  /** Cada botón aparece solo si su link está definido. */
  /** demo: la app publicada (por ejemplo en Render), para que el visitante la pruebe. */
  links: { reporte?: string; github?: string; demo?: string };
  /** URL de "Publicar en la web" para el iframe. Solo el proyecto principal. */
  embed?: string;
  resultados?: { cifra: string; texto: Texto }[];
  stack?: { etiqueta: Texto; valor: string }[];
};

/** Datos de contacto. Cada botón aparece solo si su dato está definido. */
export type Contacto = {
  /** Número con código de país, por ejemplo '+51 987 654 321'. */
  whatsapp?: string;
  /** Se muestra escrito, con un botón para copiarlo. */
  correo?: string;
  linkedin?: string;
  github?: string;
  /** Ruta del PDF dentro de public/, por ejemplo '/cv.pdf'. */
  cv?: string;
};
