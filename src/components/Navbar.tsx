import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { linkWhatsApp } from "../data/productos";

const ENLACES = [
  { href: "#picadas", label: "Picadas" },
  { href: "#productos", label: "Productos" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#ubicacion", label: "Ubicación" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappUrl = linkWhatsApp(
    "Hola Gouda! Quiero hacer una consulta sobre una picada.",
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-colors duration-300 ${
          scrolled || abierto
            ? "border-b border-white/10 bg-ink/95 text-white backdrop-blur-md"
            : "bg-transparent text-white"
        }`}
      >
        <nav
          aria-label="Navegación principal"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          {/* Logo textual: solo "GOUDA" para que se lea bien en tamaños chicos */}
          <a
            href="#inicio"
            onClick={() => setAbierto(false)}
            className="leading-none"
            aria-label="Gouda — ir al inicio"
          >
            <span className="font-display text-[1.35rem] font-semibold tracking-[0.32em]">
              GOUDA
            </span>
          </a>

          {/* Enlaces — desktop */}
          <div className="hidden items-center gap-8 md:flex">
            {ENLACES.map((enlace) => (
              <a
                key={enlace.href}
                href={enlace.href}
                className="text-sm font-medium tracking-wide text-white/85 transition-colors after:block after:h-px after:w-full after-origin-left after:scale-x-0 after:bg-white after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100"
              >
                {enlace.label}
              </a>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-mist"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Pedir por WhatsApp
            </a>
          </div>

          {/* Botón menú — mobile */}
          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 md:hidden"
          >
            {abierto ? (
              <X className="h-6 w-6" aria-hidden />
            ) : (
              <Menu className="h-6 w-6" aria-hidden />
            )}
          </button>
        </nav>

        {/* Menú desplegable — mobile */}
        {abierto && (
          <nav
            aria-label="Menú móvil"
            className="border-t border-white/10 px-4 pt-2 pb-5 md:hidden"
          >
            {ENLACES.map((enlace) => (
              <a
                key={enlace.href}
                href={enlace.href}
                onClick={() => setAbierto(false)}
                className="block py-3 font-display text-xl text-white/90 transition-colors hover:text-white"
              >
                {enlace.label}
              </a>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setAbierto(false)}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Pedir por WhatsApp
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
