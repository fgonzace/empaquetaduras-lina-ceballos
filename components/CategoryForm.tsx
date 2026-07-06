import { createCategory, updateCategory } from "@/app/admin/categorias/actions";

type CategoryFormData = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  sortOrder: number;
  isActive: boolean;
};

type CategoryFormProps = {
  category?: CategoryFormData;
};

export function CategoryForm({ category }: CategoryFormProps) {
  const action = category ? updateCategory : createCategory;

  return (
    <form action={action} className="grid gap-4 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
      {category ? <input type="hidden" name="id" value={category.id} /> : null}
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-navy">
          Nombre
          <input
            name="name"
            required
            defaultValue={category?.name}
            className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700"
            placeholder="Empaquetaduras de culata"
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-navy">
          Slug
          <input
            name="slug"
            defaultValue={category?.slug}
            className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700"
            placeholder="empaquetaduras-culata"
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-bold text-navy">
        Descripcion
        <textarea
          name="description"
          defaultValue={category?.description ?? ""}
          rows={3}
          className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700"
          placeholder="Descripcion breve para ordenar el catalogo"
        />
      </label>
      <div className="grid gap-4 md:grid-cols-[160px_1fr_auto] md:items-end">
        <label className="grid gap-2 text-sm font-bold text-navy">
          Orden
          <input
            name="sortOrder"
            type="number"
            min={0}
            defaultValue={category?.sortOrder ?? 0}
            className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700"
          />
        </label>
        <label className="flex items-center gap-3 rounded-md border border-zinc-200 px-3 py-3 text-sm font-bold text-navy">
          <input name="isActive" type="checkbox" defaultChecked={category?.isActive ?? true} className="h-4 w-4 accent-orange-500" />
          Categoria activa
        </label>
        <button type="submit" className="rounded-md bg-orange-500 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-orange-600">
          {category ? "Guardar cambios" : "Crear categoria"}
        </button>
      </div>
    </form>
  );
}
