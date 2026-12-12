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

export const WHATSAPP_NUMERO = "542615742512" ; // ← CAMBIAR por el número real

export const DATOS_LOCAL = {
  nombre: "GOUDA",
  slogan: "Fiambres y Delicias Gourmet",
  telefonoDisplay: "+54 9 261 5742512",
  email: "gouda.mza@gmail.com",
  instagramHandle: "@gouda.mza",
  instagramUrl: "https://www.instagram.com/gouda.mza",
  direccion: "Ing. Krause y 21 de Julio",
  localidad: "Lujan - Mendoza",
  // Texto de búsqueda para el mapa de Google Maps
  mapaQuery: "Ing. Krause y 21 de Julio - Lujan Mendoza",
  horarios: [
    { dias: "Lunes a sábado", hora: "9:00 a 14:00 hs y 17:00 a 22:00 hs" },
    { dias: "Domingos", hora: "Cerrado" },
  ],
};

/** Arma un link de WhatsApp con el mensaje pre-cargado. */
export function linkWhatsApp(mensaje: string): string {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}

/** Formatea un precio en pesos argentinos: 32500 → "$32.500" */
export function formatPrecio(precio: number): string {
  return `$${precio.toLocaleString("es-AR")}`;
}

/* ── Categorías ─────────────────────────────────────────────── */

export type CategoriaId =
  | "quesos"
  | "fiambres"
  | "encurtidos"
  | "conservas"
  | "vinos";

export interface Categoria {
  id: CategoriaId;
  label: string;
}

export const CATEGORIAS: Categoria[] = [
  { id: "quesos", label: "Quesos" },
  { id: "fiambres", label: "Fiambres y Embutidos" },
  { id: "encurtidos", label: "Encurtidos" },
  { id: "conservas", label: "Conservas y Salsas" },
  { id: "vinos", label: "Vinos" },
];

export const labelCategoria = (id: CategoriaId): string =>
  CATEGORIAS.find((c) => c.id === id)?.label ?? id;

/* ── Picadas ────────────────────────────────────────────────── */

export interface Picada {
  id: string;
  nombre: string;
  personas: string;
  descripcion: string;
  detalle?: string;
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
      "Queso Pategrás y Queso Tybo",
      "Jamón crudo y Jamón cocido",
      "Bondiola y Mortadela",
      "Salame y Aceitunas",
      "Queso Azul",
    ],
    precio: 35800,
    imagen: "/img/picada-chica.jpg",
    alt: "Tabla de quesos y fiambres para dos personas",
  },
  {
    id: "picada-mediana",
    nombre: "Picada Mediana",
    personas: "Para 4 personas",
    descripcion:
      "Nuestra tabla insignia: variedad generosa de quesos y fiambres para compartir.",
    incluye: [
      "Queso Pategrás",
      "Queso Tybo y Bondiola",
      "Jamón crudo y Jamón cocido",
      "Mortadela, Salame y Aceitunas",
      "Queso Azul",
    ],
    precio: 64400,
    imagen: "/img/picada-mediana.jpg",
    alt: "Tabla grande de quesos y fiambres",
    destacada: true,
  },
  {
    id: "picada-grande",
    nombre: "Picada Grande",
    personas: "Para 6 personas",
    descripcion:
      "Para juntadas numerosas: lo mejor del mostrador en una sola tabla.",
    incluye: [
      "Queso Tybo",
      "Queso Pategrás, Bondiola y Mortadela",
      "Jamón crudo y Jamón cocido",
      "Salame y Aceitunas",
      "Queso Azul",
    ],
    precio: 90200,
    imagen: "/img/picada-grande.jpg",
    alt: "Picada completa con quesos, fiambres y acompañamientos",
  },
  {
    id: "picada-20-personas",
    nombre: "Picada para 20 personas",
    personas: "Para 20 personas",
    descripcion:
      "Nuestra tabla más grande: quesos, fiambres y acompañamientos para compartir en grupo.",
    detalle: "Incluye tabla de madera",
    incluye: [
      "Queso Pategrás",
      "Queso Tybo",
      "Queso Azul",
      "Jamón cocido",
      "Bondiola",
      "Mortadela bocha",
      "Salame tipo Milán",
      "Salamín picado fino",
      "Tomates Cherry",
      "Aceitunas",
      "Pan",
    ],
    precio: 146000,
    imagen: "/img/picada-20-personas.jpeg",
    alt: "Picada para 20 personas con quesos, fiambres y acompañamientos",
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
  /**
   * Precio en ARS. `null` = sin precio aún (p. ej. "Próximamente"),
   * sin signo $ en pantalla.
   */
  precio: number | null;
  /**
   * Sufijo de precio en pantalla: "/ kg" para quesos, fiambres y
   * encurtidos; "" para conservas y vinos (precio sin unidad).
   */
  unidad: string;
  imagen: string;
  alt: string;
  destacado?: boolean;
}

export const PRODUCTOS: Producto[] = [
  // ── Quesos ──
  {
    id: "queso-barra-prato",
    nombre: "Queso Barra Prato",
    categoria: "quesos",
    descripcion:
      "Clásico de barra, suave y versátil para feteados y sándwiches.",
    detalle: "Pasta semidura",
    precio: 20000,
    unidad: "/ kg",
    imagen: "/img/queso-barra-prato.jpg",
    alt: "Tabla con fetas de quesos duros y semiduros recién cortados",
  },
  {
    id: "queso-cheddar",
    nombre: "Queso Cheddar",
    categoria: "quesos",
    descripcion:
      "Sabor intenso y color anaranjado. Ideal para fundir y gratinar.",
    detalle: "Pasta dura",
    precio: 23000,
    unidad: "/ kg",
    imagen: "/img/queso-cheddar.jpg",
    alt: "Tabla de quesos con fetas anaranjadas de cheddar al centro",
  },
  {
    id: "queso-gouda",
    nombre: "Queso Gouda",
    categoria: "quesos",
    descripcion:
      "Pasta semidura, sabor dulce y notas de caramelo. El clásico de la casa.",
    detalle: "Pasta semidura",
    precio: 28000,
    unidad: "/ kg",
    imagen: "/img/queso-gouda-cuna.jpg",
    alt: "Hormas de queso semiduro apiladas, una cortada a la vista",
    destacado: true,
  },
  {
    id: "queso-cremoso",
    nombre: "Queso Cremoso",
    categoria: "quesos",
    descripcion:
      "Pasta blanda y cremosa, el infaltable de todos los días.",
    detalle: "Pasta blanda",
    precio: 16000,
    unidad: "/ kg",
    imagen: "/img/queso-cremoso.jpg",
    alt: "Tabla de quesos y fiambres con queso cortado en cubos al centro",
  },
  {
    id: "queso-brie",
    nombre: "Queso Brie",
    categoria: "quesos",
    descripcion:
      "Corteza blanca aterciopelada y corazón cremoso. Perfecto con mermeladas.",
    detalle: "Pasta blanda",
    precio: null,
    unidad: "",
    imagen: "/img/queso-brie.jpg",
    alt: "Tabla de quesos con un trozo blanco y cremoso de pasta blanda al centro",
  },
  {
    id: "queso-reggianito",
    nombre: "Queso Reggianito",
    categoria: "quesos",
    descripcion:
      "Madurado e intenso, con ese toque salado inconfundible.",
    detalle: "Madurado",
    precio: 29000,
    unidad: "/ kg",
    imagen: "/img/queso-reggianito.jpg",
    alt: "Rueda grande de queso duro siendo cortada por un maestro quesero",
  },
  {
    id: "queso-azul",
    nombre: "Queso Azul",
    categoria: "quesos",
    descripcion:
      "Cremoso y picante, con las vetas azules propias de su maduración.",
    detalle: "Pasta semiblanda",
    precio: 28000,
    unidad: "/ kg",
    imagen: "/img/queso-azul.jpg",
    alt: "Quesos madurando en cava, con vetas azules en primer plano",
  },
  {
    id: "queso-pategras",
    nombre: "Queso Pategrás",
    categoria: "quesos",
    descripcion:
      "Pasta semidura de sabor suave y dulzón, típica de las buenas picadas.",
    detalle: "Pasta semidura",
    precio: 30000,
    unidad: "/ kg",
    imagen: "/img/queso-pategras.jpg",
    alt: "Tabla de quesos con fetas triangulares de queso semiduro amarillo",
  },

  // ── Fiambres y embutidos ──
  {
    id: "jamon-crudo",
    nombre: "Jamón Crudo",
    categoria: "fiambres",
    descripcion:
      "Curado lento, fetas finísimas cortadas al momento en la cuchilla.",
    detalle: "Curado",
    precio: 80000,
    unidad: "/ kg",
    imagen: "/img/jamon-crudo-fetas.jpg",
    alt: "Fetas de jamón crudo servidas en un plato con melón y hojas frescas",
    destacado: true,
  },
  {
    id: "jamon-cocido",
    nombre: "Jamón Cocido",
    categoria: "fiambres",
    descripcion: "Suave y delicado, feteado al momento para cada pedido.",
    detalle: "Cocido",
    precio: 24000,
    unidad: "/ kg",
    imagen: "/img/jamon-crudo.jpg",
    alt: "Fetas de jamón envasadas al vacío",
  },
  {
    id: "lomo-finas-hierbas",
    nombre: "Lomo de Cerdo con Finas Hierbas",
    categoria: "fiambres",
    descripcion:
      "Lomo de cerdo con finas hierbas, aromático y de sabor delicado.",
    detalle: "Con finas hierbas",
    precio: 45000,
    unidad: "/ kg",
    imagen: "/img/lomo-fetas.jpg",
    alt: "Corte de un lomo curado al momento en la fiambrera",
  },
  {
    id: "salamin",
    nombre: "Salamín Picado Fino / Picado Grueso",
    categoria: "fiambres",
    descripcion:
      "Salamín en versión picado fino o picado grueso, como más te guste.",
    detalle: "Picado fino o grueso",
    precio: 49000,
    unidad: "/ kg",
    imagen: "/img/salamin-fetas.jpg",
    alt: "Rebanadas de salame servidas sobre una tabla de quesos y fiambres",
  },
  {
    id: "bondiola",
    nombre: "Bondiola",
    categoria: "fiambres",
    descripcion:
      "Curado con especias y un punto justo de sal. Para picadas generosas.",
    detalle: "Curado",
    precio: 35000,
    unidad: "/ kg",
    imagen: "/img/bondiola-fetas.jpg",
    alt: "Tabla de fiambres con carne de cerdo curada en rebanadas al centro",
  },
  {
    id: "salame-cantimpalo",
    nombre: "Salame Tipo Cantimpalo",
    categoria: "fiambres",
    descripcion: "El salame curado clásico de las picadas de siempre.",
    detalle: "Salame curado",
    precio: 29000,
    unidad: "/ kg",
    imagen: "/img/salame-cantimpalo.jpg",
    alt: "Manos cortando salame curado al momento en la fiambrera",
  },
  {
    id: "salame-peperoni",
    nombre: "Salame Tipo Peperoni",
    categoria: "fiambres",
    descripcion:
      "De sabor más intenso, ideal para picadas y pizzas al horno.",
    detalle: "Salame curado",
    precio: 38000,
    unidad: "/ kg",
    imagen: "/img/peperoni-fetas.jpg",
    alt: "Rebanadas de salame tipo peperoni sobre una tabla de fiambres",
  },
  {
    id: "salame-milan",
    nombre: "Salame Tipo Milán",
    categoria: "fiambres",
    descripcion: "Curado suave y parejo, un clásico infaltable de la tabla.",
    detalle: "Salame curado",
    precio: 20000,
    unidad: "/ kg",
    imagen: "/img/salame-milan.jpg",
    alt: "Tabla de quesos y fiambres con rebanadas de salame",
  },
  {
    id: "mortadela",
    nombre: "Mortadela",
    categoria: "fiambres",
    descripcion: "Embutido cocido de sabor suave, en fetas generosas.",
    detalle: "Embutido cocido",
    precio: 18000,
    unidad: "/ kg",
    imagen: "/img/mortadela.jpg",
    alt: "Tabla de fiambres con embutidos en rebanadas y quesos",
  },
  {
    id: "salchichon-primavera",
    nombre: "Salchichón Primavera",
    categoria: "fiambres",
    descripcion: "Embutido estilo primavera, suave y fresco para picar.",
    detalle: "Embutido",
    precio: 18000,
    unidad: "/ kg",
    imagen: "/img/salchichon-primavera.jpg",
    alt: "Tabla de picada con embutidos en rebanadas y quesos",
  },

  // ── Encurtidos ──
  {
    id: "aceitunas-verdes",
    nombre: "Aceitunas Verdes",
    categoria: "encurtidos",
    descripcion:
      "Verdes, crocantes y aliñadas. Se venden por peso, como siempre.",
    detalle: "Por peso",
    precio: 15000,
    unidad: "/ kg",
    imagen: "/img/aceitunas.jpg",
    alt: "Frasco grande de aceitunas verdes en aceite",
    destacado: true,
  },
  {
    id: "aceitunas-negras",
    nombre: "Aceitunas Negras",
    categoria: "encurtidos",
    descripcion: "Negras y carnosas, listas para picar o acompañar la tabla.",
    detalle: "Por peso",
    precio: 19000,
    unidad: "/ kg",
    imagen: "/img/aceitunas-negras.jpg",
    alt: "Frascos de conservas con aceitunas y encurtidos en escabeche",
  },

  // ── Conservas y salsas ──
  {
    id: "pasta-de-ajo",
    nombre: "Pasta de Ajo (80g)",
    categoria: "conservas",
    descripcion:
      "Pasta de ajo lista para dar sabor a salsas, carnes y tostadas.",
    detalle: "80 g",
    precio: 4500,
    unidad: "",
    imagen: "/img/pasta-de-ajo.jpg",
    alt: "Frasco de conserva artesanal con piezas en aceite",
  },
  {
    id: "pasta-de-aceitunas-negras",
    nombre: "Pasta de Aceitunas Negras (300g)",
    categoria: "conservas",
    descripcion:
      "Pasta de aceitunas negras para untar, en bruschettas y pastas.",
    detalle: "300 g",
    precio: 6800,
    unidad: "",
    imagen: "/img/pasta-de-aceitunas-negras.jpg",
    alt: "Frasco de aceitunas en aceite, base de la pasta de aceitunas negras",
  },
  {
    id: "cherry-asado-en-oliva",
    nombre: "Cherry Asado en Oliva (350g)",
    categoria: "conservas",
    descripcion:
      "Tomates cherry asados en oliva, ideales para ensaladas y tablas.",
    detalle: "350 g",
    precio: 7200,
    unidad: "",
    imagen: "/img/cherry-asado.jpg",
    alt: "Frascos de conservas artesanales en aceite con tapa roja",
  },
  {
    id: "ajos-asados-en-aceite",
    nombre: "Ajos Asados en Aceite",
    categoria: "conservas",
    descripcion:
      "Ajos asados en aceite, suaves: para untar y acompañar carnes.",
    detalle: "",
    precio: 7500,
    unidad: "",
    imagen: "/img/ajos-asados.jpg",
    alt: "Frasco de conserva artesanal con piezas pálidas en aceite",
  },
  {
    id: "pesto-de-albahaca",
    nombre: "Pesto de Albahaca (230g)",
    categoria: "conservas",
    descripcion: "Pesto de albahaca para pastas, bruschettas y ensaladas.",
    detalle: "230 g",
    precio: 7000,
    unidad: "",
    imagen: "/img/pesto-albahaca.jpg",
    alt: "Frascos de conservas artesanales, uno con preparación verde oscura",
  },
  {
    id: "salsa-mostaza-ahumada",
    nombre: "Salsa de Mostaza Ahumada (250g)",
    categoria: "conservas",
    descripcion:
      "Mostaza ahumada para carnes, sándwiches y aderezos de la casa.",
    detalle: "250 g",
    precio: 4500,
    unidad: "",
    imagen: "/img/salsa-mostaza.jpg",
    alt: "Frascos de salsa y conservas artesanales en vidrio",
  },
  {
    id: "berenjenas-en-escabeche",
    nombre: "Berenjenas en Escabeche (640g)",
    categoria: "conservas",
    descripcion:
      "Berenjenas en escabeche con oliva, como las de la abuela.",
    detalle: "640 g",
    precio: 12000,
    unidad: "",
    imagen: "/img/berenjenas-escabeche.jpg",
    alt: "Frascos de berenjenas y verduras en escabeche",
  },
  {
    id: "porotos-en-escabeche",
    nombre: "Porotos en Escabeche (200g)",
    categoria: "conservas",
    descripcion: "Porotos en escabeche, un clásico para acompañar la picada.",
    detalle: "200 g",
    precio: 6500,
    unidad: "",
    imagen: "/img/porotos-escabeche.jpg",
    alt: "Frasco de conserva con piezas redondas en aceite",
  },
  {
    id: "salsa-teriyaki",
    nombre: "Salsa Teriyaki (250ml)",
    categoria: "conservas",
    descripcion: "Salsa teriyaki para carnes, pollo y salteados.",
    detalle: "250 ml",
    precio: 5000,
    unidad: "",
    imagen: "/img/salsa-teriyaki.jpg",
    alt: "Frascos de conservas con salsas artesanales oscuras",
  },
  {
    id: "cerezas-al-marrasquino",
    nombre: "Cerezas al Marrasquino (300g)",
    categoria: "conservas",
    descripcion: "Cerezas al marrasquino para postres, cócteles y repostería.",
    detalle: "300 g",
    precio: 9000,
    unidad: "",
    imagen: "/img/cerezas-marrasquino.jpg",
    alt: "Frascos de conservas con frutas en almíbar y tapa roja",
  },

  // ── Vinos ──
  {
    id: "ruca-malen-capitulo-dos-cabernet-franc",
    nombre: "Ruca Malen Capítulo Dos Cabernet Franc",
    categoria: "vinos",
    descripcion:
      "Fresco y especiado, con nota de pimiento dulce. Marida de maravillas con el salame.",
    detalle: "Cabernet Franc",
    precio: 23000,
    unidad: "",
    imagen: "/img/vino-cabernet-franc.jpg",
    alt: "Vino tinto cayendo en una copa",
  },
  {
    id: "nieto-senetiner-don-nicanor-blend",
    nombre: "Nieto Senetiner Don Nicanor Blend",
    categoria: "vinos",
    descripcion:
      "Blend de tintos, redondo y equilibrado. Para carnes y picadas.",
    detalle: "Blend",
    precio: 26000,
    unidad: "",
    imagen: "/img/vino-blend.jpg",
    alt: "Botellas de vino guardadas en una cava",
  },
  {
    id: "don-nicanor-malbec",
    nombre: "Don Nicanor Malbec",
    categoria: "vinos",
    descripcion:
      "Fruta negra madura y taninos redondos. El socio ideal de la picada.",
    detalle: "Malbec",
    precio: 26000,
    unidad: "",
    imagen: "/img/vino-don-nicanor-malbec.jpg",
    alt: "Vino tinto siendo servido en una copa",
    destacado: true,
  },
  {
    id: "nieto-senetiner-emilia-cabernet-sauvignon",
    nombre: "Nieto Senetiner Emilia Cabernet Sauvignon",
    categoria: "vinos",
    descripcion:
      "Cabernet Sauvignon clásico y estructurado, de buen cuerpo.",
    detalle: "Cabernet Sauvignon",
    precio: 14000,
    unidad: "",
    imagen: "/img/vino-emilia.jpg",
    alt: "Cava amplia con botellas de vino de guarda",
  },
  {
    id: "los-durmientes-malbec",
    nombre: "Los Durmientes Malbec",
    categoria: "vinos",
    descripcion:
      "Malbec de fruta madura y paso amable, para todos los días.",
    detalle: "Malbec",
    precio: 14000,
    unidad: "",
    imagen: "/img/vino-los-durmientes.jpg",
    alt: "Botellas de vino guardadas en estanterías de bodega",
  },
  {
    id: "cordero-con-piel-de-lobo",
    nombre: "Cordero con Piel de Lobo",
    categoria: "vinos",
    descripcion: "Ideal para acompañar carnes asadas y picadas.",
    detalle: "",
    precio: 7200,
    unidad: "",
    imagen: "/img/vino-cordero.jpg",
    alt: "Vino tinto servido en copas",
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
    imagen: "/img/mostrador.jpeg",
    alt: "Interior del local Gouda con el mostrador y el logo en la pared",
    caption: "Nuestro local",
  },
  {
    imagen: "/img/detalle-picada.jpg",
    alt: "Detalle de una picada con quesos y embutidos",
    caption: "Tablas armadas en el mostrador",
  },
  {
    imagen: "/img/picada-grande.jpg",
    alt: "Picada grande lista para compartir",
    caption: "La Grande, lista para la juntada",
  },
];
