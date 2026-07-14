import { AdminSidebar } from "@/components/AdminSidebar";
import { AdminTopbar } from "@/components/AdminTopbar";
import { ProductForm } from "@/components/ProductForm";
import { StatusBadge } from "@/components/StatusBadge";
import { toggleProductStatus } from "@/app/admin/productos/actions";
import { formatCurrency } from "@/lib/admin-products";
import { prisma } from "@/lib/prisma";

type ProductCategory = {
  id: string;
  name: string;
};

type ProductImage = {
  url: string;
  altText: string | null;
  isPrimary: boolean;
};

type ProductWithCategory = {
  id: string;
  categoryId: string;
  category: ProductCategory;
  images: ProductImage[];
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

export default async function AdminProductosPage() {
  const [products, categories]: [ProductWithCategory[], ProductCategory[]] = await Promise.all([
    prisma.product.findMany({
      include: {
        category: true,
        images: {
          orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
          take: 5,
        },
      },
      orderBy: [{ createdAt: "desc" }],
    }),
    prisma.category.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    }),
  ]);

  const lowStockCount = products.filter((product: ProductWithCategory) => product.stock <= product.minStock).length;

  return (
    <div className="min-h-screen bg-soft text-navy lg:flex">
      <AdminSidebar />
      <div className="min-w-0 flex-1">
        <AdminTopbar />
        <main className="px-4 py-8 sm:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-extrabold uppercase text-orange-500">Administracion</p>
              <h1 className="mt-1 text-4xl font-black tracking-tight">Productos</h1>
              <p className="mt-2 max-w-2xl text-slate-500">Gestiona empaquetaduras automotrices individuales con precio, stock y compatibilidad vehicular opcional.</p>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm font-bold shadow-sm">{products.length} productos</div>
              <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm font-bold shadow-sm">{lowStockCount} con bajo stock</div>
            </div>
          </div>

          <section className="mt-8">
            <h2 className="mb-4 text-xl font-black">Nuevo producto</h2>
            {categories.length === 0 ? (
              <div className="rounded-lg border border-orange-100 bg-orange-50 p-5 text-sm font-bold text-orange-700">
                Crea al menos una categoria activa antes de registrar productos.
              </div>
            ) : (
              <ProductForm categories={categories} />
            )}
          </section>

          <section className="mt-8 rounded-lg border border-zinc-200 bg-white shadow-sm">
            <div className="border-b border-zinc-200 p-5">
              <h2 className="text-xl font-black">Productos existentes</h2>
            </div>
            {products.length === 0 ? (
              <div className="p-8 text-center text-slate-500">Aun no hay productos registrados.</div>
            ) : (
              <div className="divide-y divide-zinc-100">
                {products.map((product: ProductWithCategory) => {
                  const isLowStock = product.stock <= product.minStock;

                  return (
                    <article key={product.id} className="grid gap-5 p-5 2xl:grid-cols-[minmax(320px,420px)_1fr]">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-black">{product.name}</h3>
                          <StatusBadge tone={product.isActive ? "green" : "slate"}>{product.isActive ? "Activo" : "Inactivo"}</StatusBadge>
                          {product.isFeatured ? <StatusBadge tone="orange">Destacado</StatusBadge> : null}
                          {product.isManufactured ? <StatusBadge tone="blue">Fabricado</StatusBadge> : null}
                          {isLowStock ? <StatusBadge tone="red">Bajo stock</StatusBadge> : null}
                        </div>
                        <p className="mt-1 text-sm font-semibold text-slate-500">/{product.slug}</p>
                        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                          <div className="rounded-md bg-zinc-50 p-3">
                            <dt className="font-bold text-slate-500">Categoria</dt>
                            <dd className="mt-1 font-black">{product.category.name}</dd>
                          </div>
                          <div className="rounded-md bg-zinc-50 p-3">
                            <dt className="font-bold text-slate-500">Precio</dt>
                            <dd className="mt-1 font-black">{formatCurrency(product.price.toString())}</dd>
                          </div>
                          <div className="rounded-md bg-zinc-50 p-3">
                            <dt className="font-bold text-slate-500">Stock</dt>
                            <dd className="mt-1 font-black">{product.stock} unidades</dd>
                          </div>
                          <div className="rounded-md bg-zinc-50 p-3">
                            <dt className="font-bold text-slate-500">Stock minimo</dt>
                            <dd className="mt-1 font-black">{product.minStock} unidades</dd>
                          </div>
                        </dl>
                        <p className="mt-4 text-sm text-slate-600">{product.description || "Sin descripcion registrada."}</p>
                        <form action={toggleProductStatus} className="mt-4">
                          <input type="hidden" name="id" value={product.id} />
                          <input type="hidden" name="isActive" value={product.isActive ? "false" : "true"} />
                          <button className="rounded-md border border-zinc-200 px-4 py-2 text-sm font-extrabold text-navy transition hover:border-orange-500 hover:text-orange-600">
                            {product.isActive ? "Desactivar" : "Activar"}
                          </button>
                        </form>
                      </div>
                      <ProductForm product={product} categories={categories} />
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
