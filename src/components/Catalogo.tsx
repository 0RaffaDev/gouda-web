import { useState } from "react";
import { MessageCircle, Sparkles } from "lucide-react";
import {
  CATEGORIAS,
  PRODUCTOS,
  formatPrecio,
  labelCategoria,
  linkWhatsApp,
  type CategoriaId,
  type Producto,
} from "../data/productos";

type Filtro = CategoriaId | "todos";

const FILTROS: { id: Filtro; label: string }[] = [
  { id: "todos", label: "Todos" },
  ...CATEGORIAS.map((c) => ({ id: c.id as Filtro, label: c.label })),
];

/**
 * Encuadre puntual para fotos verticales o cuadradas (Conservas y Salsas,
 * vino Ruca Malen): desplaza el foco hacia la etiqueta del envase y, cuando
 * hace falta, aplica un zoom leve para dar protagonismo al producto.
 */
const ENCUADRE_IMAGEN: Record<string, string> = {
  "ruca-malen-capitulo-dos-cabernet-franc": "object-[50%_58%]",
  "nieto-senetiner-don-nicanor-blend": "object-[50%_76%]",
  "don-nicanor-malbec": "object-[50%_100%]",
  "nieto-senetiner-emilia-cabernet-sauvignon": "object-[50%_70%]",
  "los-durmientes-malbec": "object-[50%_63%]",
  "cordero-con-piel-de-lobo": "object-[50%_64%]",
  "pasta-de-ajo": "object-[50%_78%] scale-[1.08] group-hover:scale-[1.12]",
  "pasta-de-aceitunas-negras":
    "object-[50%_78%] scale-[1.05] group-hover:scale-[1.09]",
  "cherry-asado-en-oliva":
    "object-[50%_77%] scale-[1.1] group-hover:scale-[1.14]",
  "ajos-asados-en-aceite":
    "object-[50%_88%] scale-[1.08] group-hover:scale-[1.12]",
  "pesto-de-albahaca":
    "object-[50%_70%] scale-[1.08] group-hover:scale-[1.12]",
  "salsa-mostaza-ahumada":
    "object-[50%_60%] scale-[1.06] group-hover:scale-[1.1]",
  "berenjenas-en-escabeche":
    "object-[50%_62%] scale-[1.06] group-hover:scale-[1.1]",
  "porotos-en-escabeche":
    "object-[50%_77%] scale-[1.04] group-hover:scale-[1.08]",
  "salsa-teriyaki": "object-[50%_60%] scale-[1.1] group-hover:scale-[1.14]",
  "cerezas-al-marrasquino":
    "object-[50%_82%] scale-[1.04] group-hover:scale-[1.08]",
};

function TarjetaProducto({ producto }: { producto: Producto }) {
  const sinPrecio = producto.precio === null;
  const whatsappUrl = linkWhatsApp(
    sinPrecio
      ? `Hola Gouda! Me interesa: ${producto.nombre}. ¿Tienen disponibilidad? ¿A qué precio lo tienen?`
      : `Hola Gouda! Me interesa: ${producto.nombre} (${formatPrecio(
          producto.precio as number,
        )}${producto.unidad ? ` ${producto.unidad}` : ""}). ¿Tienen stock?`,
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/5 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative overflow-hidden">
        <img
          src={producto.imagen}
          alt={producto.alt}
          loading="lazy"
          className={`h-44 w-full object-cover transition-transform duration-500 ${
            sinPrecio ? "grayscale" : ""
          } ${ENCUADRE_IMAGEN[producto.id] ?? "group-hover:scale-105"}`}
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[0.6rem] font-bold tracking-[0.14em] text-ink uppercase backdrop-blur-sm">
          {labelCategoria(producto.categoria)}
        </span>
        {producto.destacado && (
          <span
            className="absolute top-3 right-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink text-white"
            title="Destacado de la casa"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            <span className="sr-only">Producto destacado</span>
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg leading-snug font-semibold">
          {producto.nombre}
        </h3>
        {producto.detalle && (
          <p className="mt-1 text-[0.65rem] font-semibold tracking-[0.16em] text-mid uppercase">
            {producto.detalle}
          </p>
        )}
        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-mid">
          {producto.descripcion}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          {sinPrecio ? (
            <span className="inline-flex rounded-full bg-neutral-200 px-3 py-1.5 text-xs font-semibold tracking-wide text-neutral-500 uppercase">
              Próximamente
            </span>
          ) : (
            <p className="leading-none">
              <span className="font-display text-xl font-semibold">
                {formatPrecio(producto.precio as number)}
              </span>
              {producto.unidad && (
                <span className="text-sm font-medium text-mid">
                  {" "}
                  {producto.unidad}
                </span>
              )}
            </p>
          )}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${
              sinPrecio ? "Consultar" : "Pedir"
            } ${producto.nombre} por WhatsApp`}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden />
            {sinPrecio ? "Consultar" : "Pedir"}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Catalogo() {
  const [filtro, setFiltro] = useState<Filtro>("todos");

  const visibles =
    filtro === "todos"
      ? PRODUCTOS
      : PRODUCTOS.filter((p) => p.categoria === filtro);

  return (
    <section id="productos" className="bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-[0.7rem] font-semibold tracking-[0.32em] text-mid uppercase">
              <span className="inline-block h-px w-10 bg-mid" aria-hidden />
              Catálogo
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">
              Productos
            </h2>
            <p className="mt-4 leading-relaxed text-mid">
              Una selección corta y cuidada: preferimos tener lo mejor de
              cada cosa. Precios de referencia — confirmá disponibilidad y
              precio final por WhatsApp.
            </p>
          </div>
          <p className="text-sm font-medium text-mid" aria-live="polite">
            {visibles.length}{" "}
            {visibles.length === 1 ? "producto" : "productos"}
          </p>
        </div>

        {/* Filtros rápidos */}
        <div
          className="-mx-4 mt-9 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
          role="tablist"
          aria-label="Filtrar productos por categoría"
        >
          {FILTROS.map((f) => {
            const activo = filtro === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={activo}
                onClick={() => setFiltro(f.id)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                  activo
                    ? "bg-ink text-white"
                    : "border border-ink/15 bg-white text-charcoal hover:border-ink/40"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Grilla de productos */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibles.map((producto) => (
            <TarjetaProducto key={producto.id} producto={producto} />
          ))}
        </div>
      </div>
    </section>
  );
}
