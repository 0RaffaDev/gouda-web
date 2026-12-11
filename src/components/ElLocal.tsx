import { Cheese, Clock, Users } from "lucide-react";
import { GALERIA } from "../data/productos";

const VALORES = [
  {
    icono: Cheese,
    titulo: "Selección completa",
    texto:
      "Quesos, fiambres y embutidos, encurtidos, conservas y vinos. Una selección cuidada para armar una picada o resolver la compra del día a día.",
  },
  {
    icono: Users,
    titulo: "Atención cercana",
    texto:
      "Te ayudamos a elegir, calcular cantidades y armar tu pedido según lo que necesitás: una picada para compartir o una compra para la semana.",
  },
  {
    icono: Clock,
    titulo: "Corte en el momento",
    texto:
      "Cortamos quesos y fiambres en el momento, en el grosor que prefieras. También podés pedir por WhatsApp y retirar tu pedido listo.",
  },
];

export default function ElLocal() {
  return (
    <section id="nosotros" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-[0.7rem] font-semibold tracking-[0.32em] text-mid uppercase">
              <span className="inline-block h-px w-10 bg-mid" aria-hidden />
              El local
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">
              Sobre Gouda
            </h2>
            <p className="mt-5 leading-relaxed text-charcoal">
              Somos una fiambrería y almacén de barrio. Acá encontrás
              quesos, fiambres y embutidos, encurtidos y conservas, y
              vinos para acompañar: todo pensado tanto para una picada
              entre amigos como para la compra del día a día.
            </p>
            <p className="mt-4 leading-relaxed text-mid">
              Si no sabés qué llevar o cuánta cantidad necesitás, te
              ayudamos a elegir según tu gusto y tu presupuesto. Podés
              pasar por el local o hacer tu pedido por WhatsApp y
              retirarlo listo.
            </p>
          </div>

          <ul className="space-y-7 self-center">
            {VALORES.map((valor) => (
              <li key={valor.titulo} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mist text-ink">
                  <valor.icono className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">
                    {valor.titulo}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-mid">
                    {valor.texto}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Galería: blanco y negro → color al pasar el cursor */}
        <div className="mt-12 flex flex-col gap-3 md:h-[460px] md:flex-row">
          {/* Izquierda: foto vertical del local */}
          {GALERIA.slice(0, 1).map((foto) => (
            <figure
              key={foto.imagen}
              className="group relative h-72 overflow-hidden rounded-2xl bg-mist sm:h-80 md:h-full md:flex-[1.15]"
            >
              <img
                src={foto.imagen}
                alt={foto.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-[center_35%] grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-10 text-xs font-semibold tracking-wide text-white opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100">
                {foto.caption}
              </figcaption>
            </figure>
          ))}
          {/* Derecha: 2 fotos apiladas */}
          <div className="flex flex-col gap-3 md:h-full md:flex-1">
            {GALERIA.slice(1).map((foto) => (
              <figure
                key={foto.imagen}
                className="group relative h-44 overflow-hidden rounded-2xl bg-mist sm:h-52 md:h-auto md:min-h-0 md:flex-1"
              >
                <img
                  src={foto.imagen}
                  alt={foto.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-10 text-xs font-semibold tracking-wide text-white opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100">
                  {foto.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
