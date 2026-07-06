export type ActionResult = {
  ok: boolean;
  message?: string;
};

export function requireText(value: FormDataEntryValue | null, fieldName: string) {
  const text = stringValue(value);

  if (!text) {
    throw new Error(`${fieldName} es obligatorio.`);
  }

  return text;
}

export function stringValue(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

export function optionalText(value: FormDataEntryValue | null) {
  const text = stringValue(value);
  return text.length > 0 ? text : null;
}

export function booleanValue(value: FormDataEntryValue | null) {
  return value === "on" || value === "true" || value === "1";
}

export function integerValue(value: FormDataEntryValue | null, fieldName: string, min = 0) {
  const text = requireText(value, fieldName);
  const number = Number.parseInt(text, 10);

  if (!Number.isInteger(number) || number < min) {
    throw new Error(`${fieldName} debe ser un numero mayor o igual a ${min}.`);
  }

  return number;
}

export function optionalIntegerValue(value: FormDataEntryValue | null, fieldName: string) {
  const text = stringValue(value);

  if (!text) {
    return null;
  }

  const number = Number.parseInt(text, 10);

  if (!Number.isInteger(number)) {
    throw new Error(`${fieldName} debe ser un numero valido.`);
  }

  return number;
}

export function priceValue(value: FormDataEntryValue | null) {
  const text = requireText(value, "Precio").replace(",", ".");
  const number = Number.parseFloat(text);

  if (!Number.isFinite(number) || number <= 0) {
    throw new Error("Precio debe ser mayor a cero.");
  }

  return number.toFixed(2);
}

export function normalizeSlug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function slugFromForm(value: FormDataEntryValue | null, fallbackName: string) {
  const explicitSlug = stringValue(value);
  const slug = normalizeSlug(explicitSlug || fallbackName);

  if (!slug) {
    throw new Error("Slug es obligatorio.");
  }

  return slug;
}

export function formatCurrency(value: number | string) {
  const amount = typeof value === "string" ? Number(value) : value;

  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);
}
