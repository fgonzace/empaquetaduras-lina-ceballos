"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

const contactPreferences = ["WHATSAPP", "TELEFONO", "EMAIL"] as const;

type ContactPreferenceValue = (typeof contactPreferences)[number];

function textValue(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

function optionalEmail(value: string) {
  return value.length > 0 ? value : null;
}

function parseYear(value: string) {
  if (!value) return null;
  const year = Number.parseInt(value, 10);
  if (!Number.isInteger(year) || year < 1900) {
    throw new Error("Ano del vehiculo invalido.");
  }
  return year;
}

function requestNumber() {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `FAB-${date}-${suffix}`;
}

function isContactPreference(value: string): value is ContactPreferenceValue {
  return contactPreferences.includes(value as ContactPreferenceValue);
}

export async function createManufacturingRequest(formData: FormData) {
  const name = textValue(formData.get("name"));
  const phone = textValue(formData.get("phone"));
  const email = textValue(formData.get("email"));
  const vehicleBrand = textValue(formData.get("vehicleBrand"));
  const vehicleModel = textValue(formData.get("vehicleModel"));
  const vehicleYear = parseYear(textValue(formData.get("vehicleYear")));
  const engine = textValue(formData.get("engine"));
  const gasketType = textValue(formData.get("gasketType"));
  const description = textValue(formData.get("description"));
  const contactPrefValue = textValue(formData.get("contactPref"));
  const contactPref = isContactPreference(contactPrefValue) ? contactPrefValue : "WHATSAPP";

  if (!name || !phone || !vehicleBrand || !vehicleModel || !engine || !gasketType || !description) {
    throw new Error("Completa los campos obligatorios de la solicitud.");
  }

  const existingCustomer = await prisma.customer.findFirst({
    where: {
      OR: [{ phone }, ...(email ? [{ email }] : [])],
    },
  });

  const customer = existingCustomer
    ? await prisma.customer.update({
        where: { id: existingCustomer.id },
        data: { name, phone, email: optionalEmail(email) },
      })
    : await prisma.customer.create({
        data: { name, phone, email: optionalEmail(email) },
      });

  const request = await prisma.manufacturingRequest.create({
    data: {
      requestNumber: requestNumber(),
      customerId: customer.id,
      name,
      phone,
      email: optionalEmail(email),
      vehicleBrand,
      vehicleModel,
      vehicleYear,
      engine,
      gasketType,
      description,
      contactPref,
    },
  });

  redirect(`/fabricacion/confirmacion?numero=${encodeURIComponent(request.requestNumber)}`);
}
