"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

const orderStatuses = ["PENDIENTE", "CONFIRMADO", "LISTO_PARA_RETIRO", "RETIRADO", "CANCELADO"] as const;

type OrderStatusValue = (typeof orderStatuses)[number];

function textValue(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

function isOrderStatus(value: string): value is OrderStatusValue {
  return orderStatuses.includes(value as OrderStatusValue);
}

function timestampData(status: OrderStatusValue) {
  const now = new Date();

  if (status === "CONFIRMADO") return { confirmedAt: now };
  if (status === "LISTO_PARA_RETIRO") return { readyForPickupAt: now };
  if (status === "RETIRADO") return { pickedUpAt: now };
  if (status === "CANCELADO") return { cancelledAt: now };

  return {};
}

export async function updateOrderStatus(formData: FormData) {
  const id = textValue(formData.get("id"));
  const status = textValue(formData.get("status"));

  if (!id) {
    throw new Error("Pedido no informado.");
  }

  if (!isOrderStatus(status)) {
    throw new Error("Estado de pedido invalido.");
  }

  await prisma.$transaction(async (tx: any) => {
    const order = await tx.order.findUnique({
      where: { id },
      include: {
        items: {
          select: {
            productId: true,
            quantity: true,
            productName: true,
            product: {
              select: {
                id: true,
                stock: true,
              },
            },
          },
        },
      },
    });

    if (!order) {
      throw new Error("Pedido no encontrado.");
    }

    if (order.status === "CANCELADO") {
      throw new Error("Un pedido cancelado no puede cambiar de estado.");
    }

    if (order.status === "RETIRADO") {
      throw new Error("Un pedido retirado no puede cambiar de estado.");
    }

    if (status === "CANCELADO") {
      for (const item of order.items) {
        if (!item.productId || !item.product) continue;

        const previousStock = item.product.stock;
        const newStock = previousStock + item.quantity;

        await tx.product.update({
          where: { id: item.productId },
          data: { stock: newStock },
        });

        await tx.inventoryMovement.create({
          data: {
            productId: item.productId,
            type: "CANCELACION_RESERVA",
            quantity: item.quantity,
            previousStock,
            newStock,
            reason: `Cancelacion de reserva por pedido ${order.orderNumber}`,
            referenceType: "Order",
            referenceId: order.id,
          },
        });
      }
    }

    await tx.order.update({
      where: { id },
      data: {
        status,
        ...timestampData(status),
      },
    });
  });

  revalidatePath("/admin/pedidos");
  revalidatePath("/admin/dashboard");
}
