import { Check, MessageCircle, Sparkles } from "lucide-react";
import {
  PICADAS,
  formatPrecio,
  linkWhatsApp,
  type Picada,
} from "../data/productos";

function TarjetaPicada({ picada }: { picada: Picada }) {
  const whatsappUrl = linkWhatsApp(
    `Hola Gouda! Quiero pedir la ${picada.nombre} (${picada.personas}). ¿La tienen disponible?`,
  );

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${
        picada.destacada
          ? "border-ink shadow-xl ring-1 ring-ink"
          : "border-ink/10 shadow-sm"
      }`}
    >
      <div className="relative overflow-hidden">
        <img
          src={picada.imagen}
          alt={picada.alt}
          loading="lazy"
          className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {picada.destacada && (
          <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-[0.65rem] font-bold tracking-[0.14em] text-white uppercase">
            <Sparkles className="h-3 w-3" aria-hidden />
            La favorita
          </span>
        )}
        <span className="absolute right-4 bottom-4 rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-bold tracking-[0.14em] text-ink uppercase backdrop-blur-sm">
          {picada.personas}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-semibold">{picada.nombre}</h3>
        <p className="mt-2 text-sm leading-relaxed text-mid">
          {picada.descripcion}
        </p>

        <ul className="mt-5 space-y-2.5">
          {picada.incluye.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-charcoal">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-mid"
                aria-hidden
              />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-7">
          <p className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-semibold">
              {formatPrecio(picada.precio)}
            </span>
            <span className="text-xs font-medium tracking-wide text-mid uppercase">
              precio ref.
            </span>
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-charcoal"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

function TarjetaPicadaDestacada({ picada }: { picada: Picada }) {
  const whatsappUrl = linkWhatsApp(
    `Hola Gouda! Quiero pedir la ${picada.nombre}. ¿La tienen disponible?`,
  );

  return (
    <article className="group overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
      <div className="relative overflow-hidden">
        <img
          src={picada.imagen}
          alt={picada.alt}
          loading="lazy"
          className="h-36 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 sm:h-48 sm:object-[center_25%] lg:h-64"
        />
        <span className="absolute right-4 bottom-4 rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-bold tracking-[0.14em] text-ink uppercase backdrop-blur-sm">
          {picada.personas}
        </span>
      </div>

      <div className="p-6 sm:p-8">
        <h3 className="font-display text-2xl font-semibold sm:text-3xl">
          {picada.nombre}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-mid">
          {picada.descripcion}
        </p>
        {picada.detalle && (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-paper px-3 py-1.5 text-xs font-semibold text-ink">
            <Check className="h-3.5 w-3.5 shrink-0 text-mid" aria-hidden />
            {picada.detalle}
          </p>
        )}

        <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {picada.incluye.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-charcoal"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-mid"
                aria-hidden
              />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-semibold">
              {formatPrecio(picada.precio)}
            </span>
            <span className="text-xs font-medium tracking-wide text-mid uppercase">
              precio ref.
            </span>
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-charcoal sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Picadas() {
  const whatsappUrl = linkWhatsApp(
    "Hola Gouda! Quiero armar una picada a medida. ¿Me pueden asesorar?",
  );

  const picadasPrincipales = PICADAS.slice(0, 3);
  const picada20 = PICADAS.find((picada) => picada.id === "picada-20-personas");

  return (
    <section id="picadas" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 text-[0.7rem] font-semibold tracking-[0.32em] text-mid uppercase">
            <span className="inline-block h-px w-10 bg-mid" aria-hidden />
            Destacados
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">
            Nuestras Picadas
          </h2>
          <p className="mt-4 leading-relaxed text-mid">
            Cuatro tamaños, una misma regla: productos de primera calidad,
            cortados al momento. Pedí la tuya por WhatsApp y la dejamos
            lista para retirar en el local.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {picadasPrincipales.map((picada) => (
            <TarjetaPicada key={picada.id} picada={picada} />
          ))}
        </div>

        {picada20 && (
          <div className="mx-auto mt-6 max-w-4xl">
            <TarjetaPicadaDestacada picada={picada20} />
          </div>
        )}

        <p className="mt-10 text-center text-sm text-mid">
          ¿La querés a medida, con tus quesos y fiambres preferidos?{" "}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-ink underline decoration-mid decoration-1 underline-offset-4 transition-colors hover:decoration-ink"
          >
            Armamos tu tabla personalizada
          </a>
        </p>
      </div>
    </section>
  );
}
