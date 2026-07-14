import { AdminSidebar } from "@/components/AdminSidebar";
import { AdminTopbar } from "@/components/AdminTopbar";
import { StatusBadge } from "@/components/StatusBadge";
import { updateCustomerNotes } from "@/app/admin/clientes/actions";
import { formatPrice } from "@/lib/catalog-data";
import { prisma } from "@/lib/prisma";

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("es-CL", {
    dateStyle: "medium",
  }).format(value);
}

type SearchParams = Promise<{ q?: string }>;

type CustomerWithActivity = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  document: string | null;
  notes: string | null;
  createdAt: Date;
  orders: {
    orderNumber: string;
    createdAt: Date;
    total: { toString(): string };
    status: string;
  }[];
  manufacturingRequests: {
    requestNumber: string;
    createdAt: Date;
    vehicleBrand: string;
    vehicleModel: string;
    status: string;
  }[];
  _count: {
    orders: number;
    manufacturingRequests: number;
  };
};

function findCustomers(query?: string) {
  return prisma.customer.findMany({
    where: query
      ? {
          OR: [
            { name: { contains: query, mode: "insensitive" } },
            { phone: { contains: query, mode: "insensitive" } },
            { email: { contains: query, mode: "insensitive" } },
          ],
        }
      : undefined,
    include: {
      orders: {
        orderBy: { createdAt: "desc" },
        take: 3,
      },
      manufacturingRequests: {
        orderBy: { createdAt: "desc" },
        take: 3,
      },
      _count: {
        select: {
          orders: true,
          manufacturingRequests: true,
        },
      },
    },
    orderBy: { updatedAt: "desc" },
    take: 80,
  });
}

export default async function AdminClientesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const query = params.q?.trim();

  const [customers, totalCustomers, customersWithOrders, customersWithManufacturing] = await Promise.all([
    findCustomers(query),
    prisma.customer.count(),
    prisma.customer.count({
      where: {
        orders: {
          some: {},
        },
      },
    }),
    prisma.customer.count({
      where: {
        manufacturingRequests: {
          some: {},
        },
      },
    }),
  ]);

  return (
    <div className="min-h-screen bg-soft text-navy lg:flex">
      <AdminSidebar />
      <div className="min-w-0 flex-1">
        <AdminTopbar />
        <main className="px-4 py-8 sm:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-extrabold uppercase text-orange-500">Administracion</p>
              <h1 className="mt-1 text-4xl font-black tracking-tight">Clientes</h1>
              <p className="mt-2 max-w-2xl text-slate-500">Consulta contactos, historial de pedidos y solicitudes de fabricacion.</p>
            </div>
            <form className="grid gap-2 sm:grid-cols-[280px_auto]">
              <input
                name="q"
                defaultValue={query || ""}
                className="rounded-md border border-zinc-200 bg-white px-4 py-3 text-sm shadow-sm"
                placeholder="Buscar por nombre, telefono o email"
              />
              <button className="rounded-md bg-orange-500 px-4 py-3 text-sm font-extrabold text-white shadow-sm">Buscar</button>
            </form>
          </div>

          <section className="mt-8 grid gap-3 md:grid-cols-3">
            <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-extrabold uppercase text-slate-500">Clientes registrados</p>
              <p className="mt-2 text-3xl font-black">{totalCustomers}</p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-extrabold uppercase text-slate-500">Con pedidos</p>
              <p className="mt-2 text-3xl font-black">{customersWithOrders}</p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-extrabold uppercase text-slate-500">Con fabricacion</p>
              <p className="mt-2 text-3xl font-black">{customersWithManufacturing}</p>
            </div>
          </section>

          <section className="mt-6 rounded-lg border border-zinc-200 bg-white shadow-sm">
            <div className="flex flex-col gap-2 border-b border-zinc-200 p-5 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-xl font-black">Listado de clientes</h2>
              {query ? <a href="/admin/clientes" className="text-sm font-bold text-orange-500">Limpiar busqueda</a> : null}
            </div>
            {customers.length === 0 ? (
              <div className="p-8 text-center text-slate-500">No hay clientes para mostrar.</div>
            ) : (
              <div className="divide-y divide-zinc-100">
                {customers.map((customer: CustomerWithActivity) => {
                  const latestOrder = customer.orders[0];
                  const latestRequest = customer.manufacturingRequests[0];

                  return (
                    <article key={customer.id} className="grid gap-5 p-5 xl:grid-cols-[minmax(280px,360px)_1fr_320px]">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-black">{customer.name}</h3>
                          <StatusBadge tone={customer._count.orders > 0 ? "green" : "slate"}>
                            {customer._count.orders > 0 ? "Cliente con pedidos" : "Sin pedidos"}
                          </StatusBadge>
                        </div>
                        <div className="mt-4 rounded-md bg-zinc-50 p-4 text-sm">
                          <p className="font-bold text-slate-500">Contacto</p>
                          <p className="mt-2 font-black">{customer.phone}</p>
                          {customer.email ? <p className="text-slate-600">{customer.email}</p> : null}
                          {customer.document ? <p className="text-slate-600">Documento: {customer.document}</p> : null}
                          <p className="mt-3 text-xs text-slate-500">Registrado: {formatDate(customer.createdAt)}</p>
                        </div>
                      </div>

                      <div className="grid gap-4 lg:grid-cols-2">
                        <div className="rounded-md border border-zinc-200 p-4">
                          <div className="flex items-center justify-between">
                            <h4 className="font-black">Pedidos</h4>
                            <StatusBadge tone="blue">{customer._count.orders}</StatusBadge>
                          </div>
                          {latestOrder ? (
                            <div className="mt-4 text-sm">
                              <p className="font-bold">{latestOrder.orderNumber}</p>
                              <p className="mt-1 text-slate-500">{formatDate(latestOrder.createdAt)}</p>
                              <p className="mt-2 text-lg font-black text-orange-500">{formatPrice(Number(latestOrder.total.toString()))}</p>
                              <p className="mt-1 text-xs font-bold text-slate-500">{latestOrder.status}</p>
                            </div>
                          ) : (
                            <p className="mt-4 text-sm text-slate-500">Sin pedidos registrados.</p>
                          )}
                        </div>

                        <div className="rounded-md border border-zinc-200 p-4">
                          <div className="flex items-center justify-between">
                            <h4 className="font-black">Fabricacion</h4>
                            <StatusBadge tone="orange">{customer._count.manufacturingRequests}</StatusBadge>
                          </div>
                          {latestRequest ? (
                            <div className="mt-4 text-sm">
                              <p className="font-bold">{latestRequest.requestNumber}</p>
                              <p className="mt-1 text-slate-500">{formatDate(latestRequest.createdAt)}</p>
                              <p className="mt-2 font-bold">{latestRequest.vehicleBrand} {latestRequest.vehicleModel}</p>
                              <p className="mt-1 text-xs font-bold text-slate-500">{latestRequest.status}</p>
                            </div>
                          ) : (
                            <p className="mt-4 text-sm text-slate-500">Sin solicitudes registradas.</p>
                          )}
                        </div>
                      </div>

                      <form action={updateCustomerNotes} className="rounded-md border border-zinc-200 p-4">
                        <input type="hidden" name="id" value={customer.id} />
                        <label className="grid gap-2 text-sm font-bold">
                          Notas internas
                          <textarea
                            name="notes"
                            defaultValue={customer.notes || ""}
                            rows={7}
                            className="rounded-md border border-zinc-200 px-3 py-2 text-sm"
                            placeholder="Preferencias, medidas habituales, comentarios de atencion..."
                          />
                        </label>
                        <button className="mt-4 w-full rounded-md bg-orange-500 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-orange-600">
                          Guardar notas
                        </button>
                      </form>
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
