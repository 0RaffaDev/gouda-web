import { Cheese, Clock, Users } from "lucide-react";
import { GALERIA } from "../data/productos";

const VALORES = [
  {
    icono: Cheese,
    titulo: "Selección curada",
    texto:
      "Quesos de pequeños productores, fiambres de curación lenta y vinos de bodegas boutique. Todo pasa por nuestras manos antes de llegar a la tabla.",
  },
  {
    icono: Users,
    titulo: "Atención personalizada",
    texto:
      "Te asesoramos para maridar, calcular cantidades y combinar sabores según la ocasión. Sin apuro y con la mejor recomendación.",
  },
  {
    icono: Clock,
    titulo: "Corte al momento",
    texto:
      "Feteamos en la cuchilla frente tuyo, en el punto justo para cada picada. Pedidos anticipados por WhatsApp, listos para retirar.",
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
              Gouda nació como un almacén de barrio con una obsesión: que
              cada picada sea un pequeño ritual. Detrás del mostrador
              vas a encontrar hormas de queso estacionado, jamones
              serranos colgando y una heladera de encurtidos que es
              nuestro orgullo.
            </p>
            <p className="mt-4 leading-relaxed text-mid">
              Trabajamos con productores regionales y bodegas boutique,
              y creemos en la atención de siempre: conocer tu nombre,
              saber cómo te gusta el brie y reservarte la punta del
              salame de Colonia Caroya.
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
        <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4">
          {GALERIA.map((foto, i) => (
            <figure
              key={foto.imagen}
              className={`group relative overflow-hidden rounded-2xl bg-mist ${
                i === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <img
                src={foto.imagen}
                alt={foto.alt}
                loading="lazy"
                className={`w-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 ${
                  i === 0 ? "h-full min-h-64 md:min-h-full" : "h-48 md:h-56"
                }`}
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-10 text-xs font-semibold tracking-wide text-white opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100">
                {foto.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
