import { useEffect, useRef, useState } from 'react';

type Item = { href: string; label: string };

type Props = {
  items: Item[];
  /** Nombre del bloque de navegación para lectores de pantalla. */
  etiquetaNav: string;
  etiquetaAbrir: string;
  etiquetaCerrar: string;
};

/** Menú de navegación para pantallas de menos de 760 px. */
export default function MenuMovil({ items, etiquetaNav, etiquetaAbrir, etiquetaCerrar }: Props) {
  const [abierto, setAbierto] = useState(false);
  const [hidratado, setHidratado] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);
  const contenedor = useRef<HTMLDivElement>(null);

  // Sin JavaScript el botón no serviría: solo se muestra después de hidratar.
  useEffect(() => setHidratado(true), []);

  useEffect(() => {
    if (!abierto) return;
    const alPresionar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAbierto(false);
        boton.current?.focus();
      }
    };
    // Se cierra si el foco o un clic quedan fuera del menú
    const alSalir = (e: Event) => {
      if (e.target instanceof Node && !contenedor.current?.contains(e.target)) setAbierto(false);
    };
    document.addEventListener('keydown', alPresionar);
    document.addEventListener('focusin', alSalir);
    document.addEventListener('pointerdown', alSalir);
    return () => {
      document.removeEventListener('keydown', alPresionar);
      document.removeEventListener('focusin', alSalir);
      document.removeEventListener('pointerdown', alSalir);
    };
  }, [abierto]);

  if (!hidratado) return null;

  return (
    <div ref={contenedor} className="min-[761px]:hidden">
      <button
        ref={boton}
        type="button"
        aria-controls="menu-movil"
        aria-expanded={abierto}
        aria-label={abierto ? etiquetaCerrar : etiquetaAbrir}
        onClick={() => setAbierto((a) => !a)}
        className="grid h-10 w-10 place-items-center rounded-[3px] border border-line text-navy"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          {abierto ? (
            <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          ) : (
            <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          )}
        </svg>
      </button>
      <nav
        id="menu-movil"
        aria-label={etiquetaNav}
        hidden={!abierto}
        className="absolute inset-x-0 top-full border-b border-line bg-surface"
      >
        <ul className="wrap m-0 list-none py-2">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setAbierto(false)}
                className="block py-3 font-medium text-ink no-underline"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
