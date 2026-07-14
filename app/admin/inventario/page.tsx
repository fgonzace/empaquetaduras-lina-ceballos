import { AdminSidebar } from "@/components/AdminSidebar";
import { AdminTopbar } from "@/components/AdminTopbar";
import { StatusBadge } from "@/components/StatusBadge";
import { adjustInventory } from "@/app/admin/inventario/actions";
import { prisma } from "@/lib/prisma";

const movementLabels: Record<string, string> = {
  ENTRADA: "Entrada",
  SALIDA: "Salida",
  AJUSTE: "Ajuste",
  RESERVA: "Reserva",
  CANCELACION_RESERVA: "Cancelacion reserva",
};

const movementTones: Record<string, "green" | "orange" | "red" | "blue" | "slate"> = {
  ENTRADA: "green",
  SALIDA: "red",
  AJUSTE: "blue",
  RESERVA: "orange",
  CANCELACION_RESERVA: "slate",
};

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("es-CL", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(value);
}

type InventoryProduct = {
  id: string;
  name: string;
  internalSku: string | null;
  stock: number;
  minStock: number;
  category: { name: string };
};

type InventoryMovementRow = {
  id: string;
  type: string;
  quantity: number;
  previousStock: number;
  newStock: number;
  reason: string | null;
  createdAt: Date;
  product: {
    name: string;
    internalSku: string | null;
  };
};

export default async function AdminInventarioPage() {
  const [products, movements] = await Promise.all([
    prisma.product.findMany({
      include: { category: true },
      orderBy: [{ stock: "asc" }, { name: "asc" }],
    }),
    prisma.inventoryMovement.findMany({
      include: {
        product: {
          select: {
            name: true,
            internalSku: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 80,
    }),
  ]);

  const typedProducts = products as InventoryProduct[];
  const typedMovements = movements as InventoryMovementRow[];
  const lowStockCount = typedProducts.filter((product) => product.stock <= product.minStock).length;
  const totalStock = typedProducts.reduce((sum, product) => sum + product.stock, 0);

  return (
    <div className="min-h-screen bg-soft text-navy lg:flex">
      <AdminSidebar />
      <div className="min-w-0 flex-1">
        <AdminTopbar />
        <main className="px-4 py-8 sm:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-extrabold uppercase text-orange-500">Administracion</p>
              <h1 className="mt-1 text-4xl font-black tracking-tight">Inventario</h1>
              <p className="mt-2 max-w-2xl text-slate-500">Revisa stock y registra ajustes manuales con trazabilidad.</p>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm font-bold shadow-sm">{typedProducts.length} productos</div>
              <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm font-bold shadow-sm">{totalStock} unidades</div>
              <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm font-bold shadow-sm">{lowStockCount} bajo stock</div>
            </div>
          </div>

          <section className="mt-8 grid gap-6 xl:grid-cols-[1.05fr_.95fr]">
            <article className="rounded-lg border border-zinc-200 bg-white shadow-sm">
              <div className="border-b border-zinc-200 p-5">
                <h2 className="text-xl font-black">Ajuste manual de stock</h2>
                <p className="mt-1 text-sm text-slate-500">Cada ajuste genera un movimiento de inventario.</p>
              </div>
              <div className="divide-y divide-zinc-100">
                {typedProducts.length === 0 ? (
                  <div className="p-8 text-center text-slate-500">No hay productos registrados.</div>
                ) : (
                  typedProducts.map((product) => {
                    const lowStock = product.stock <= product.minStock;

                    return (
                      <div key={product.id} className="grid gap-4 p-5 2xl:grid-cols-[1fr_420px]">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-black">{product.name}</h3>
                            {lowStock ? <StatusBadge tone={product.stock === 0 ? "red" : "orange"}>{product.stock === 0 ? "Critico" : "Bajo stock"}</StatusBadge> : <StatusBadge tone="green">Stock OK</StatusBadge>}
                          </div>
                          <p className="mt-1 text-sm text-slate-500">{product.category.name} · {product.internalSku || "Sin SKU"}</p>
                          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                            <div className="rounded-md bg-zinc-50 p-3">
                              <dt className="font-bold text-slate-500">Stock actual</dt>
                              <dd className="mt-1 text-2xl font-black">{product.stock}</dd>
                            </div>
                            <div className="rounded-md bg-zinc-50 p-3">
                              <dt className="font-bold text-slate-500">Stock minimo</dt>
                              <dd className="mt-1 text-2xl font-black">{product.minStock}</dd>
                            </div>
                          </dl>
                        </div>
                        <form action={adjustInventory} className="grid gap-3 rounded-md border border-zinc-200 p-4">
                          <input type="hidden" name="productId" value={product.id} />
                          <div className="grid gap-3 sm:grid-cols-[1fr_120px]">
                            <label className="grid gap-2 text-sm font-bold">
                              Movimiento
                              <select name="type" className="rounded-md border border-zinc-200 px-3 py-2 text-sm">
                                <option value="ENTRADA">Entrada</option>
                                <option value="SALIDA">Salida</option>
                                <option value="AJUSTE">Ajuste positivo</option>
                              </select>
                            </label>
                            <label className="grid gap-2 text-sm font-bold">
                              Cantidad
                              <input name="quantity" type="number" min={1} required className="rounded-md border border-zinc-200 px-3 py-2 text-sm" />
                            </label>
                          </div>
                          <label className="grid gap-2 text-sm font-bold">
                            Razon
                            <input name="reason" required className="rounded-md border border-zinc-200 px-3 py-2 text-sm" placeholder="Ej. Conteo fisico, reposicion, merma..." />
                          </label>
                          <button className="rounded-md bg-orange-500 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-orange-600">
                            Registrar movimiento
                          </button>
                        </form>
                      </div>
                    );
                  })
                )}
              </div>
            </article>

            <article className="rounded-lg border border-zinc-200 bg-white shadow-sm">
              <div className="border-b border-zinc-200 p-5">
                <h2 className="text-xl font-black">Movimientos recientes</h2>
              </div>
              {typedMovements.length === 0 ? (
                <div className="p-8 text-center text-slate-500">Aun no hay movimientos de inventario.</div>
              ) : (
                <div className="divide-y divide-zinc-100">
                  {typedMovements.map((movement) => (
                    <div key={movement.id} className="p-5 text-sm">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-black">{movement.product.name}</p>
                          <p className="mt-1 text-xs text-slate-500">{movement.product.internalSku || "Sin SKU"} · {formatDate(movement.createdAt)}</p>
                        </div>
                        <StatusBadge tone={movementTones[movement.type]}>{movementLabels[movement.type]}</StatusBadge>
                      </div>
                      <div className="mt-4 grid grid-cols-3 gap-2 rounded-md bg-zinc-50 p-3">
                        <div><p className="text-xs text-slate-500">Cantidad</p><p className="font-black">{movement.quantity}</p></div>
                        <div><p className="text-xs text-slate-500">Antes</p><p className="font-black">{movement.previousStock}</p></div>
                        <div><p className="text-xs text-slate-500">Despues</p><p className="font-black">{movement.newStock}</p></div>
                      </div>
                      {movement.reason ? <p className="mt-3 leading-6 text-slate-600">{movement.reason}</p> : null}
                    </div>
                  ))}
                </div>
              )}
            </article>
          </section>
        </main>
      </div>
    </div>
  );
}
