"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_SESSION_COOKIE, adminSessionToken, isValidAdminCredentials } from "@/lib/admin-auth";

export type AdminLoginState = {
  ok: boolean;
  message: string;
};

function textValue(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

function adminNextPath(value: FormDataEntryValue | null) {
  const next = textValue(value) || "/admin/dashboard";

  if (next === "/admin") {
    return "/admin/dashboard";
  }

  return next.startsWith("/admin/") ? next : "/admin/dashboard";
}

export async function loginAdmin(_state: AdminLoginState, formData: FormData): Promise<AdminLoginState> {
  const email = textValue(formData.get("email"));
  const password = textValue(formData.get("password"));
  const next = adminNextPath(formData.get("next"));

  if (!isValidAdminCredentials(email, password)) {
    return {
      ok: false,
      message: "Credenciales invalidas.",
    };
  }

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, adminSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  redirect(next);
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
  redirect("/admin/login");
}
