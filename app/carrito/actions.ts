"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import type { CheckoutItem } from "@/lib/cart";

export type CheckoutState = {
  ok: boolean;
  message: string;
};

function textValue(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

function parseItems(value: FormDataEntryValue | null): CheckoutItem[] {
  if (typeof value !== "string" || !value) {
    throw new Error("El carrito esta vacio.");
  }

  const items = JSON.parse(value) as CheckoutItem[];

  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("El carrito esta vacio.");
  }

  return items.map((item) => ({
    slug: String(item.slug),
    quantity: Number(item.quantity),
  }));
}

function createOrderNumber() {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `PED-${date}-${suffix}`;
}

type CheckoutProduct = {
  id: string;
  slug: string;
  name: string;
  internalSku: string | null;
  price: { toString(): string };
  stock: number;
};

export async function createPickupOrder(_state: CheckoutState, formData: FormData): Promise<CheckoutState> {
  let redirectTo = "";

  try {
    const name = textValue(formData.get("name"));
    const phone = textValue(formData.get("phone"));
    const email = textValue(formData.get("email"));
    const notes = textValue(formData.get("notes"));
    const items = parseItems(formData.get("items"));

    if (!name) {
      throw new Error("Nombre completo es obligatorio.");
    }

    if (!phone) {
      throw new Error("Telefono es obligatorio.");
    }

    const uniqueItems = new Map<string, number>();

    for (const item of items) {
      if (!item.slug || !Number.isInteger(item.quantity) || item.quantity <= 0) {
        throw new Error("El carrito contiene cantidades invalidas.");
      }

      uniqueItems.set(item.slug, (uniqueItems.get(item.slug) || 0) + item.quantity);
    }

    const slugs = [...uniqueItems.keys()];

    const orderNumber = await prisma.$transaction(async (tx: any) => {
      const products = await tx.product.findMany({
        where: {
          slug: { in: slugs },
          isActive: true,
          category: { isActive: true },
        },
        select: {
          id: true,
          slug: true,
          name: true,
          internalSku: true,
          price: true,
          stock: true,
        },
      });

      if (products.length !== slugs.length) {
        throw new Error("Uno o mas productos ya no estan disponibles.");
      }

      let subtotal = 0;
      const orderItems = (products as CheckoutProduct[]).map((product) => {
        const quantity = uniqueItems.get(product.slug) || 0;

        if (quantity > product.stock) {
          throw new Error(`Stock insuficiente para ${product.name}.`);
        }

        const unitPrice = Number(product.price.toString());
        const itemSubtotal = unitPrice * quantity;
        subtotal += itemSubtotal;

        return {
          productId: product.id,
          productName: product.name,
          productInternalSku: product.internalSku,
          quantity,
          unitPrice: unitPrice.toFixed(2),
          subtotal: itemSubtotal.toFixed(2),
          previousStock: product.stock,
          newStock: product.stock - quantity,
        };
      });

      const existingCustomer = await tx.customer.findFirst({
        where: {
          OR: [{ phone }, ...(email ? [{ email }] : [])],
        },
      });

      const customer = existingCustomer
        ? await tx.customer.update({
            where: { id: existingCustomer.id },
            data: {
              name,
              phone,
              email: email || null,
            },
          })
        : await tx.customer.create({
            data: {
              name,
              phone,
              email: email || null,
            },
          });

      const number = createOrderNumber();
      const order = await tx.order.create({
        data: {
          orderNumber: number,
          customerId: customer.id,
          subtotal: subtotal.toFixed(2),
          discount: "0",
          total: subtotal.toFixed(2),
          pickupName: name,
          pickupPhone: phone,
          pickupEmail: email || null,
          notes: notes || null,
          items: {
            create: orderItems.map((item) => ({
              productId: item.productId,
              productName: item.productName,
              productInternalSku: item.productInternalSku,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
              subtotal: item.subtotal,
            })),
          },
        },
      });

      for (const item of orderItems) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: item.newStock },
        });

        await tx.inventoryMovement.create({
          data: {
            productId: item.productId,
            type: "RESERVA",
            quantity: item.quantity,
            previousStock: item.previousStock,
            newStock: item.newStock,
            reason: `Reserva por pedido ${order.orderNumber}`,
            referenceType: "Order",
            referenceId: order.id,
          },
        });
      }

      return number;
    });

    redirectTo = `/pedido-confirmado?numero=${encodeURIComponent(orderNumber)}`;
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "No fue posible crear el pedido.",
    };
  }

  redirect(redirectTo);
}
