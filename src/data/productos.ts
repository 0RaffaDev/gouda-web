/**
 * ─────────────────────────────────────────────────────────────
 *  GOUDA · Datos del catálogo
 *  Editá TODO el contenido del sitio desde este archivo:
 *  número de WhatsApp, precios, productos, picadas, horarios…
 * ─────────────────────────────────────────────────────────────
 *
 *  ⚠️  WHATSAPP_NUMERO: reemplazá el número de ejemplo por el
 *      número real del local (formato internacional, sin "+" ni espacios:
 *      código de país + área + número. Ej.: "5491123456789").
 */

export const WHATSAPP_NUMERO = "5491123456789"; // ← CAMBIAR por el número real

export const DATOS_LOCAL = {
  nombre: "GOUDA",
  slogan: "Fiambres y Delicias Gourmet",
  telefonoDisplay: "+54 9 11 2345-6789",
  email: "hola@gouda.com.ar",
  instagramHandle: "@gouda.fiambreria",
  instagramUrl: "https://www.instagram.com/gouda.fiambreria",
  direccion: "Av. Directorio 1234",
  localidad: "Caballito · Buenos Aires",
  // Texto de búsqueda para el mapa de Google Maps
  mapaQuery: "Av. Directorio 1234, Caballito, Buenos Aires",
  horarios: [
    { dias: "Lunes a Viernes", hora: "9:00 a 20:30" },
    { dias: "Sábados", hora: "9:00 a 21:00" },
    { dias: "Domingos", hora: "10:00 a 14:00" },
  ],
};

/** Arma un link de WhatsApp con el mensaje pre-cargado. */
export function linkWhatsApp(mensaje: string): string {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}

/** Formatea un precio en pesos argentinos: 32500 → "$ 32.500" */
export function formatPrecio(precio: number): string {
  return `$ ${precio.toLocaleString("es-AR")}`;
}

/* ── Categorías ─────────────────────────────────────────────── */

export type CategoriaId = "quesos" | "fiambres" | "encurtidos" | "vinos";

export interface Categoria {
  id: CategoriaId;
  label: string;
}

export const CATEGORIAS: Categoria[] = [
  { id: "quesos", label: "Quesos" },
  { id: "fiambres", label: "Fiambres y Embutidos" },
  { id: "encurtidos", label: "Encurtidos" },
  { id: "vinos", label: "Vinos y Bebidas" },
];

export const labelCategoria = (id: CategoriaId): string =>
  CATEGORIAS.find((c) => c.id === id)?.label ?? id;

/* ── Picadas ────────────────────────────────────────────────── */

export interface Picada {
  id: string;
  nombre: string;
  personas: string;
  descripcion: string;
  incluye: string[];
  /** Precio de referencia en ARS. Los botones de WhatsApp incluyen el nombre. */
  precio: number;
  imagen: string;
  alt: string;
  destacada?: boolean;
}

export const PICADAS: Picada[] = [
  {
    id: "picada-chica",
    nombre: "Picada Chica",
    personas: "Para 2 personas",
    descripcion:
      "La compañera ideal para una noche de vinos y buena conversación.",
    incluye: [
      "Queso brie y gouda estacionado",
      "Jamón crudo serrano en fetas",
      "Aceitunas verdes y negras",
      "Pan de campo tostado",
    ],
    precio: 18500,
    imagen: "/img/picada-chica.jpg",
    alt: "Tabla de quesos y fiambres para dos personas",
  },
  {
    id: "picada-mediana",
    nombre: "Picada Mediana",
    personas: "Para 4 personas",
    descripcion:
      "Nuestra tabla insignia: variedad generosa de quesos, fiambres y dulces para compartir.",
    incluye: [
      "Brie, gouda, azul y pategrás",
      "Jamón crudo, salame de Colonia Caroya y bondiola",
      "Frutos secos, mermelada de higos y aceitunas",
      "Grisines, pan tostado y focaccia",
    ],
    precio: 32500,
    imagen: "/img/picada-mediana.jpg",
    alt: "Tabla grande de quesos y fiambres con frutas secas",
    destacada: true,
  },
  {
    id: "picada-grande",
    nombre: "Picada Grande",
    personas: "Para 6 personas",
    descripcion:
      "Para juntadas numerosas: lo mejor del mostrador en una sola tabla.",
    incluye: [
      "Selección de 5 quesos estacionados",
      "Jamón crudo, coppa, salame y mortadela",
      "Encurtidos de la casa y antipasto",
      "Pan casero, focaccia y grisines",
    ],
    precio: 46500,
    imagen: "/img/picada-grande.jpg",
    alt: "Picada completa con quesos, fiambres y acompañamientos",
  },
];

/* ── Catálogo de productos ──────────────────────────────────── */

export interface Producto {
  id: string;
  nombre: string;
  categoria: CategoriaId;
  descripcion: string;
  /** Origen / presentación / añada — se muestra en mayúsculas bajo el nombre. */
  detalle: string;
  /** Precio de referencia en ARS. */
  precio: number;
  unidad: string;
  imagen: string;
  alt: string;
  destacado?: boolean;
}

export const PRODUCTOS: Producto[] = [
  // ── Quesos ──
  {
    id: "queso-gouda",
    nombre: "Queso Gouda estacionado",
    categoria: "quesos",
    descripcion:
      "Pasta semidura, sabor dulce y notas de caramelo. El clásico de la casa.",
    detalle: "Holanda · Horma",
    precio: 28900,
    unidad: "por kg",
    imagen: "/img/queso-gouda.jpg",
    alt: "Hormas de queso estacionado",
    destacado: true,
  },
  {
    id: "queso-brie",
    nombre: "Brie de campo",
    categoria: "quesos",
    descripcion:
      "Corteza blanca aterciopelada y corazón cremoso. Perfecto con mermeladas.",
    detalle: "Rueda · 500 g",
    precio: 15700,
    unidad: "por pieza",
    imagen: "/img/queso-rueda.jpg",
    alt: "Queso de rueda siendo cortado por un maestro quesero",
  },
  {
    id: "queso-reggianito",
    nombre: "Reggianito reserva",
    categoria: "quesos",
    descripcion:
      "Madurado 12 meses. Intenso, cristalino y con ese toque salado inconfundible.",
    detalle: "Madurado · Horma",
    precio: 34200,
    unidad: "por kg",
    imagen: "/img/queso-madurado.jpg",
    alt: "Quesos madurando en cava",
  },
  {
    id: "queso-tabla",
    nombre: "Queso azul y pategrás",
    categoria: "quesos",
    descripcion:
      "El dúo infaltable de toda picada: cremosidad picante y dulzor suave.",
    detalle: "Selección del mostrador",
    precio: 22400,
    unidad: "por kg",
    imagen: "/img/queso-tabla.jpg",
    alt: "Detalle de una tabla de quesos con fiambres",
  },

  // ── Fiambres y embutidos ──
  {
    id: "jamon-crudo-serrano",
    nombre: "Jamón crudo serrano",
    categoria: "fiambres",
    descripcion:
      "Curado lento, fetas finísimas cortadas al momento en la cuchilla.",
    detalle: "12 meses de curado",
    precio: 68500,
    unidad: "por kg",
    imagen: "/img/jamon-crudo.jpg",
    alt: "Fetas de jamón crudo serrano envasadas al vacío",
    destacado: true,
  },
  {
    id: "salame-colonia",
    nombre: "Salame de Colonia Caroya",
    categoria: "fiambres",
    descripcion:
      "Receta familiar, ahumado suave y pimienta justa. Orgullo cordobés.",
    detalle: "Caroya · Córdoba",
    precio: 39800,
    unidad: "por kg",
    imagen: "/img/salame.jpg",
    alt: "Manos cortando fiambre al momento en la cuchilla",
  },
  {
    id: "jamon-prosciutto",
    nombre: "Prosciutto tipo Parma",
    categoria: "fiambres",
    descripcion:
      "Dulce y delicado, con su grasa veteada derritiéndose en cada bocado.",
    detalle: "Feteado a pedido",
    precio: 72400,
    unidad: "por kg",
    imagen: "/img/jamon-fetas.jpg",
    alt: "Jamón crudo tipo Parma en fetas sobre fondo oscuro",
  },
  {
    id: "bondiola-coppa",
    nombre: "Bondiola y coppa serrana",
    categoria: "fiambres",
    descripcion:
      "Curación artesanal con especias y un punto justo de sal. Para picadas generosas.",
    detalle: "Elaboración propia",
    precio: 45200,
    unidad: "por kg",
    imagen: "/img/fiambre-plato.jpg",
    alt: "Plato de fiambres serranos",
  },

  // ── Encurtidos ──
  {
    id: "aceitunas-verdes-negras",
    nombre: "Aceitunas verdes y negras",
    categoria: "encurtidos",
    descripcion:
      "Al natural y aliñadas en oliva. Se venden por peso, como siempre.",
    detalle: "Frasco de vidrio · Mendocinas",
    precio: 9800,
    unidad: "por kg",
    imagen: "/img/aceitunas.jpg",
    alt: "Frasco grande de aceitunas verdes y negras en aceite",
    destacado: true,
  },
  {
    id: "pepinillos",
    nombre: "Pepinillos agridulces",
    categoria: "encurtidos",
    descripcion:
      "Crocantes, con el equilibrio justo entre vinagre y azúcar. Adictivos.",
    detalle: "Frasco · 450 g",
    precio: 6400,
    unidad: "por frasco",
    imagen: "/img/pepinillos.jpg",
    alt: "Frasco de pepinillos en vinagre",
  },
  {
    id: "antipasto-casa",
    nombre: "Antipasto de la casa",
    categoria: "encurtidos",
    descripcion:
      "Berenjenas, morrones y cebollas en escabeche con oliva. La receta de la abuela.",
    detalle: "Elaboración propia · 500 g",
    precio: 7200,
    unidad: "por frasco",
    imagen: "/img/antipasto.jpg",
    alt: "Frascos de encurtidos artesanales",
  },
  {
    id: "mix-encurtidos",
    nombre: "Mix de encurtidos",
    categoria: "encurtidos",
    descripcion:
      "Aceitunas, cebollitas, ajíes y pepinillos en un solo frasco generoso.",
    detalle: "Frasco · 680 g",
    precio: 8900,
    unidad: "por frasco",
    imagen: "/img/encurtido-frascos.jpg",
    alt: "Frascos con variedad de encurtidos caseros",
  },

  // ── Vinos y bebidas ──
  {
    id: "malbec-reserva",
    nombre: "Malbec Reserva",
    categoria: "vinos",
    descripcion:
      "Fruta negra madura y taninos redondos. El socio ideal de la picada mediana.",
    detalle: "Valle de Uco · 750 ml",
    precio: 18900,
    unidad: "por botella",
    imagen: "/img/vino-malbec.jpg",
    alt: "Vino tinto siendo servido en una copa",
    destacado: true,
  },
  {
    id: "cabernet-franc",
    nombre: "Cabernet Franc",
    categoria: "vinos",
    descripcion:
      "Fresco y especiado, con nota de pimiento dulce. Marida de maravillas con el salame.",
    detalle: "Luján de Cuyo · 750 ml",
    precio: 16400,
    unidad: "por botella",
    imagen: "/img/vino-tinto.jpg",
    alt: "Vino tinto cayendo en una copa",
  },
  {
    id: "espumante-bodega",
    nombre: "Espumante Brut Nature",
    categoria: "vinos",
    descripcion:
      "Burbuja fina y persistente para brindar antes, durante y después de la picada.",
    detalle: "Pinot Noir · 750 ml",
    precio: 21500,
    unidad: "por botella",
    imagen: "/img/vino-bodega.jpg",
    alt: "Botellas de espumante guardadas en cava",
  },
  {
    id: "vino-guarda",
    nombre: "Selección de vinos de guarda",
    categoria: "vinos",
    descripcion:
      "Etiquetas elegidas de pequeñas bodegas. Preguntanos por añadas disponibles.",
    detalle: "Bodegas boutique",
    precio: 24800,
    unidad: "por botella",
    imagen: "/img/vino-cava.jpg",
    alt: "Cava con botellas de vino de guarda",
  },
];

/* ── Galería "El Local" ─────────────────────────────────────── */

export interface FotoGaleria {
  imagen: string;
  alt: string;
  caption: string;
}

export const GALERIA: FotoGaleria[] = [
  {
    imagen: "/img/detalle-picada.jpg",
    alt: "Detalle de una picada con quesos y embutidos",
    caption: "Tablas armadas en el mostrador",
  },
  {
    imagen: "/img/queso-madurado.jpg",
    alt: "Quesos estacionando en la cava",
    caption: "La cava de estacionamiento",
  },
  {
    imagen: "/img/salame.jpg",
    alt: "Corte de fiambre al momento en la cuchilla",
    caption: "Corte al momento, como debe ser",
  },
  {
    imagen: "/img/vino-malbec.jpg",
    alt: "Vino tinto servido en copa",
    caption: "Maridajes para cada picada",
  },
  {
    imagen: "/img/aceitunas.jpg",
    alt: "Frasco de aceitunas del almacén",
    caption: "Encurtidos por peso",
  },
  {
    imagen: "/img/picada-grande.jpg",
    alt: "Picada grande lista para compartir",
    caption: "La Grande, lista para la juntada",
  },
];
