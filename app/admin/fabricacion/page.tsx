import { AdminSidebar } from "@/components/AdminSidebar";
import { AdminTopbar } from "@/components/AdminTopbar";
import { StatusBadge } from "@/components/StatusBadge";
import { updateManufacturingRequest } from "@/app/admin/fabricacion/actions";
import { prisma } from "@/lib/prisma";

const statuses = ["NUEVA", "EN_REVISION", "RESPONDIDA", "CERRADA"] as const;

type ManufacturingStatus = (typeof statuses)[number];

const statusLabels: Record<string, string> = {
  NUEVA: "Nueva",
  EN_REVISION: "En revision",
  RESPONDIDA: "Respondida",
  CERRADA: "Cerrada",
};

const statusTones: Record<string, "green" | "orange" | "red" | "blue" | "slate"> = {
  NUEVA: "orange",
  EN_REVISION: "blue",
  RESPONDIDA: "green",
  CERRADA: "slate",
};

const contactLabels: Record<string, string> = {
  WHATSAPP: "WhatsApp",
  TELEFONO: "Telefono",
  EMAIL: "Email",
};

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("es-CL", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(value);
}

type SearchParams = Promise<{ estado?: string }>;

type ManufacturingRequestRow = {
  id: string;
  requestNumber: string;
  status: string;
  createdAt: Date;
  name: string;
  phone: string;
  email: string | null;
  contactPref: string;
  vehicleBrand: string;
  vehicleModel: string;
  vehicleYear: number | null;
  engine: string;
  gasketType: string;
  description: string;
  adminNotes: string | null;
};

type StatusCount = {
  status: string;
  _count: { status: number };
};

export default async function AdminFabricacionPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const selectedStatus = statuses.includes((params.estado || "") as ManufacturingStatus) ? (params.estado as ManufacturingStatus) : undefined;

  const [requests, counts] = await Promise.all([
    prisma.manufacturingRequest.findMany({
      where: selectedStatus ? { status: selectedStatus } : undefined,
      orderBy: { createdAt: "desc" },
      take: 60,
    }),
    prisma.manufacturingRequest.groupBy({
      by: ["status"],
      _count: { status: true },
    }),
  ]);

  const typedCounts = counts as StatusCount[];
  const typedRequests = requests as ManufacturingRequestRow[];
  const countByStatus = new Map(typedCounts.map((item) => [item.status, item._count.status]));
  const total = typedCounts.reduce((sum, item) => sum + item._count.status, 0);

  return (
    <div className="min-h-screen bg-soft text-navy lg:flex">
      <AdminSidebar />
      <div className="min-w-0 flex-1">
        <AdminTopbar />
        <main className="px-4 py-8 sm:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-extrabold uppercase text-orange-500">Administracion</p>
              <h1 className="mt-1 text-4xl font-black tracking-tight">Consultas de fabricacion</h1>
              <p className="mt-2 max-w-2xl text-slate-500">Revisa solicitudes a medida y coordina respuesta con el cliente.</p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm font-bold shadow-sm">
              {total} solicitudes registradas
            </div>
          </div>

          <section className="mt-8 grid gap-3 md:grid-cols-4">
            {statuses.map((status) => (
              <a
                key={status}
                href={`/admin/fabricacion?estado=${status}`}
                className={`rounded-lg border bg-white p-4 shadow-sm transition ${selectedStatus === status ? "border-orange-500" : "border-zinc-200 hover:border-orange-200"}`}
              >
                <p className="text-xs font-extrabold uppercase text-slate-500">{statusLabels[status]}</p>
                <p className="mt-2 text-3xl font-black">{countByStatus.get(status) || 0}</p>
              </a>
            ))}
          </section>

          <div className="mt-4">
            <a href="/admin/fabricacion" className="text-sm font-bold text-orange-500">Ver todas las solicitudes</a>
          </div>

          <section className="mt-6 rounded-lg border border-zinc-200 bg-white shadow-sm">
            <div className="border-b border-zinc-200 p-5">
              <h2 className="text-xl font-black">Solicitudes recibidas</h2>
            </div>
            {typedRequests.length === 0 ? (
              <div className="p-8 text-center text-slate-500">No hay solicitudes para mostrar.</div>
            ) : (
              <div className="divide-y divide-zinc-100">
                {typedRequests.map((request) => (
                  <article key={request.id} className="grid gap-5 p-5 xl:grid-cols-[minmax(280px,420px)_1fr_320px]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-black">{request.requestNumber}</h3>
                        <StatusBadge tone={statusTones[request.status]}>{statusLabels[request.status]}</StatusBadge>
                      </div>
                      <p className="mt-2 text-sm text-slate-500">{formatDate(request.createdAt)}</p>
                      <div className="mt-4 rounded-md bg-zinc-50 p-4 text-sm">
                        <p className="font-black">{request.name}</p>
                        <p className="mt-1 text-slate-600">{request.phone}</p>
                        {request.email ? <p className="text-slate-600">{request.email}</p> : null}
                        <p className="mt-2 font-bold text-orange-600">Contacto: {contactLabels[request.contactPref]}</p>
                      </div>
                    </div>

                    <div className="rounded-md border border-zinc-200 p-4 text-sm">
                      <h4 className="font-black text-navy">Vehiculo y solicitud</h4>
                      <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                        <div><dt className="text-slate-500">Marca</dt><dd className="font-bold">{request.vehicleBrand}</dd></div>
                        <div><dt className="text-slate-500">Modelo</dt><dd className="font-bold">{request.vehicleModel}</dd></div>
                        <div><dt className="text-slate-500">Ano</dt><dd className="font-bold">{request.vehicleYear || "Consultar"}</dd></div>
                        <div><dt className="text-slate-500">Motor</dt><dd className="font-bold">{request.engine}</dd></div>
                        <div className="sm:col-span-2"><dt className="text-slate-500">Tipo</dt><dd className="font-bold">{request.gasketType}</dd></div>
                      </dl>
                      <p className="mt-4 leading-6 text-slate-600">{request.description}</p>
                    </div>

                    <form action={updateManufacturingRequest} className="rounded-md border border-zinc-200 p-4">
                      <input type="hidden" name="id" value={request.id} />
                      <label className="grid gap-2 text-sm font-bold">
                        Estado
                        <select name="status" defaultValue={request.status} className="rounded-md border border-zinc-200 px-3 py-2 text-sm">
                          {statuses.map((status) => (
                            <option key={status} value={status}>{statusLabels[status]}</option>
                          ))}
                        </select>
                      </label>
                      <label className="mt-4 grid gap-2 text-sm font-bold">
                        Notas internas
                        <textarea name="adminNotes" defaultValue={request.adminNotes || ""} rows={5} className="rounded-md border border-zinc-200 px-3 py-2 text-sm" placeholder="Material, precio estimado, respuesta entregada..." />
                      </label>
                      <button className="mt-4 w-full rounded-md bg-orange-500 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-orange-600">
                        Guardar cambios
                      </button>
                    </form>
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
