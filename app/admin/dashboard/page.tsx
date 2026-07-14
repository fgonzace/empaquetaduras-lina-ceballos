import Link from "next/link";
import { AdminSidebar } from "@/components/AdminSidebar";
import { AdminTopbar } from "@/components/AdminTopbar";
import { KpiCard } from "@/components/KpiCard";
import { StatusBadge } from "@/components/StatusBadge";
import { formatPrice } from "@/lib/catalog-data";
import { prisma } from "@/lib/prisma";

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

type RecentOrder = {
  id: string;
  orderNumber: string;
  status: string;
  total: { toString(): string };
  createdAt: Date;
  customer: { name: string };
};

type LowStockProduct = {
  id: string;
  name: string;
  stock: number;
  minStock: number;
  category: { name: string };
};

type OrderStatusCount = {
  status: string;
  _count: { status: number };
};

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("es-CL", {
    dateStyle: "medium",
  }).format(value);
}

export default async function AdminDashboardPage() {
  const [pendingOrders, activeProducts, lowStockProducts, manufacturingRequests, recentOrders, lowStockList, orderStatusCounts] = await Promise.all([
    prisma.order.count({ where: { status: "PENDIENTE" } }),
    prisma.product.count({ where: { isActive: true } }),
    prisma.product.count({ where: { stock: { lte: prisma.product.fields.minStock }, isActive: true } }),
    prisma.manufacturingRequest.count({ where: { status: { in: ["NUEVA", "EN_REVISION"] } } }),
    prisma.order.findMany({
      include: { customer: true },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.product.findMany({
      where: {
        isActive: true,
        stock: { lte: prisma.product.fields.minStock },
      },
      include: { category: true },
      orderBy: [{ stock: "asc" }, { name: "asc" }],
      take: 5,
    }),
    prisma.order.groupBy({
      by: ["status"],
      _count: { status: true },
    }),
  ]);

  const totalStatusCount = (orderStatusCounts as OrderStatusCount[]).reduce((total, item) => total + item._count.status, 0);

  return (
    <div className="min-h-screen bg-soft text-navy lg:flex">
      <AdminSidebar />
      <div className="min-w-0 flex-1">
        <AdminTopbar />
        <main className="px-4 py-8 sm:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-black tracking-tight">Dashboard</h1>
              <p className="mt-2 text-slate-500">Resumen general de la gestion de Empaquetaduras Lina Ceballos</p>
            </div>
            <Link href="/admin/pedidos" className="rounded-md bg-orange-500 px-4 py-3 text-sm font-extrabold text-white shadow-sm">
              Ver pedidos
            </Link>
          </div>

          <section className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <KpiCard label="Pedidos pendientes" value={String(pendingOrders)} trend="0%" tone="orange" />
            <KpiCard label="Productos activos" value={String(activeProducts)} trend="0%" />
            <KpiCard label="Bajo stock" value={String(lowStockProducts)} trend="0%" tone="orange" />
            <KpiCard label="Consultas de fabricacion" value={String(manufacturingRequests)} trend="0%" />
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_1.08fr]">
            <article className="rounded-lg border border-zinc-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-zinc-200 p-5">
                <h2 className="text-xl font-black">Pedidos recientes</h2>
                <Link className="text-sm font-bold text-orange-500" href="/admin/pedidos">Ver todos</Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left text-sm">
                  <thead className="bg-zinc-50 text-navy">
                    <tr>
                      {["N pedido", "Cliente", "Estado", "Total", "Fecha"].map((head) => (
                        <th key={head} className="px-5 py-3 font-extrabold">{head}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.length === 0 ? (
                      <tr><td colSpan={5} className="px-5 py-8 text-center text-slate-500">Aun no hay pedidos registrados.</td></tr>
                    ) : (
                      (recentOrders as RecentOrder[]).map((order) => (
                        <tr key={order.id} className="border-t border-zinc-100">
                          <td className="px-5 py-4 font-bold">{order.orderNumber}</td>
                          <td className="px-5 py-4">{order.customer.name}</td>
                          <td className="px-5 py-4"><StatusBadge tone={statusTones[order.status]}>{statusLabels[order.status]}</StatusBadge></td>
                          <td className="px-5 py-4 font-bold">{formatPrice(Number(order.total.toString()))}</td>
                          <td className="px-5 py-4">{formatDate(order.createdAt)}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="rounded-lg border border-zinc-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-zinc-200 p-5">
                <h2 className="text-xl font-black">Productos con bajo stock</h2>
                <Link className="text-sm font-bold text-orange-500" href="/admin/productos">Ver todos</Link>
              </div>
              <div className="divide-y divide-zinc-100">
                {lowStockList.length === 0 ? (
                  <div className="p-8 text-center text-slate-500">No hay productos con bajo stock.</div>
                ) : (
                  (lowStockList as LowStockProduct[]).map((product) => (
                    <div key={product.id} className="grid grid-cols-[1fr_120px_120px_90px] items-center gap-4 px-5 py-3 text-sm">
                      <div>
                        <strong>{product.name}</strong>
                        <p className="text-xs text-slate-500">{product.category.name}</p>
                      </div>
                      <span>{product.stock} unidades</span>
                      <span>{product.minStock} minimo</span>
                      <StatusBadge tone={product.stock === 0 ? "red" : "orange"}>{product.stock === 0 ? "Critico" : "Bajo"}</StatusBadge>
                    </div>
                  ))
                )}
              </div>
            </article>
          </section>

          <section className="mt-6 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-black">Distribucion de pedidos por estado</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-5">
              {(orderStatusCounts as OrderStatusCount[]).map((item) => (
                <div key={item.status} className="rounded-md bg-zinc-50 p-4">
                  <p className="text-xs font-extrabold uppercase text-slate-500">{statusLabels[item.status]}</p>
                  <p className="mt-2 text-2xl font-black">{item._count.status}</p>
                </div>
              ))}
              {totalStatusCount === 0 ? <p className="text-sm text-slate-500">Sin pedidos para graficar.</p> : null}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
