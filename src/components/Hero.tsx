import { ArrowDown, MessageCircle } from "lucide-react";
import { linkWhatsApp } from "../data/productos";

const STATS = [
  { valor: "+120", label: "variedades curadas" },
  { valor: "40+", label: "productores regionales" },
  { valor: "Al momento", label: "corte en el mostrador" },
];

export default function Hero() {
  const whatsappUrl = linkWhatsApp(
    "Hola Gouda! Quiero armar una picada. ¿Me ayudan a elegir?",
  );

  return (
    <section id="inicio" className="relative flex min-h-svh items-end bg-ink text-white">
      {/* Foto de fondo */}
      <img
        src="/img/hero.jpg"
        alt="Tabla de picada con quesos, fiambres, frutas secas y mermeladas"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Veladuras: legibilidad del texto sobre la foto */}
      <div className="absolute inset-0 bg-ink/45" aria-hidden />
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/60"
        aria-hidden
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 pt-32 pb-10 sm:px-6 lg:px-8">
        {/* Isologotipo oficial (PNG transparente, trazo blanco) */}
        <img
          src="/img/logo-gouda.png"
          alt="Gouda — Fiambres y Delicias Gourmet"
          width={1080}
          height={634}
          className="mb-8 h-auto w-44 drop-shadow-lg sm:mb-10 sm:w-64 lg:w-72"
        />

        <p className="flex items-center gap-3 text-[0.7rem] font-semibold tracking-[0.32em] text-white/75 uppercase">
          <span className="inline-block h-px w-10 bg-white/60" aria-hidden />
          Fiambrería · Almacén gourmet
        </p>

        <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.05] font-semibold sm:text-6xl lg:text-7xl">
          El arte de compartir una{" "}
          <em className="font-medium italic">buena picada</em>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
          Selección artesanal de quesos estacionados, fiambres premium y
          encurtidos de autor. Vení al local, elegí en el mostrador y armamos
          tu tabla a medida.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ink shadow-lg transition-all hover:-translate-y-0.5 hover:bg-mist"
          >
            <MessageCircle className="h-5 w-5" aria-hidden />
            Armar mi picada por WhatsApp
          </a>
          <a
            href="#productos"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/60 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
          >
            Ver el catálogo
            <ArrowDown className="h-4 w-4" aria-hidden />
          </a>
        </div>

        {/* Datos rápidos */}
        <dl className="mt-14 grid grid-cols-3 gap-4 border-t border-white/20 pt-6 sm:gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <dd className="font-display text-xl font-semibold sm:text-3xl">
                {stat.valor}
              </dd>
              <dt className="mt-1 text-[0.65rem] font-medium tracking-[0.18em] text-white/65 uppercase sm:text-xs">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
