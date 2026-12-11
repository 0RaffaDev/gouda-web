import { MessageCircle } from "lucide-react";
import { InstagramIcon } from "./icons";
import { DATOS_LOCAL, linkWhatsApp } from "../data/productos";

const ENLACES = [
  { href: "#picadas", label: "Picadas" },
  { href: "#productos", label: "Productos" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#ubicacion", label: "Ubicación" },
];

export default function Footer() {
  const whatsappUrl = linkWhatsApp(
    "Hola Gouda! Quiero hacer una consulta sobre una picada.",
  );

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Marca */}
          <div className="md:col-span-2">
            <img
              src="/img/logo-gouda.png"
              alt="Gouda — Fiambres y Delicias Gourmet"
              width={1080}
              height={634}
              className="h-auto w-60 max-w-full"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              Fiambrería y almacén gourmet. Quesos estacionados, fiambres
              premium, encurtidos y vinos seleccionados con atención
              personalizada, como en el barrio de toda la vida.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={DATOS_LOCAL.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Instagram de Gouda ${DATOS_LOCAL.instagramHandle}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/85 transition-colors hover:border-white hover:text-white"
              >
                <InstagramIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Escribir a Gouda por WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/85 transition-colors hover:border-white hover:text-white"
              >
                <MessageCircle className="h-4.5 w-4.5" aria-hidden />
              </a>
            </div>
          </div>

          {/* Navegación */}
          <nav aria-label="Enlaces del pie de página">
            <h3 className="text-xs font-bold tracking-[0.24em] text-white/50 uppercase">
              Explorá
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {ENLACES.map((enlace) => (
                <li key={enlace.href}>
                  <a
                    href={enlace.href}
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {enlace.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Horarios */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.24em] text-white/50 uppercase">
              Horarios
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {DATOS_LOCAL.horarios.map((h) => (
                <li key={h.dias}>
                  <span className="block text-white/50">{h.dias}</span>
                  <span className="font-medium text-white/90">{h.hora}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-white/50">
              {DATOS_LOCAL.direccion}
              <br />
              {DATOS_LOCAL.localidad}
            </p>
            <a
              href={`mailto:${DATOS_LOCAL.email}`}
              className="mt-2 block text-sm font-medium text-white/75 transition-colors hover:text-white"
            >
              {DATOS_LOCAL.email}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {DATOS_LOCAL.nombre} —{" "}
            {DATOS_LOCAL.slogan}. Todos los derechos reservados.
          </p>
          <p>
            Precios de referencia, sujetos a actualización. · Fotos:
            Wikimedia Commons.
          </p>
        </div>
      </div>
    </footer>
  );
}
