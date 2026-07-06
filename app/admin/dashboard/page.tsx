import { AdminSidebar } from "@/components/AdminSidebar";
import { AdminTopbar } from "@/components/AdminTopbar";
import { KpiCard } from "@/components/KpiCard";
import { ProductVisual } from "@/components/ProductVisual";
import { products } from "@/lib/mock-data";

const recentOrders = [
  ["#PED-000245", "Taller Mecánico San Jorge", "Pendiente", "$ 128.990", "25 May 2024"],
  ["#PED-000244", "Transportes del Sur Ltda.", "En preparación", "$ 86.500", "24 May 2024"],
  ["#PED-000243", "Industrias MetalSur", "Listo para retiro", "$ 234.800", "24 May 2024"],
  ["#PED-000242", "Constructora Andes SPA", "Pendiente", "$ 78.650", "23 May 2024"],
  ["#PED-000241", "Maestranza El Roble", "En preparación", "$ 145.200", "23 May 2024"],
];

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-soft text-navy lg:flex">
      <AdminSidebar />
      <div className="min-w-0 flex-1">
        <AdminTopbar />
        <main className="px-4 py-8 sm:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-black tracking-tight">Dashboard</h1>
              <p className="mt-2 text-slate-500">Resumen general de la gestión de Empaquetaduras Lina Ceballos</p>
            </div>
            <select className="rounded-md border border-zinc-200 bg-white px-4 py-3 text-sm font-bold shadow-sm">
              <option>19 May 2024 - 25 May 2024</option>
            </select>
          </div>

          <section className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <KpiCard label="Pedidos pendientes" value="24" trend="+20%" tone="orange" />
            <KpiCard label="Productos activos" value="186" trend="+8%" />
            <KpiCard label="Bajo stock" value="12" trend="-5%" tone="orange" />
            <KpiCard label="Consultas de fabricación" value="17" trend="+13%" />
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_1.08fr]">
            <article className="rounded-lg border border-zinc-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-zinc-200 p-5">
                <h2 className="text-xl font-black">Pedidos recientes</h2>
                <a className="text-sm font-bold text-orange-500" href="#">Ver todos</a>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left text-sm">
                  <thead className="bg-zinc-50 text-navy">
                    <tr>
                      {["N° pedido", "Cliente", "Estado", "Total", "Fecha"].map((head) => (
                        <th key={head} className="px-5 py-3 font-extrabold">{head}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order[0]} className="border-t border-zinc-100">
                        {order.map((cell, index) => (
                          <td key={cell} className="px-5 py-4">
                            {index === 2 ? (
                              <span className="rounded bg-orange-50 px-2 py-1 text-xs font-bold text-orange-600">{cell}</span>
                            ) : (
                              cell
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="rounded-lg border border-zinc-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-zinc-200 p-5">
                <h2 className="text-xl font-black">Productos con bajo stock</h2>
                <a className="text-sm font-bold text-orange-500" href="#">Ver todos</a>
              </div>
              <div className="divide-y divide-zinc-100">
                {products.slice(4, 9).map((product, index) => (
                  <div key={product.slug} className="grid grid-cols-[1fr_120px_120px_90px] items-center gap-4 px-5 py-3 text-sm">
                    <div className="flex items-center gap-3">
                      <div className="h-11 w-14 rounded bg-zinc-50">
                        <ProductVisual visual={product.visual} className="scale-50" />
                      </div>
                      <strong>{product.name}</strong>
                    </div>
                    <span>{index + 3} unidades</span>
                    <span>{10 + index * 3} unidades</span>
                    <span className={`rounded px-2 py-1 text-center text-xs font-bold ${index < 2 ? "bg-red-50 text-red-600" : "bg-orange-50 text-orange-600"}`}>
                      {index < 2 ? "Crítico" : "Bajo"}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[.9fr_1.1fr_1.1fr]">
            <article className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black">Consultas de fabricación recientes</h2>
                <a className="text-sm font-bold text-orange-500" href="#">Ver todas</a>
              </div>
              <div className="mt-4 space-y-4 text-sm">
                {["#CONS-00058 Minera Los Andes", "#CONS-00057 Taller Industrial Vásquez", "#CONS-00056 AgroServicios del Valle", "#CONS-00055 Metalúrgica Danver"].map((item) => (
                  <div key={item} className="flex justify-between border-b border-zinc-100 pb-3 last:border-b-0">
                    <span>{item}</span>
                    <span className="rounded bg-blue-50 px-2 py-1 text-xs font-bold text-blue-600">Nueva</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-black">Ventas por semana</h2>
              <div className="mt-6 flex h-52 items-end gap-4 border-b border-l border-zinc-200 px-4">
                {[25, 43, 70, 28, 82, 48, 90].map((height, index) => (
                  <span key={index} className="flex-1 rounded-t bg-gradient-to-t from-orange-100 to-orange-500" style={{ height: `${height}%` }} />
                ))}
              </div>
              <p className="mt-4 text-sm text-slate-500">Total semanal</p>
              <p className="text-3xl font-black">$ 2.145.600</p>
            </article>

            <article className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-black">Distribución de pedidos por estado</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-[190px_1fr] md:items-center">
                <div className="mx-auto h-40 w-40 rounded-full bg-[conic-gradient(#ff5a14_0_36%,#0b67b2_36%_63%,#1db45a_63%_87%,#94a3b8_87%)] p-10">
                  <div className="h-full w-full rounded-full bg-white" />
                </div>
                <div className="space-y-3 text-sm">
                  {["Pendiente 24 (36%)", "En preparación 18 (27%)", "Listo para retiro 16 (24%)", "Cancelado 5 (8%)"].map((item) => (
                    <div key={item} className="flex justify-between">
                      <span>{item}</span>
                    </div>
                  ))}
                  <div className="border-t border-zinc-200 pt-3 font-black">Total 63 pedidos</div>
                </div>
              </div>
            </article>
          </section>
        </main>
      </div>
    </div>
  );
}
