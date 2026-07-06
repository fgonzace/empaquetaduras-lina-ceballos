"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

const statuses = ["NUEVA", "EN_REVISION", "RESPONDIDA", "CERRADA"] as const;

type ManufacturingStatusValue = (typeof statuses)[number];

function textValue(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

function isStatus(value: string): value is ManufacturingStatusValue {
  return statuses.includes(value as ManufacturingStatusValue);
}

export async function updateManufacturingRequest(formData: FormData) {
  const id = textValue(formData.get("id"));
  const status = textValue(formData.get("status"));
  const adminNotes = textValue(formData.get("adminNotes"));

  if (!id) {
    throw new Error("Solicitud no informada.");
  }

  if (!isStatus(status)) {
    throw new Error("Estado invalido.");
  }

  await prisma.manufacturingRequest.update({
    where: { id },
    data: {
      status,
      adminNotes: adminNotes || null,
      respondedAt: status === "RESPONDIDA" ? new Date() : undefined,
      closedAt: status === "CERRADA" ? new Date() : undefined,
    },
  });

  revalidatePath("/admin/fabricacion");
  revalidatePath("/admin/dashboard");
}
