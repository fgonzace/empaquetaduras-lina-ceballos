import { prisma } from "@/lib/prisma";

export type ProductVisualName = "gasket" | "spray" | "tube" | "jug" | "seal" | "rings";

export type PublicProductImage = {
  url: string;
  altText: string | null;
};

export type PublicProduct = {
  slug: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  sku: string;
  description: string;
  compatibility: string;
  visual: ProductVisualName;
  images: PublicProductImage[];
  imageUrl: string | null;
  imageAlt: string | null;
  isActive: boolean;
  categoryIsActive: boolean;
  isFeatured: boolean;
  isManufactured: boolean;
  brand: string | null;
  vehicleBrand: string | null;
  vehicleModel: string | null;
  engine: string | null;
  yearFrom: number | null;
  yearTo: number | null;
};

export type PublicCategory = {
  name: string;
  slug: string;
  description: string;
  count: number;
  visual: ProductVisualName;
};

export const benefits = [
  { title: "Retiro en tienda", description: "Compra o reserva online y retira en nuestro local." },
  { title: "Atencion personalizada", description: "Te ayudamos a encontrar la empaquetadura correcta." },
  { title: "Productos individuales", description: "Venta enfocada en piezas unitarias, no kits." },
  { title: "Consulta por fabricacion", description: "Soluciones a medida segun muestra, plano o medida." },
];

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(value);

const productImagesInclude = {
  orderBy: [{ sortOrder: "asc" as const }, { createdAt: "asc" as const }],
  take: 5,
};

function visualForCategory(slug: string): ProductVisualName {
  if (slug.includes("limpieza")) return "spray";
  if (slug.includes("silicona") || slug.includes("sellador")) return "tube";
  if (slug.includes("refrigeracion")) return "jug";
  if (slug.includes("sello") || slug.includes("reten")) return "rings";
  return "gasket";
}

function compatibilityForProduct(product: {
  vehicleBrand: string | null;
  vehicleModel: string | null;
  engine: string | null;
  yearFrom: number | null;
  yearTo: number | null;
}) {
  const vehicle = [product.vehicleBrand, product.vehicleModel, product.engine].filter(Boolean).join(" ");
  const years = product.yearFrom && product.yearTo ? `${product.yearFrom} - ${product.yearTo}` : product.yearFrom ? `Desde ${product.yearFrom}` : product.yearTo ? `Hasta ${product.yearTo}` : "";

  return [vehicle, years].filter(Boolean).join(" ") || "Consultar compatibilidad";
}

type ProductWithCategory = {
  slug: string;
  name: string;
  description: string | null;
  price: { toString(): string };
  stock: number;
  internalSku: string | null;
  isActive: boolean;
  isFeatured: boolean;
  isManufactured: boolean;
  brand: string | null;
  vehicleBrand: string | null;
  vehicleModel: string | null;
  engine: string | null;
  yearFrom: number | null;
  yearTo: number | null;
  category: { name: string; slug: string; isActive: boolean };
  images: { url: string; altText: string | null }[];
};

type CategoryWithCount = {
  name: string;
  slug: string;
  description: string | null;
  _count: { products: number };
};

function toPublicProduct(product: ProductWithCategory): PublicProduct {
  const images = product.images.map((image) => ({
    url: image.url,
    altText: image.altText,
  }));
  const image = images[0];

  return {
    slug: product.slug,
    name: product.name,
    category: product.category.name,
    price: Number(product.price.toString()),
    stock: product.stock,
    sku: product.internalSku || "SIN-SKU",
    description: product.description || "Producto individual disponible para retiro en tienda.",
    compatibility: compatibilityForProduct(product),
    visual: visualForCategory(product.category.slug),
    images,
    imageUrl: image?.url ?? null,
    imageAlt: image?.altText ?? product.name,
    isActive: product.isActive,
    categoryIsActive: product.category.isActive,
    isFeatured: product.isFeatured,
    isManufactured: product.isManufactured,
    brand: product.brand,
    vehicleBrand: product.vehicleBrand,
    vehicleModel: product.vehicleModel,
    engine: product.engine,
    yearFrom: product.yearFrom,
    yearTo: product.yearTo,
  };
}

export async function getPublicCategories(limit?: number): Promise<PublicCategory[]> {
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    include: {
      _count: {
        select: {
          products: { where: { isActive: true } },
        },
      },
    },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    take: limit,
  });

  return (categories as CategoryWithCount[]).map((category) => ({
    name: category.name,
    slug: category.slug,
    description: category.description || "Productos individuales para retiro en tienda.",
    count: category._count.products,
    visual: visualForCategory(category.slug),
  }));
}

export async function getFeaturedProducts(limit = 5): Promise<PublicProduct[]> {
  const products = await prisma.product.findMany({
    where: {
      isActive: true,
      isFeatured: true,
      category: { isActive: true },
    },
    include: { category: true, images: productImagesInclude },
    orderBy: [{ updatedAt: "desc" }],
    take: limit,
  });

  return (products as ProductWithCategory[]).map(toPublicProduct);
}

export async function getCatalogProducts({
  category,
  query,
}: {
  category?: string;
  query?: string;
} = {}): Promise<PublicProduct[]> {
  const search = query?.trim();

  const products = await prisma.product.findMany({
    where: {
      isActive: true,
      category: {
        isActive: true,
        ...(category ? { slug: category } : {}),
      },
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" } },
              { description: { contains: search, mode: "insensitive" } },
              { internalSku: { contains: search, mode: "insensitive" } },
              { vehicleBrand: { contains: search, mode: "insensitive" } },
              { vehicleModel: { contains: search, mode: "insensitive" } },
              { engine: { contains: search, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    include: { category: true, images: productImagesInclude },
    orderBy: [{ isFeatured: "desc" }, { name: "asc" }],
  });

  return (products as ProductWithCategory[]).map(toPublicProduct);
}

export async function getProductBySlug(slug: string): Promise<PublicProduct | null> {
  const product = await prisma.product.findFirst({
    where: { slug },
    include: { category: true, images: productImagesInclude },
  });

  return product ? toPublicProduct(product as ProductWithCategory) : null;
}

export async function getRelatedProducts(product: PublicProduct, limit = 4): Promise<PublicProduct[]> {
  const products = await prisma.product.findMany({
    where: {
      isActive: true,
      slug: { not: product.slug },
      category: {
        isActive: true,
        name: product.category,
      },
    },
    include: { category: true, images: productImagesInclude },
    orderBy: [{ isFeatured: "desc" }, { name: "asc" }],
    take: limit,
  });

  return (products as ProductWithCategory[]).map(toPublicProduct);
}
