import { AdminSidebar } from "@/components/AdminSidebar";
import { AdminTopbar } from "@/components/AdminTopbar";
import { CategoryForm } from "@/components/CategoryForm";
import { StatusBadge } from "@/components/StatusBadge";
import { toggleCategoryStatus } from "@/app/admin/categorias/actions";
import { prisma } from "@/lib/prisma";

type CategoryWithCount = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  isActive: boolean;
  sortOrder: number;
  _count: {
    products: number;
  };
};

export default async function AdminCategoriasPage() {
  const categories: CategoryWithCount[] = await prisma.category.findMany({
    include: {
      _count: {
        select: { products: true },
      },
    },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });

  return (
    <div className="min-h-screen bg-soft text-navy lg:flex">
      <AdminSidebar />
      <div className="min-w-0 flex-1">
        <AdminTopbar />
        <main className="px-4 py-8 sm:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-extrabold uppercase text-orange-500">Administracion</p>
              <h1 className="mt-1 text-4xl font-black tracking-tight">Categorias</h1>
              <p className="mt-2 max-w-2xl text-slate-500">Ordena el catalogo de empaquetaduras individuales y mantiene categorias activas sin borrar historial.</p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm font-bold shadow-sm">
              {categories.length} categorias registradas
            </div>
          </div>

          <section className="mt-8">
            <h2 className="mb-4 text-xl font-black">Nueva categoria</h2>
            <CategoryForm />
          </section>

          <section className="mt-8 rounded-lg border border-zinc-200 bg-white shadow-sm">
            <div className="border-b border-zinc-200 p-5">
              <h2 className="text-xl font-black">Categorias existentes</h2>
            </div>
            {categories.length === 0 ? (
              <div className="p-8 text-center text-slate-500">Aun no hay categorias registradas.</div>
            ) : (
              <div className="divide-y divide-zinc-100">
                {categories.map((category: CategoryWithCount) => (
                  <article key={category.id} className="grid gap-5 p-5 xl:grid-cols-[1fr_420px]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-black">{category.name}</h3>
                        <StatusBadge tone={category.isActive ? "green" : "slate"}>{category.isActive ? "Activa" : "Inactiva"}</StatusBadge>
                        <StatusBadge tone="blue">{category._count.products} productos</StatusBadge>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-slate-500">/{category.slug}</p>
                      <p className="mt-3 max-w-2xl text-sm text-slate-600">{category.description || "Sin descripcion registrada."}</p>
                      <form action={toggleCategoryStatus} className="mt-4">
                        <input type="hidden" name="id" value={category.id} />
                        <input type="hidden" name="isActive" value={category.isActive ? "false" : "true"} />
                        <button className="rounded-md border border-zinc-200 px-4 py-2 text-sm font-extrabold text-navy transition hover:border-orange-500 hover:text-orange-600">
                          {category.isActive ? "Desactivar" : "Activar"}
                        </button>
                      </form>
                    </div>
                    <CategoryForm category={category} />
                  </article>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
