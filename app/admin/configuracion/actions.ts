"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { defaultBusinessSettings, type BusinessSettings } from "@/lib/business-settings";

function textValue(value: FormDataEntryValue | null, fallback = "") {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : fallback;
}

export async function updateBusinessSettings(formData: FormData) {
  const value: BusinessSettings = {
    businessName: textValue(formData.get("businessName"), defaultBusinessSettings.businessName),
    address: textValue(formData.get("address"), defaultBusinessSettings.address),
    city: textValue(formData.get("city"), defaultBusinessSettings.city),
    phone: textValue(formData.get("phone"), defaultBusinessSettings.phone),
    whatsapp: textValue(formData.get("whatsapp"), defaultBusinessSettings.whatsapp),
    email: textValue(formData.get("email"), defaultBusinessSettings.email),
    weekdayHours: textValue(formData.get("weekdayHours"), defaultBusinessSettings.weekdayHours),
    saturdayHours: textValue(formData.get("saturdayHours"), defaultBusinessSettings.saturdayHours),
    pickupMessage: textValue(formData.get("pickupMessage"), defaultBusinessSettings.pickupMessage),
  };

  await prisma.businessSetting.upsert({
    where: { key: "business.general" },
    update: {
      value,
      group: "business",
      description: "Datos generales del negocio y retiro en tienda",
    },
    create: {
      key: "business.general",
      value,
      group: "business",
      description: "Datos generales del negocio y retiro en tienda",
    },
  });

  revalidatePath("/admin/configuracion");
  revalidatePath("/");
  revalidatePath("/catalogo");
  revalidatePath("/fabricacion");
}
