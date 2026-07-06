import { createProduct, updateProduct } from "@/app/admin/productos/actions";

type ProductFormCategory = {
  id: string;
  name: string;
};

type ProductFormData = {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  description: string | null;
  price: { toString(): string };
  stock: number;
  minStock: number;
  internalSku: string | null;
  isActive: boolean;
  isFeatured: boolean;
  isManufactured: boolean;
  brand: string | null;
  vehicleBrand: string | null;
  vehicleModel: string | null;
  engine: string | null;
  yearFrom: number | null;
  yearTo: number | null;
};

type ProductFormProps = {
  product?: ProductFormData;
  categories: ProductFormCategory[];
};

export function ProductForm({ product, categories }: ProductFormProps) {
  const action = product ? updateProduct : createProduct;

  return (
    <form action={action} className="grid gap-5 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
      {product ? <input type="hidden" name="id" value={product.id} /> : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <label className="grid gap-2 text-sm font-bold text-navy">
          Nombre
          <input name="name" required defaultValue={product?.name} className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-navy">
          Slug
          <input name="slug" defaultValue={product?.slug} className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-navy">
          Categoria
          <select name="categoryId" required defaultValue={product?.categoryId ?? ""} className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700">
            <option value="" disabled>Seleccionar categoria</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="grid gap-2 text-sm font-bold text-navy">
        Descripcion
        <textarea name="description" rows={3} defaultValue={product?.description ?? ""} className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700" />
      </label>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <label className="grid gap-2 text-sm font-bold text-navy">
          Precio
          <input name="price" type="number" min="1" step="1" required defaultValue={product?.price.toString()} className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-navy">
          Stock
          <input name="stock" type="number" min={0} required defaultValue={product?.stock ?? 0} className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-navy">
          Stock minimo
          <input name="minStock" type="number" min={0} required defaultValue={product?.minStock ?? 0} className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-navy">
          SKU interno
          <input name="internalSku" defaultValue={product?.internalSku ?? ""} className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700" />
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <label className="grid gap-2 text-sm font-bold text-navy">
          Marca
          <input name="brand" defaultValue={product?.brand ?? ""} className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-navy">
          Marca vehiculo
          <input name="vehicleBrand" defaultValue={product?.vehicleBrand ?? ""} className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-navy">
          Modelo vehiculo
          <input name="vehicleModel" defaultValue={product?.vehicleModel ?? ""} className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-navy">
          Motor
          <input name="engine" defaultValue={product?.engine ?? ""} className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700" />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="grid gap-2 text-sm font-bold text-navy">
            Ano desde
            <input name="yearFrom" type="number" min={1900} defaultValue={product?.yearFrom ?? ""} className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700" />
          </label>
          <label className="grid gap-2 text-sm font-bold text-navy">
            Ano hasta
            <input name="yearTo" type="number" min={1900} defaultValue={product?.yearTo ?? ""} className="rounded-md border border-zinc-200 px-3 py-3 font-medium text-slate-700" />
          </label>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3 md:items-center">
        <label className="flex items-center gap-3 rounded-md border border-zinc-200 px-3 py-3 text-sm font-bold text-navy">
          <input name="isActive" type="checkbox" defaultChecked={product?.isActive ?? true} className="h-4 w-4 accent-orange-500" />
          Producto activo
        </label>
        <label className="flex items-center gap-3 rounded-md border border-zinc-200 px-3 py-3 text-sm font-bold text-navy">
          <input name="isFeatured" type="checkbox" defaultChecked={product?.isFeatured ?? false} className="h-4 w-4 accent-orange-500" />
          Destacado
        </label>
        <label className="flex items-center gap-3 rounded-md border border-zinc-200 px-3 py-3 text-sm font-bold text-navy">
          <input name="isManufactured" type="checkbox" defaultChecked={product?.isManufactured ?? false} className="h-4 w-4 accent-orange-500" />
          Fabricado
        </label>
      </div>

      <div className="flex justify-end">
        <button type="submit" className="rounded-md bg-orange-500 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-orange-600">
          {product ? "Guardar producto" : "Crear producto"}
        </button>
      </div>
    </form>
  );
}
