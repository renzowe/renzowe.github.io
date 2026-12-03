import { useEffect, useRef, useState } from 'react';

type Props = {
  /** URL de "Publicar en la web". Sin ella solo se muestra la captura. */
  embed?: string;
  /** URL de la captura ya optimizada. Sin ella se muestra el recuadro pendiente. */
  imagen?: string;
  alt: string;
  titulo: string;
  textoBoton: string;
  textoPendiente: string;
};

/** Muestra la captura del reporte y crea el iframe de Power BI solo cuando el visitante lo pide. */
export default function ReporteEmbebido({ embed, imagen, alt, titulo, textoBoton, textoPendiente }: Props) {
  const [cargado, setCargado] = useState(false);
  const [hidratado, setHidratado] = useState(false);
  const iframe = useRef<HTMLIFrameElement>(null);

  // Sin JavaScript el botón no serviría: solo se muestra después de hidratar.
  useEffect(() => setHidratado(true), []);

  // Al quitar el botón, el foco pasa al reporte en vez de perderse.
  useEffect(() => {
    if (cargado) iframe.current?.focus();
  }, [cargado]);

  return (
    <div className="relative aspect-[16/9.4] overflow-hidden rounded border border-line bg-surface">
      {cargado && embed ? (
        <iframe ref={iframe} src={embed} title={titulo} loading="lazy" allowFullScreen className="h-full w-full border-0" />
      ) : (
        <>
          {imagen ? (
            <img src={imagen} alt={alt} loading="lazy" className="h-full w-full object-cover object-left-top" />
          ) : (
            <div className="grid h-full w-full place-items-center bg-[#EEF1F5] text-[0.85rem] text-muted">
              {textoPendiente}
            </div>
          )}
          {embed && hidratado && (
            <button
              type="button"
              onClick={() => setCargado(true)}
              className="btn btn-primary absolute bottom-3 left-3 cursor-pointer"
            >
              {textoBoton}
            </button>
          )}
        </>
      )}
    </div>
  );
}
