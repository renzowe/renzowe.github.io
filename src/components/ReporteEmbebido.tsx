import { useEffect, useRef, useState } from 'react';

type Props = {
  /** URL de "Publicar en la web" de Power BI. */
  embed: string;
  titulo: string;
  textoBoton: string;
  /** id de la galería de capturas que el reporte reemplaza al cargarse. */
  idGaleria?: string;
};

/** Botón que crea el iframe de Power BI solo cuando el visitante lo pide, en lugar de las capturas. */
export default function ReporteEmbebido({ embed, titulo, textoBoton, idGaleria }: Props) {
  const [cargado, setCargado] = useState(false);
  const [hidratado, setHidratado] = useState(false);
  const iframe = useRef<HTMLIFrameElement>(null);

  // Sin JavaScript el botón no serviría: solo se muestra después de hidratar.
  useEffect(() => setHidratado(true), []);

  useEffect(() => {
    if (!cargado) return;
    if (idGaleria) document.getElementById(idGaleria)?.setAttribute('hidden', '');
    // Al quitar el botón, el foco pasa al reporte en vez de perderse.
    iframe.current?.focus();
  }, [cargado, idGaleria]);

  if (cargado) {
    return (
      <div className="aspect-[16/9.4] overflow-hidden rounded border border-line bg-surface">
        <iframe ref={iframe} src={embed} title={titulo} loading="lazy" allowFullScreen className="h-full w-full border-0" />
      </div>
    );
  }
  if (!hidratado) return null;
  return (
    <button type="button" onClick={() => setCargado(true)} className="btn btn-primary mt-3 cursor-pointer">
      {textoBoton}
    </button>
  );
}
