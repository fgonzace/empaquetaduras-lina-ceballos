"use client";

import { useActionState } from "react";
import { loginAdmin } from "@/app/admin/login/actions";

const initialState = {
  ok: true,
  message: "",
};

export function AdminLoginForm({ next }: { next?: string }) {
  const [state, formAction, pending] = useActionState(loginAdmin, initialState);
  const nextPath = next === "/admin" ? "/admin/dashboard" : next || "/admin/dashboard";

  return (
    <form action={formAction} className="mt-8 grid gap-4">
      <input type="hidden" name="next" value={nextPath} />
      <label className="grid gap-2 text-sm font-bold text-navy">
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="username"
          className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700"
          placeholder="admin@linaceballos.cl"
        />
      </label>
      <label className="grid gap-2 text-sm font-bold text-navy">
        Contrasena
        <input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700"
          placeholder="********"
        />
      </label>
      {!state.ok && state.message ? <p className="rounded-md bg-red-50 px-3 py-2 text-sm font-bold text-red-700">{state.message}</p> : null}
      <button disabled={pending} className="rounded-md bg-orange-500 px-5 py-3 font-extrabold text-white transition hover:bg-orange-600 disabled:bg-slate-300">
        {pending ? "Ingresando..." : "Ingresar al panel"}
      </button>
    </form>
  );
}
