"use client";

import { logoutAdmin } from "@/app/admin/login/actions";

export function AdminLogoutButton() {
  return (
    <form action={logoutAdmin}>
      <button className="mt-4 w-full rounded-md border border-white/20 px-4 py-2.5 text-sm font-extrabold text-blue-100 transition hover:border-orange-500 hover:text-orange-500">
        Cerrar sesion
      </button>
    </form>
  );
}
