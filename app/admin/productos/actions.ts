"use server";

import { randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import { join } from "path";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import {
  booleanValue,
  integerValue,
  optionalIntegerValue,
  optionalText,
  priceValue,
  requireText,
  slugFromForm,
} from "@/lib/admin-products";

export type ProductActionState = {
  ok: boolean;
  message: string;
};

const PRODUCT_IMAGE_MAX_SIZE = 2 * 1024 * 1024;
const PRODUCT_IMAGE_MIN_COUNT = 1;
const PRODUCT_IMAGE_MAX_COUNT = 5;
const PRODUCT_IMAGE_TYPES = new Map([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
]);

const initialErrorMessage = "No se pudo guardar el producto. Revisa los datos e intenta nuevamente.";

function productDataFromForm(formData: FormData) {
  const name = requireText(formData.get("name"), "Nombre");
  const slug = slugFromForm(formData.get("slug"), name);
  const categoryId = requireText(formData.get("categoryId"), "Categoria");
  const price = priceValue(formData.get("price"));
  const stock = integerValue(formData.get("stock"), "Stock", 0);
  const minStock = integerValue(formData.get("minStock"), "Stock minimo", 0);

  return {
    name,
    slug,
    categoryId,
    price,
    stock,
    minStock,
    description: optionalText(formData.get("description")),
    internalSku: optionalText(formData.get("internalSku")),
    brand: optionalText(formData.get("brand")),
    vehicleBrand: optionalText(formData.get("vehicleBrand")),
    vehicleModel: optionalText(formData.get("vehicleModel")),
    engine: optionalText(formData.get("engine")),
    yearFrom: optionalIntegerValue(formData.get("yearFrom"), "Ano desde"),
    yearTo: optionalIntegerValue(formData.get("yearTo"), "Ano hasta"),
    isActive: booleanValue(formData.get("isActive")),
    isFeatured: booleanValue(formData.get("isFeatured")),
    isManufactured: booleanValue(formData.get("isManufactured")),
  };
}

function imagesFromForm(formData: FormData) {
  return formData
    .getAll("images")
    .filter((image): image is File => image instanceof File && image.size > 0);
}

function validateImageFiles(images: File[], required: boolean) {
  if (required && images.length < PRODUCT_IMAGE_MIN_COUNT) {
    throw new Error("Debes cargar al menos 1 imagen del producto.");
  }

  if (images.length > PRODUCT_IMAGE_MAX_COUNT) {
    throw new Error("Puedes cargar como maximo 5 imagenes por producto.");
  }

  for (const image of images) {
    if (!PRODUCT_IMAGE_TYPES.has(image.type)) {
      throw new Error("Cada imagen debe estar en formato JPG, PNG o WebP.");
    }

    if (image.size > PRODUCT_IMAGE_MAX_SIZE) {
      throw new Error("Cada imagen no puede superar los 2 MB.");
    }
  }
}

async function saveProductGallery(productId: string, productName: string, images: File[]) {
  if (images.length === 0) {
    return;
  }

  const uploadsDir = join(process.cwd(), "public", "uploads", "products");
  await mkdir(uploadsDir, { recursive: true });

  const createdImages = await Promise.all(
    images.map(async (image, index) => {
      const extension = PRODUCT_IMAGE_TYPES.get(image.type);

      if (!extension) {
        throw new Error("Cada imagen debe estar en formato JPG, PNG o WebP.");
      }

      const fileName = `${productId}-${randomUUID()}${extension}`;
      const publicUrl = `/uploads/products/${fileName}`;
      const bytes = Buffer.from(await image.arrayBuffer());

      await writeFile(join(uploadsDir, fileName), bytes);

      return {
        productId,
        url: publicUrl,
        altText: productName,
        isPrimary: index === 0,
        sortOrder: index,
      };
    }),
  );

  await prisma.$transaction([
    prisma.productImage.deleteMany({ where: { productId } }),
    prisma.productImage.createMany({ data: createdImages }),
  ]);
}

async function validateProductUniqueness(slug: string, internalSku: string | null, id?: string) {
  const productWithSlug = await prisma.product.findFirst({
    where: {
      slug,
      ...(id ? { NOT: { id } } : {}),
    },
  });

  if (productWithSlug) {
    throw new Error("Ya existe un producto con ese slug.");
  }

  if (!internalSku) {
    return;
  }

  const productWithSku = await prisma.product.findFirst({
    where: {
      internalSku,
      ...(id ? { NOT: { id } } : {}),
    },
  });

  if (productWithSku) {
    throw new Error("Ya existe un producto con ese SKU interno.");
  }
}

async function validateCategory(categoryId: string) {
  const category = await prisma.category.findUnique({
    where: { id: categoryId },
    select: { isActive: true },
  });

  if (!category) {
    throw new Error("La categoria seleccionada no existe.");
  }

  if (!category.isActive) {
    throw new Error("Selecciona una categoria activa.");
  }
}

function validateYearRange(yearFrom: number | null, yearTo: number | null) {
  if (yearFrom && yearTo && yearFrom > yearTo) {
    throw new Error("Ano desde no puede ser mayor que ano hasta.");
  }
}

function revalidateProductViews(slug?: string) {
  revalidatePath("/");
  revalidatePath("/catalogo");
  revalidatePath("/admin/productos");
  revalidatePath("/admin/dashboard");

  if (slug) {
    revalidatePath(`/producto/${slug}`);
  }
}

function errorState(error: unknown): ProductActionState {
  return {
    ok: false,
    message: error instanceof Error ? error.message : initialErrorMessage,
  };
}

async function createProductRecord(formData: FormData) {
  const data = productDataFromForm(formData);
  const images = imagesFromForm(formData);

  validateYearRange(data.yearFrom, data.yearTo);
  validateImageFiles(images, true);
  await validateCategory(data.categoryId);
  await validateProductUniqueness(data.slug, data.internalSku);

  const product = await prisma.product.create({ data });
  await saveProductGallery(product.id, product.name, images);

  revalidateProductViews(product.slug);
}

async function updateProductRecord(formData: FormData) {
  const id = requireText(formData.get("id"), "Producto");
  const data = productDataFromForm(formData);
  const images = imagesFromForm(formData);

  validateYearRange(data.yearFrom, data.yearTo);
  validateImageFiles(images, false);
  await validateCategory(data.categoryId);
  await validateProductUniqueness(data.slug, data.internalSku, id);

  const previousProduct = await prisma.product.findUnique({
    where: { id },
    select: {
      slug: true,
      _count: { select: { images: true } },
    },
  });

  if (!previousProduct) {
    throw new Error("El producto no existe.");
  }

  if (images.length === 0 && previousProduct._count.images < PRODUCT_IMAGE_MIN_COUNT) {
    throw new Error("Debes cargar al menos 1 imagen del producto.");
  }

  const product = await prisma.product.update({
    where: { id },
    data,
  });

  await saveProductGallery(product.id, product.name, images);

  revalidateProductViews(previousProduct.slug);
  revalidateProductViews(product.slug);
}

export async function createProduct(_previousState: ProductActionState, formData: FormData): Promise<ProductActionState> {
  try {
    await createProductRecord(formData);
    return { ok: true, message: "Producto creado correctamente." };
  } catch (error) {
    return errorState(error);
  }
}

export async function updateProduct(_previousState: ProductActionState, formData: FormData): Promise<ProductActionState> {
  try {
    await updateProductRecord(formData);
    return { ok: true, message: "Producto actualizado correctamente." };
  } catch (error) {
    return errorState(error);
  }
}

export async function toggleProductStatus(formData: FormData) {
  const id = requireText(formData.get("id"), "Producto");
  const isActive = booleanValue(formData.get("isActive"));

  const product = await prisma.product.update({
    where: { id },
    data: { isActive },
  });

  revalidateProductViews(product.slug);
}
