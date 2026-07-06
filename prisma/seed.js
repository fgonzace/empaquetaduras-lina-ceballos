/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const categories = [
  {
    name: "Empaquetaduras",
    slug: "empaquetaduras",
    description: "Culata, tapa valvula, carter y multiples.",
    sortOrder: 1,
  },
  {
    name: "Selladores y Siliconas",
    slug: "selladores-siliconas",
    description: "Siliconas, adhesivos y selladores tecnicos.",
    sortOrder: 2,
  },
  {
    name: "Limpieza Automotriz",
    slug: "limpieza-automotriz",
    description: "Limpia frenos, contacto y carburador.",
    sortOrder: 3,
  },
  {
    name: "Refrigeracion",
    slug: "refrigeracion",
    description: "Aguas, cementos y complementos para motor.",
    sortOrder: 4,
  },
  {
    name: "Sellos y Retenes",
    slug: "sellos-retenes",
    description: "Sellos, retenes, picarones y accesorios.",
    sortOrder: 5,
  },
];

const products = [
  {
    categorySlug: "limpieza-automotriz",
    name: "Limpia Frenos",
    slug: "limpia-frenos",
    description: "Aerosol 440 ml para limpieza rapida de partes automotrices.",
    price: "6990",
    stock: 128,
    minStock: 20,
    internalSku: "LF-440",
    isFeatured: true,
    brand: "Lina Ceballos",
  },
  {
    categorySlug: "selladores-siliconas",
    name: "Gasket Indian",
    slug: "gasket-indian",
    description: "Sellador para armado de empaquetaduras individuales.",
    price: "8990",
    stock: 22,
    minStock: 8,
    internalSku: "GI-089",
    isFeatured: true,
    brand: "Indian Head",
    isManufactured: false,
  },
  {
    categorySlug: "selladores-siliconas",
    name: "Silicona Gris Alta Temperatura",
    slug: "silicona-gris-alta-temperatura",
    description: "Silicona gris para tapas, carcasas y uniones automotrices.",
    price: "4590",
    stock: 41,
    minStock: 12,
    internalSku: "SG-085",
    isFeatured: true,
    brand: "Permatex",
  },
  {
    categorySlug: "refrigeracion",
    name: "Agua Desmineralizada",
    slug: "agua-desmineralizada",
    description: "Agua desmineralizada para sistema de refrigeracion.",
    price: "3490",
    stock: 35,
    minStock: 10,
    internalSku: "AD-001",
    isFeatured: false,
  },
  {
    categorySlug: "empaquetaduras",
    name: "Empaquetadura Culata Hyundai Tucson 2.0",
    slug: "empaquetadura-culata-hyundai-tucson-20",
    description: "Empaquetadura de culata individual para sellar la union entre culata y bloque del motor.",
    price: "24990",
    stock: 24,
    minStock: 6,
    internalSku: "EC-CH-00125",
    isFeatured: true,
    isManufactured: true,
    vehicleBrand: "Hyundai",
    vehicleModel: "Tucson",
    engine: "2.0 G4NA",
    yearFrom: 2016,
    yearTo: 2020,
  },
  {
    categorySlug: "sellos-retenes",
    name: "Sellos de Motor",
    slug: "sellos-motor",
    description: "Sellos individuales para motor en medidas seleccionadas.",
    price: "3990",
    stock: 16,
    minStock: 8,
    internalSku: "SM-040",
    isFeatured: false,
  },
  {
    categorySlug: "empaquetaduras",
    name: "Empaquetadura Tapa Valvula",
    slug: "empaquetadura-tapa-valvula",
    description: "Empaquetadura individual para tapa de valvulas.",
    price: "8990",
    stock: 14,
    minStock: 6,
    internalSku: "ETV-320",
    isFeatured: true,
    isManufactured: true,
  },
  {
    categorySlug: "empaquetaduras",
    name: "Empaquetadura de Carter",
    slug: "empaquetadura-carter",
    description: "Empaquetadura individual para carter con buen ajuste y sellado.",
    price: "9990",
    stock: 8,
    minStock: 5,
    internalSku: "ECA-110",
    isFeatured: false,
    isManufactured: true,
  },
  {
    categorySlug: "empaquetaduras",
    name: "Empaquetadura Multiple de Escape",
    slug: "empaquetadura-multiple-escape",
    description: "Empaquetadura individual para multiple de escape.",
    price: "7990",
    stock: 11,
    minStock: 5,
    internalSku: "EME-778",
    isFeatured: false,
    isManufactured: true,
  },
  {
    categorySlug: "sellos-retenes",
    name: "Picarones Automotrices",
    slug: "picarones-automotrices",
    description: "Picarones y gomas automotrices en medidas seleccionadas.",
    price: "2990",
    stock: 19,
    minStock: 10,
    internalSku: "PIC-020",
    isFeatured: false,
  },
];

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        description: category.description,
        sortOrder: category.sortOrder,
        isActive: true,
      },
      create: {
        ...category,
        isActive: true,
      },
    });
  }

  const categoriesBySlug = await prisma.category.findMany({
    where: { slug: { in: categories.map((category) => category.slug) } },
    select: { id: true, slug: true },
  });

  const categoryIdBySlug = new Map(categoriesBySlug.map((category) => [category.slug, category.id]));

  for (const product of products) {
    const categoryId = categoryIdBySlug.get(product.categorySlug);

    if (!categoryId) {
      throw new Error(`Categoria no encontrada para ${product.name}`);
    }

    const data = { ...product };
    delete data.categorySlug;

    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        ...data,
        categoryId,
        isActive: true,
      },
      create: {
        ...data,
        categoryId,
        isActive: true,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
