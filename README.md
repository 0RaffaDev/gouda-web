# Gouda · Fiambrería y Almacén Gourmet

Landing page y catálogo web de **Gouda**, fiambrería y almacén gourmet.
Diseño minimalista en escala de grises, 100% responsive (mobile-first) y
pensado para recibir clientes desde Instagram o WhatsApp.

## Stack

- React + Vite + TypeScript
- Tailwind CSS v4
- lucide-react (íconos)
- Fuentes: Playfair Display (títulos) e Inter (textos), vía Google Fonts

## Cómo correrlo

```bash
npm install
npm run dev      # desarrollo → http://localhost:5173
npm run build    # build de producción en /dist
npm run preview  # vista previa del build
```

## Editar el contenido (lo más importante)

Todo el contenido editable está en **`src/data/productos.ts`**:

- `WHATSAPP_NUMERO` — número al que llegan todos los pedidos.
  ⚠️ Reemplazar el número de ejemplo por el número real del local
  (formato internacional sin `+`: ej. `5491123456789`).
- `DATOS_LOCAL` — dirección, localidad, horarios, Instagram, teléfono y
  la dirección que usa el mapa.
- `PICADAS` — las tres picadas (nombre, personas, qué incluye, precio).
- `PRODUCTOS` — el catálogo completo, agrupado por categoría.
- `GALERIA` — fotos de la sección "El Local".

Cada botón de WhatsApp (picadas, productos, botón flotante) arma el
mensaje automáticamente con el nombre del ítem elegido.

## Imágenes y logo

- Las fotos están en `public/img/` (hero, picadas, productos y galería).
  Para cambiar una foto, reemplazá el archivo manteniendo el nombre, o
  cambiala en `src/data/productos.ts`.
- El isologo oficial está en `public/img/logo-gouda.jpeg` (trazo blanco
  sobre fondo gris). De él se generó `public/img/logo-gouda.png` con
  fondo transparente: es el que se muestra como protagonista en el Hero
  y en el Footer, fundido sobre los fondos oscuros sin recuadro visible.
  El JPEG original se conserva intacto. La navbar usa solo el texto
  "GOUDA" para que se lea bien en tamaños chicos, y el favicon es
  `public/img/favicon-gouda.png` (logo blanco sobre negro mate).

## Estructura

```
src/
  data/productos.ts      ← datos editables (precios, productos, horarios…)
  components/
    Navbar.tsx           ← navegación fija + menú mobile
    Hero.tsx             ← portada con CTA a WhatsApp
    Picadas.tsx          ← tarjetas de picadas destacadas
    Catalogo.tsx         ← catálogo con filtros por categoría
    ElLocal.tsx          ← historia + galería (gris → color al hover)
    Ubicacion.tsx        ← dirección, horarios y mapa
    Footer.tsx           ← pie con logo, horarios e Instagram
    WhatsAppFloat.tsx    ← botón flotante de WhatsApp
  App.tsx
  index.css              ← paleta de grises y fuentes (Tailwind v4)
```

## Paleta de colores

Definida en `src/index.css` (`@theme`): negro mate `#111111`, gris
carbón `#1E1E1E`, gris medio `#737373`, gris claro `#F4F4F5` y blanco
`#FFFFFF`. Usos Tailwind: `bg-ink`, `bg-charcoal`, `text-mid`,
`bg-mist`, `bg-paper`, `font-display`.

## Notas

- Los precios son de referencia (pesos argentinos): el sitio aclara que
  se confirman por WhatsApp.
- Las fotos de productos/picadas provienen de Wikimedia Commons y se
  sirven localmente desde `public/img/`.
- El mapa usa el embed público de Google Maps (sin API key) en escala
  de grises.
