"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

function textValue(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

export async function updateCustomerNotes(formData: FormData) {
  const id = textValue(formData.get("id"));
  const notes = textValue(formData.get("notes"));

  if (!id) {
    throw new Error("Cliente no informado.");
  }

  await prisma.customer.update({
    where: { id },
    data: {
      notes: notes || null,
    },
  });

  revalidatePath("/admin/clientes");
}
