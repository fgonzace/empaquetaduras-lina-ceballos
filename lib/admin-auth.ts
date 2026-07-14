export const ADMIN_SESSION_COOKIE = "empaquetaduras_admin_session";

export function adminEmail() {
  return process.env.ADMIN_EMAIL || "admin@linaceballos.cl";
}

export function adminPassword() {
  return process.env.ADMIN_PASSWORD || "admin123";
}

export function adminSessionToken() {
  const secret = process.env.NEXTAUTH_SECRET || "dev-secret";
  return `${adminEmail()}:${secret}`;
}

export function isValidAdminCredentials(email: string, password: string) {
  return email.trim().toLowerCase() === adminEmail().toLowerCase() && password === adminPassword();
}
