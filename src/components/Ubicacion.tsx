import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon } from "./icons";
import { DATOS_LOCAL, linkWhatsApp } from "../data/productos";

export default function Ubicacion() {
  const whatsappUrl = linkWhatsApp(
    "Hola Gouda! Quiero consultar por una picada para retirar en el local.",
  );
  const mapaUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    DATOS_LOCAL.mapaQuery,
  )}&output=embed`;
  const comoLlegarUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    DATOS_LOCAL.mapaQuery,
  )}`;

  return (
    <section id="ubicacion" className="bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="flex items-center gap-3 text-[0.7rem] font-semibold tracking-[0.32em] text-mid uppercase">
          <span className="inline-block h-px w-10 bg-mid" aria-hidden />
          Visitanos
        </p>
        <h2 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">
          Ubicación y horarios
        </h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Izquierda: foto del frente + datos del local */}
          <div className="flex flex-col gap-6">
            <figure className="group relative h-[280px] overflow-hidden rounded-3xl shadow-sm">
              <img
                src="/img/local-vertical.jpeg"
                alt="Frente del local Gouda con carteles en la vereda"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </figure>
            {/* Datos del local */}
            <div className="rounded-3xl border border-ink/5 bg-white p-7 shadow-sm sm:p-8">
            <address className="not-italic">
              <h3 className="flex items-center gap-2.5 font-display text-xl font-semibold">
                <MapPin className="h-5 w-5 text-mid" aria-hidden />
                Dirección
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mid">
                {DATOS_LOCAL.direccion}
                <br />
                {DATOS_LOCAL.localidad}
              </p>
              <a
                href={comoLlegarUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-sm font-semibold text-ink underline decoration-mid underline-offset-4 hover:decoration-ink"
              >
                Cómo llegar
              </a>
            </address>

            <div className="mt-8 border-t border-ink/10 pt-7">
              <h3 className="flex items-center gap-2.5 font-display text-xl font-semibold">
                <Clock className="h-5 w-5 text-mid" aria-hidden />
                Horarios
              </h3>
              <dl className="mt-3 space-y-2 text-sm">
                {DATOS_LOCAL.horarios.map((h) => (
                  <div
                    key={h.dias}
                    className="flex items-baseline justify-between gap-4"
                  >
                    <dt className="text-mid">{h.dias}</dt>
                    <dd className="font-semibold text-ink">{h.hora}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 space-y-3 border-t border-ink/10 pt-7 text-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-charcoal transition-colors hover:text-ink"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-mid" aria-hidden />
                <span className="font-medium">{DATOS_LOCAL.telefonoDisplay}</span>
              </a>
              <a
                href={`tel:${DATOS_LOCAL.telefonoDisplay.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-2.5 text-charcoal transition-colors hover:text-ink"
              >
                <Phone className="h-4 w-4 shrink-0 text-mid" aria-hidden />
                Llamar al local
              </a>
              <a
                href={`mailto:${DATOS_LOCAL.email}`}
                className="flex items-center gap-2.5 text-charcoal transition-colors hover:text-ink"
              >
                <Mail className="h-4 w-4 shrink-0 text-mid" aria-hidden />
                {DATOS_LOCAL.email}
              </a>
              <a
                href={DATOS_LOCAL.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-charcoal transition-colors hover:text-ink"
              >
                <InstagramIcon className="h-4 w-4 shrink-0 text-mid" />
                {DATOS_LOCAL.instagramHandle}
              </a>
            </div>
            </div>

          </div>

          {/* Mapa (Google Maps sin API key, en escala de grises) */}
          <div className="min-h-80 overflow-hidden rounded-3xl border border-ink/5 shadow-sm lg:h-full">
            <iframe
              title={`Mapa: ${DATOS_LOCAL.nombre} — ${DATOS_LOCAL.direccion}, ${DATOS_LOCAL.localidad}`}
              src={mapaUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-80 w-full border-0 grayscale"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
