"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { booleanValue, integerValue, optionalText, requireText, slugFromForm } from "@/lib/admin-products";

export async function createCategory(formData: FormData) {
  const name = requireText(formData.get("name"), "Nombre");
  const slug = slugFromForm(formData.get("slug"), name);
  const description = optionalText(formData.get("description"));
  const sortOrder = integerValue(formData.get("sortOrder") ?? "0", "Orden", 0);
  const isActive = booleanValue(formData.get("isActive"));

  const existing = await prisma.category.findUnique({ where: { slug } });

  if (existing) {
    throw new Error("Ya existe una categoria con ese slug.");
  }

  await prisma.category.create({
    data: {
      name,
      slug,
      description,
      sortOrder,
      isActive,
    },
  });

  revalidatePath("/admin/categorias");
  revalidatePath("/admin/productos");
}

export async function updateCategory(formData: FormData) {
  const id = requireText(formData.get("id"), "Categoria");
  const name = requireText(formData.get("name"), "Nombre");
  const slug = slugFromForm(formData.get("slug"), name);
  const description = optionalText(formData.get("description"));
  const sortOrder = integerValue(formData.get("sortOrder") ?? "0", "Orden", 0);
  const isActive = booleanValue(formData.get("isActive"));

  const existing = await prisma.category.findFirst({
    where: {
      slug,
      NOT: { id },
    },
  });

  if (existing) {
    throw new Error("Ya existe otra categoria con ese slug.");
  }

  await prisma.category.update({
    where: { id },
    data: {
      name,
      slug,
      description,
      sortOrder,
      isActive,
    },
  });

  revalidatePath("/admin/categorias");
  revalidatePath("/admin/productos");
}

export async function toggleCategoryStatus(formData: FormData) {
  const id = requireText(formData.get("id"), "Categoria");
  const isActive = booleanValue(formData.get("isActive"));

  await prisma.category.update({
    where: { id },
    data: { isActive },
  });

  revalidatePath("/admin/categorias");
  revalidatePath("/admin/productos");
}
