"use server";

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

export async function createProduct(formData: FormData) {
  const data = productDataFromForm(formData);

  validateYearRange(data.yearFrom, data.yearTo);
  await validateCategory(data.categoryId);
  await validateProductUniqueness(data.slug, data.internalSku);

  await prisma.product.create({ data });

  revalidatePath("/admin/productos");
  revalidatePath("/admin/dashboard");
}

export async function updateProduct(formData: FormData) {
  const id = requireText(formData.get("id"), "Producto");
  const data = productDataFromForm(formData);

  validateYearRange(data.yearFrom, data.yearTo);
  await validateCategory(data.categoryId);
  await validateProductUniqueness(data.slug, data.internalSku, id);

  await prisma.product.update({
    where: { id },
    data,
  });

  revalidatePath("/admin/productos");
  revalidatePath("/admin/dashboard");
}

export async function toggleProductStatus(formData: FormData) {
  const id = requireText(formData.get("id"), "Producto");
  const isActive = booleanValue(formData.get("isActive"));

  await prisma.product.update({
    where: { id },
    data: { isActive },
  });

  revalidatePath("/admin/productos");
  revalidatePath("/admin/dashboard");
}
