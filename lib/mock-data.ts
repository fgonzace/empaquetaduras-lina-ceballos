export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  sku: string;
  description: string;
  compatibility: string;
  visual: "gasket" | "spray" | "tube" | "jug" | "seal" | "rings";
};

export const categories = [
  { name: "Empaquetaduras", description: "Culata, tapa válvula, cárter y múltiples.", count: 27, visual: "gasket" },
  { name: "Selladores y Siliconas", description: "Siliconas, adhesivos y selladores técnicos.", count: 10, visual: "tube" },
  { name: "Limpieza Automotriz", description: "Limpia frenos, contacto y carburador.", count: 12, visual: "spray" },
  { name: "Refrigeración", description: "Aguas, cementos y complementos para motor.", count: 8, visual: "jug" },
  { name: "Otros Productos", description: "Sellos, retenes, picarones y accesorios.", count: 18, visual: "rings" },
];

export const products: Product[] = [
  {
    slug: "limpia-frenos",
    name: "Limpia Frenos",
    category: "Limpieza",
    price: 6990,
    stock: 128,
    sku: "LF-440",
    description: "Aerosol 440 ml para limpieza rápida de partes automotrices.",
    compatibility: "Uso universal",
    visual: "spray",
  },
  {
    slug: "gasket-indian",
    name: "Gasket Indian",
    category: "Empaquetaduras",
    price: 8990,
    stock: 22,
    sku: "GI-089",
    description: "Sellador para armado de empaquetaduras individuales.",
    compatibility: "Motores gasolina y diésel",
    visual: "gasket",
  },
  {
    slug: "silicona-gris",
    name: "Silicona Gris",
    category: "Siliconas",
    price: 4590,
    stock: 41,
    sku: "SG-085",
    description: "Silicona alta temperatura para aplicaciones automotrices.",
    compatibility: "Tapas, carcasas y uniones",
    visual: "tube",
  },
  {
    slug: "agua-desmineralizada",
    name: "Agua Desmineralizada",
    category: "Refrigeración",
    price: 3490,
    stock: 35,
    sku: "AD-001",
    description: "Agua desmineralizada para sistema de refrigeración.",
    compatibility: "Uso universal",
    visual: "jug",
  },
  {
    slug: "empaquetadura-culata",
    name: "Empaquetadura de Culata",
    category: "Empaquetaduras",
    price: 24990,
    stock: 24,
    sku: "EC-CH-00125",
    description: "Empaquetadura de culata de alta calidad, diseñada para sellar la unión entre la culata y el bloque del motor.",
    compatibility: "Hyundai Tucson 2.0 G4NA 2016 - 2020",
    visual: "gasket",
  },
  {
    slug: "sellos-motor",
    name: "Sellos de Motor",
    category: "Sellos y Retenes",
    price: 3990,
    stock: 16,
    sku: "SM-040",
    description: "Sellos individuales para motor en medidas seleccionadas.",
    compatibility: "Consultar por medida",
    visual: "seal",
  },
  {
    slug: "empaquetadura-tapa-valvula",
    name: "Empaquetadura Tapa Válvula",
    category: "Empaquetaduras",
    price: 8990,
    stock: 14,
    sku: "ETV-320",
    description: "Empaquetadura individual para tapa de válvulas.",
    compatibility: "Modelos seleccionados",
    visual: "gasket",
  },
  {
    slug: "empaquetadura-carter",
    name: "Empaquetadura de Cárter",
    category: "Empaquetaduras",
    price: 9990,
    stock: 8,
    sku: "ECA-110",
    description: "Empaquetadura para cárter con buen ajuste y sellado.",
    compatibility: "Consultar por motor",
    visual: "gasket",
  },
  {
    slug: "empaquetadura-multiple-escape",
    name: "Empaquetadura Múltiple de Escape",
    category: "Empaquetaduras",
    price: 7990,
    stock: 11,
    sku: "EME-778",
    description: "Empaquetadura individual para múltiple de escape.",
    compatibility: "Consultar por muestra",
    visual: "gasket",
  },
  {
    slug: "picarones",
    name: "Picarones",
    category: "Otros Productos",
    price: 2990,
    stock: 19,
    sku: "PIC-020",
    description: "Picarones y gomas automotrices en medidas seleccionadas.",
    compatibility: "Consultar por medida",
    visual: "rings",
  },
];

export const benefits = [
  { title: "Retiro en tienda", description: "Compra o reserva online y retira en nuestro local." },
  { title: "Atención personalizada", description: "Te ayudamos a encontrar la empaquetadura correcta." },
  { title: "Productos individuales", description: "Venta enfocada en piezas unitarias, no kits." },
  { title: "Consulta por fabricación", description: "Soluciones a medida según muestra, plano o medida." },
];

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(value);
