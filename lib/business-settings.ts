import { prisma } from "@/lib/prisma";

export type BusinessSettings = {
  businessName: string;
  address: string;
  city: string;
  phone: string;
  whatsapp: string;
  email: string;
  weekdayHours: string;
  saturdayHours: string;
  pickupMessage: string;
};

export const defaultBusinessSettings: BusinessSettings = {
  businessName: "Empaquetaduras Lina Ceballos",
  address: "Maipu 185",
  city: "Concepcion, Bio Bio",
  phone: "+56 9 1234 5678",
  whatsapp: "56912345678",
  email: "empaquetadurasceballos2020@gmail.com",
  weekdayHours: "Lunes a Viernes, 09:00 a 18:00 hrs.",
  saturdayHours: "Sabados, 09:00 a 14:00 hrs.",
  pickupMessage: "Haz tu pedido online y retiralo en nuestra tienda.",
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function stringSetting(value: unknown, fallback: string) {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : fallback;
}

export async function getBusinessSettings(): Promise<BusinessSettings> {
  const setting = await prisma.businessSetting.findUnique({
    where: { key: "business.general" },
  });

  if (!setting || !isRecord(setting.value)) {
    return defaultBusinessSettings;
  }

  return {
    businessName: stringSetting(setting.value.businessName, defaultBusinessSettings.businessName),
    address: stringSetting(setting.value.address, defaultBusinessSettings.address),
    city: stringSetting(setting.value.city, defaultBusinessSettings.city),
    phone: stringSetting(setting.value.phone, defaultBusinessSettings.phone),
    whatsapp: stringSetting(setting.value.whatsapp, defaultBusinessSettings.whatsapp),
    email: stringSetting(setting.value.email, defaultBusinessSettings.email),
    weekdayHours: stringSetting(setting.value.weekdayHours, defaultBusinessSettings.weekdayHours),
    saturdayHours: stringSetting(setting.value.saturdayHours, defaultBusinessSettings.saturdayHours),
    pickupMessage: stringSetting(setting.value.pickupMessage, defaultBusinessSettings.pickupMessage),
  };
}

export function whatsappUrl(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits || defaultBusinessSettings.whatsapp}`;
}
