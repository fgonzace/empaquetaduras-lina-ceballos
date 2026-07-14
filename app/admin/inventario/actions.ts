"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

const movementTypes = ["ENTRADA", "SALIDA", "AJUSTE"] as const;

type MovementType = (typeof movementTypes)[number];

function textValue(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

function isMovementType(value: string): value is MovementType {
  return movementTypes.includes(value as MovementType);
}

function parseQuantity(value: string) {
  const quantity = Number.parseInt(value, 10);

  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("La cantidad debe ser mayor a cero.");
  }

  return quantity;
}

export async function adjustInventory(formData: FormData) {
  const productId = textValue(formData.get("productId"));
  const typeValue = textValue(formData.get("type"));
  const quantity = parseQuantity(textValue(formData.get("quantity")));
  const reason = textValue(formData.get("reason"));

  if (!productId) {
    throw new Error("Producto no informado.");
  }

  if (!isMovementType(typeValue)) {
    throw new Error("Tipo de movimiento invalido.");
  }

  if (!reason) {
    throw new Error("La razon del ajuste es obligatoria.");
  }

  await prisma.$transaction(async (tx: any) => {
    const product = await tx.product.findUnique({
      where: { id: productId },
      select: { id: true, stock: true },
    });

    if (!product) {
      throw new Error("Producto no encontrado.");
    }

    const previousStock = product.stock;
    const newStock = typeValue === "SALIDA" ? previousStock - quantity : previousStock + quantity;

    if (newStock < 0) {
      throw new Error("El ajuste dejaria el stock en negativo.");
    }

    await tx.product.update({
      where: { id: product.id },
      data: { stock: newStock },
    });

    await tx.inventoryMovement.create({
      data: {
        productId: product.id,
        type: typeValue,
        quantity,
        previousStock,
        newStock,
        reason,
        referenceType: "Manual",
      },
    });
  });

  revalidatePath("/admin/inventario");
  revalidatePath("/admin/productos");
  revalidatePath("/admin/dashboard");
}
