/* =========================================================================
   CROMCHIS · CATÁLOGO NAVIDEÑO (Diciembre 2026)
   -------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para cambiar el menú.
   Datos tomados del catálogo oficial en PDF (Drive).

   Cada producto tiene:
     id        → identificador único (sin espacios ni acentos)
     name      → nombre que se ve en la tarjeta y en el pedido de WhatsApp
     category  → debe coincidir con un "id" de CATEGORIES (abajo)
     desc      → descripción corta
     price     → precio (número; usa punto para decimales: 3.5)
     img       → ruta de la foto (deja "" para mostrar un fondo de marca)
     tag       → etiqueta opcional ("Favorito", "Nuevo"…). Deja "" para ninguna
     flavors   → opcional: lista de sabores; el cliente elige uno al agregar
     available → true / false  (false = se muestra "Agotado")
   ========================================================================= */

const CURRENCY = {
  symbol: "€",
  position: "after",   // "before" → $3.50 · "after" → 3,50 €
  decimalSep: ",",
  decimals: 2,
};

// Sabores de galleta que se repiten en varios productos
const SABORES_GALLETA = [
  "Crumble de manzana",
  "Turrón, almendra y chocolate blanco de avellana",
  "S'mores",
  "Chocochips",
];

const CATEGORIES = [
  { id: "all",          label: "Todo" },
  { id: "regalar",      label: "Para regalar 🎁" },
  { id: "cuchareables", label: "Cuchareables 🥄" },
  { id: "panettones",   label: "Panettones" },
  { id: "latas",        label: "Latas de Navidad" },
];

const PRODUCTS = [
  // ---------- PARA REGALAR ----------
  {
    id: "casa-navidena",
    name: "Casa Navideña",
    category: "regalar",
    desc: "Una casita dulce navideña de 100 g, llena de 20 mini galletas.",
    price: 3,
    img: "assets/img/catalogo/casa-navidena.webp",
    tag: "",
    available: true,
  },
  {
    id: "mini-panettone",
    name: "Mini Panettone",
    category: "regalar",
    desc: "Porción individual de 100 g, llena de sabor. Pensado para regalar.",
    price: 3.5,
    img: "assets/img/catalogo/mini-panettone.webp",
    tag: "",
    flavors: ["Frutas confitadas", "Chispas de chocolate"],
    available: true,
  },
  {
    id: "mini-brownietone",
    name: "Mini Brownietone",
    category: "regalar",
    desc: "Fusión de brownie y panettone de 100 g con nueces, naranjas confitadas y chispas de chocolate. Bañado de Nutella y mix de toppings.",
    price: 3.5,
    img: "assets/img/catalogo/mini-brownietone.webp",
    tag: "Favorito",
    available: true,
  },
  {
    id: "cajita-navidena",
    name: "Cajita Navideña",
    category: "regalar",
    desc: "Caja temática con tarjeta navideña y 1 galleta rellena de 110 g a elegir.",
    price: 4.5,
    img: "assets/img/catalogo/cajita-navidena.webp",
    tag: "",
    flavors: SABORES_GALLETA,
    available: true,
  },
  {
    id: "cromchis-mini-box",
    name: "Cromchis Mini Box",
    category: "regalar",
    desc: "Caja navideña con 50 mini galletas y tarjeta de dedicatoria.",
    price: 6,
    img: "assets/img/catalogo/cromchis-mini-box.webp",
    tag: "",
    available: true,
  },
  {
    id: "duo-navideno",
    name: "Dúo Navideño Cromchis",
    category: "regalar",
    desc: "Caja temática con tarjeta y 2 galletas grandes rellenas de 110 g. Escribe tus 2 sabores en la nota del pedido.",
    price: 6.5,
    img: "assets/img/catalogo/duo-navideno.webp",
    tag: "",
    available: true,
  },

  // ---------- CUCHAREABLES ----------
  {
    id: "cromchis-cuchareable",
    name: "Cromchis Cuchareable",
    category: "cuchareables",
    desc: "Galleta de 200 g ideal para disfrutar a cucharadas.",
    price: 5.5,
    img: "assets/img/catalogo/cromchis-cuchareable.webp",
    tag: "Favorito",
    flavors: SABORES_GALLETA,
    available: true,
  },
  {
    id: "brownie-cuchareable",
    name: "Brownie Cuchareable",
    category: "cuchareables",
    desc: "Brownie fudgy de 200 g: superficie crujiente por fuera, centro suave y húmedo por dentro.",
    price: 5,
    img: "assets/img/catalogo/brownie-cuchareable.webp",
    tag: "",
    available: true,
  },

  // ---------- PANETTONES & BROWNIETONE ----------
  {
    id: "panettone-tradicional",
    name: "Panettone Tradicional",
    category: "panettones",
    desc: "Esponjoso y aromático, 400 g, artesanal con frutas confitadas. Bañado en chocolate avellanado con toppings. Con tarjeta de dedicatoria.",
    price: 7,
    img: "assets/img/catalogo/panettone.webp",
    tag: "",
    available: true,
  },
  {
    id: "panettone-chispas",
    name: "Panettone Chispas de Chocolate",
    category: "panettones",
    desc: "Masa suave de 400 g cargada de chocolate en cada rebanada. Bañado en chocolate avellanado. Con tarjeta incluida.",
    price: 8,
    img: "assets/img/catalogo/panettone.webp",
    tag: "",
    available: true,
  },
  {
    id: "panettone-relleno",
    name: "Panettone Relleno",
    category: "panettones",
    desc: "Panettone artesanal de 400 g con chispas de chocolate y cremoso relleno de chocolate avellanado. Con tarjeta incluida.",
    price: 11,
    img: "assets/img/catalogo/panettone.webp",
    tag: "",
    available: true,
  },
  {
    id: "brownietone-navideno",
    name: "Brownietone Navideño",
    category: "panettones",
    desc: "Brownie fudgy de 400 g en molde festivo con nueces, naranjas confitadas y chispas, bañado en chocolate avellanado. Con empaque de regalo y tarjeta.",
    price: 10,
    img: "assets/img/catalogo/brownietone-2.webp",
    tag: "Nuevo",
    available: true,
  },

  // ---------- LATAS DE NAVIDAD ----------
  {
    id: "lata-galleta-cuchareable",
    name: "Lata de Galleta Cuchareable",
    category: "latas",
    desc: "Lata metálica coleccionable con nuestra galleta rellena de 200 g, suave por dentro y crujiente por fuera.",
    price: 6.5,
    img: "assets/img/catalogo/lata-galleta-cuchareable.webp",
    tag: "",
    flavors: ["Crumble de manzana", "Turrón, almendra y chocolate blanco de avellana", "S'mores (malvavisco y chocolate)", "Chocochips (relleno de Nutella)"],
    available: true,
  },
  {
    id: "lata-dulce-mesa",
    name: "Lata Navideña Dulce Mesa",
    category: "latas",
    desc: "60 mini galletas crujientes por fuera y suaves por dentro, listas para compartir en cada reunión familiar.",
    price: 8.5,
    img: "assets/img/catalogo/lata-dulce-mesa.webp",
    tag: "",
    available: true,
  },
  {
    id: "lata-compartir-dipear",
    name: "Lata Familiar “Compartir & Dipear”",
    category: "latas",
    desc: "50 mini galletas con un cremoso dip para sumergir. Lata de colección con cinta de regalo y tarjeta de dedicatoria.",
    price: 11.5,
    img: "assets/img/catalogo/lata-compartir-dipear.webp",
    tag: "Favorito",
    available: true,
  },
  {
    id: "lata-familiar-galleta",
    name: "Lata Familiar Cuchareable de Galleta",
    category: "latas",
    desc: "500 g de galleta horneada al momento para disfrutar a cucharadas en familia. Con cinta de regalo y tarjeta.",
    price: 16,
    img: "assets/img/catalogo/lata-familiar-galleta.webp",
    tag: "",
    flavors: ["Crumble de manzana", "Turrón y almendra", "S'mores", "Chocochips"],
    available: true,
  },
  {
    id: "lata-brownie",
    name: "Lata Navideña de Brownie",
    category: "latas",
    desc: "Brownie fudgy de 200 g en formato cuchareable, decorado con motivos navideños, en lata de colección.",
    price: 7,
    img: "assets/img/catalogo/lata-brownie.webp",
    tag: "",
    available: true,
  },
  {
    id: "lata-rectangular-brownie",
    name: "Lata Rectangular de Brownie",
    category: "latas",
    desc: "Brownie fudgy rectangular de 400 g, perfecto para compartir en familia. Con cinta de regalo y tarjeta.",
    price: 13.5,
    img: "assets/img/catalogo/lata-rectangular-brownie.webp",
    tag: "",
    available: true,
  },
  {
    id: "lata-familiar-brownie",
    name: "Lata Familiar de Brownie",
    category: "latas",
    desc: "Brownie fudgy cuadrado grande de 800 g, súper generoso para reuniones o para regalar. Con cinta y tarjeta.",
    price: 23,
    img: "assets/img/catalogo/lata-familiar-brownie.webp",
    tag: "",
    available: true,
  },
];
