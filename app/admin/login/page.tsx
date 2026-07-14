import { BrandLogo } from "@/components/BrandLogo";
import { AdminLoginForm } from "@/components/AdminLoginForm";

type LoginSearchParams = Promise<{
  next?: string;
}>;

export default async function AdminLoginPage({ searchParams }: { searchParams: LoginSearchParams }) {
  const params = await searchParams;

  return (
    <main className="grid min-h-screen place-items-center bg-soft px-4 py-10 text-navy">
      <section className="w-full max-w-md rounded-lg border border-zinc-200 bg-white p-7 shadow-sm">
        <BrandLogo compact />
        <p className="mt-8 text-sm font-extrabold uppercase text-orange-500">Acceso administrativo</p>
        <h1 className="mt-2 text-3xl font-black">Empaquetaduras Lina Ceballos</h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">Ingresa con las credenciales internas para gestionar productos, pedidos, inventario y fabricacion.</p>
        <AdminLoginForm next={params.next} />
        <p className="mt-5 text-xs leading-5 text-slate-500">
          Credenciales de desarrollo por defecto: admin@linaceballos.cl / admin123. Cambialas con ADMIN_EMAIL y ADMIN_PASSWORD.
        </p>
      </section>
    </main>
  );
}
