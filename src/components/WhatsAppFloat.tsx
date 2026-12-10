import { MessageCircle } from "lucide-react";
import { linkWhatsApp } from "../data/productos";

/** Botón flotante de WhatsApp, siempre visible (pensado para tráfico desde Instagram). */
export default function WhatsAppFloat() {
  const whatsappUrl = linkWhatsApp(
    "Hola Gouda! Quiero pedir una picada. ¿Qué opciones tienen?",
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Pedir por WhatsApp"
      className="group fixed right-5 bottom-5 z-50 inline-flex items-center gap-0 rounded-full bg-ink text-white shadow-2xl ring-1 ring-white/20 transition-all duration-300 hover:bg-charcoal sm:right-6 sm:bottom-6"
    >
      <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-all duration-300 group-hover:max-w-44 group-hover:pr-1 group-hover:pl-5 sm:pl-0">
        Pedí tu picada
      </span>
      <span className="flex h-14 w-14 items-center justify-center rounded-full">
        <MessageCircle className="h-6 w-6" aria-hidden />
      </span>
    </a>
  );
}
