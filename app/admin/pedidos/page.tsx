import { AdminSidebar } from "@/components/AdminSidebar";
import { AdminTopbar } from "@/components/AdminTopbar";
import { StatusBadge } from "@/components/StatusBadge";
import { updateOrderStatus } from "@/app/admin/pedidos/actions";
import { formatPrice } from "@/lib/catalog-data";
import { prisma } from "@/lib/prisma";

const statusOptions = ["PENDIENTE", "CONFIRMADO", "LISTO_PARA_RETIRO", "RETIRADO", "CANCELADO"] as const;

type OrderStatusValue = (typeof statusOptions)[number];

const statusLabels: Record<string, string> = {
  PENDIENTE: "Pendiente",
  CONFIRMADO: "Confirmado",
  LISTO_PARA_RETIRO: "Listo para retiro",
  RETIRADO: "Retirado",
  CANCELADO: "Cancelado",
};

const statusTones: Record<string, "green" | "orange" | "red" | "blue" | "slate"> = {
  PENDIENTE: "orange",
  CONFIRMADO: "blue",
  LISTO_PARA_RETIRO: "green",
  RETIRADO: "slate",
  CANCELADO: "red",
};

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("es-CL", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(value);
}

type OrdersSearchParams = Promise<{
  estado?: string;
}>;

type OrderStatusCount = {
  status: string;
  _count: { status: number };
};

type OrderRow = {
  id: string;
  orderNumber: string;
  status: string;
  createdAt: Date;
  pickupName: string;
  pickupPhone: string;
  pickupEmail: string | null;
  notes: string | null;
  total: { toString(): string };
  items: {
    id: string;
    productName: string;
    productInternalSku: string | null;
    quantity: number;
    subtotal: { toString(): string };
  }[];
};

export default async function AdminPedidosPage({ searchParams }: { searchParams: OrdersSearchParams }) {
  const params = await searchParams;
  const selectedStatus = statusOptions.includes((params.estado || "") as OrderStatusValue) ? (params.estado as OrderStatusValue) : undefined;

  const [orders, counts] = await Promise.all([
    prisma.order.findMany({
      where: selectedStatus ? { status: selectedStatus } : undefined,
      include: {
        customer: true,
        items: {
          orderBy: { createdAt: "asc" },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 60,
    }),
    prisma.order.groupBy({
      by: ["status"],
      _count: { status: true },
    }),
  ]);

  const typedCounts = counts as OrderStatusCount[];
  const typedOrders = orders as OrderRow[];
  const countByStatus = new Map(typedCounts.map((item) => [item.status, item._count.status]));
  const totalOrders = typedCounts.reduce((total, item) => total + item._count.status, 0);

  return (
    <div className="min-h-screen bg-soft text-navy lg:flex">
      <AdminSidebar />
      <div className="min-w-0 flex-1">
        <AdminTopbar />
        <main className="px-4 py-8 sm:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-extrabold uppercase text-orange-500">Administracion</p>
              <h1 className="mt-1 text-4xl font-black tracking-tight">Pedidos</h1>
              <p className="mt-2 max-w-2xl text-slate-500">Gestiona pedidos pendientes y el flujo de retiro en tienda.</p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm font-bold shadow-sm">
              {totalOrders} pedidos registrados
            </div>
          </div>

          <section className="mt-8 grid gap-3 md:grid-cols-5">
            {statusOptions.map((status) => (
              <a
                key={status}
                href={`/admin/pedidos?estado=${status}`}
                className={`rounded-lg border bg-white p-4 shadow-sm transition ${selectedStatus === status ? "border-orange-500" : "border-zinc-200 hover:border-orange-200"}`}
              >
                <p className="text-xs font-extrabold uppercase text-slate-500">{statusLabels[status]}</p>
                <p className="mt-2 text-3xl font-black">{countByStatus.get(status) || 0}</p>
              </a>
            ))}
          </section>

          <div className="mt-4">
            <a href="/admin/pedidos" className="text-sm font-bold text-orange-500">Ver todos los pedidos</a>
          </div>

          <section className="mt-6 rounded-lg border border-zinc-200 bg-white shadow-sm">
            <div className="border-b border-zinc-200 p-5">
              <h2 className="text-xl font-black">Listado de pedidos</h2>
            </div>
            {typedOrders.length === 0 ? (
              <div className="p-8 text-center text-slate-500">No hay pedidos para mostrar.</div>
            ) : (
              <div className="divide-y divide-zinc-100">
                {typedOrders.map((order) => (
                  <article key={order.id} className="grid gap-5 p-5 xl:grid-cols-[minmax(280px,420px)_1fr_260px]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-black">{order.orderNumber}</h3>
                        <StatusBadge tone={statusTones[order.status]}>{statusLabels[order.status]}</StatusBadge>
                      </div>
                      <p className="mt-2 text-sm text-slate-500">{formatDate(order.createdAt)}</p>
                      <div className="mt-4 rounded-md bg-zinc-50 p-4 text-sm">
                        <p className="font-black">{order.pickupName}</p>
                        <p className="mt-1 text-slate-600">{order.pickupPhone}</p>
                        {order.pickupEmail ? <p className="text-slate-600">{order.pickupEmail}</p> : null}
                        {order.notes ? <p className="mt-3 text-slate-600">{order.notes}</p> : null}
                      </div>
                    </div>

                    <div className="overflow-hidden rounded-md border border-zinc-200">
                      <div className="grid grid-cols-[1fr_80px_110px] bg-zinc-50 px-4 py-2 text-xs font-extrabold uppercase text-slate-500">
                        <span>Producto</span>
                        <span>Cant.</span>
                        <span>Subtotal</span>
                      </div>
                      {order.items.map((item) => (
                        <div key={item.id} className="grid grid-cols-[1fr_80px_110px] border-t border-zinc-100 px-4 py-3 text-sm">
                          <div>
                            <p className="font-bold">{item.productName}</p>
                            {item.productInternalSku ? <p className="text-xs text-slate-500">{item.productInternalSku}</p> : null}
                          </div>
                          <span>{item.quantity}</span>
                          <span className="font-bold">{formatPrice(Number(item.subtotal.toString()))}</span>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-md border border-zinc-200 p-4">
                      <div className="flex items-center justify-between">
                        <span className="font-black">Total</span>
                        <span className="text-2xl font-black text-orange-500">{formatPrice(Number(order.total.toString()))}</span>
                      </div>
                      <form action={updateOrderStatus} className="mt-5 grid gap-3">
                        <input type="hidden" name="id" value={order.id} />
                        <label className="grid gap-2 text-sm font-bold">
                          Cambiar estado
                          <select name="status" defaultValue={order.status} className="rounded-md border border-zinc-200 px-3 py-2 text-sm">
                            {statusOptions.map((status) => (
                              <option key={status} value={status}>{statusLabels[status]}</option>
                            ))}
                          </select>
                        </label>
                        <button
                          disabled={order.status === "CANCELADO" || order.status === "RETIRADO"}
                          className="rounded-md bg-orange-500 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-slate-300"
                        >
                          Actualizar pedido
                        </button>
                      </form>
                    </div>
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
