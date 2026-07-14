import { AdminSidebar } from "@/components/AdminSidebar";
import { AdminTopbar } from "@/components/AdminTopbar";

const contentAreas = [
  {
    title: "Portada",
    description: "Imagenes principales, slider de inicio y textos destacados del home.",
  },
  {
    title: "Slider principal",
    description: "Slides con imagen, titulo, texto y llamado a la accion para la primera pantalla.",
  },
  {
    title: "Fabricacion a medida",
    description: "Contenido editable para explicar el servicio de fabricacion individual.",
  },
  {
    title: "Textos generales",
    description: "Bloques informativos del sitio, beneficios, mensajes comerciales e imagenes de apoyo.",
  },
];

export default function AdminContenidoPage() {
  return (
    <div className="min-h-screen bg-soft text-navy lg:flex">
      <AdminSidebar />
      <div className="min-w-0 flex-1">
        <AdminTopbar />
        <main className="px-4 py-8 sm:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-extrabold uppercase text-orange-500">Administracion</p>
              <h1 className="mt-1 text-4xl font-black tracking-tight">Contenido del sitio</h1>
              <p className="mt-2 max-w-2xl text-slate-500">
                Base preparada para gestionar portada, slider, textos e imagenes del sitio en una siguiente etapa.
              </p>
            </div>
            <span className="rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm font-bold text-slate-600 shadow-sm">
              Modulo preparado
            </span>
          </div>

          <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {contentAreas.map((area) => (
              <article key={area.title} className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
                <div className="grid h-12 w-12 place-items-center rounded-md bg-orange-50 text-xl font-black text-orange-500">
                  {area.title.slice(0, 1)}
                </div>
                <h2 className="mt-4 text-lg font-black">{area.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">{area.description}</p>
              </article>
            ))}
          </section>

          <section className="mt-8 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
            <h2 className="text-xl font-black">Alcance futuro</h2>
            <div className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
              <div className="rounded-md bg-zinc-50 p-4">Imagen o imagenes de portada.</div>
              <div className="rounded-md bg-zinc-50 p-4">Texto de cada slide del home.</div>
              <div className="rounded-md bg-zinc-50 p-4">Seccion de fabricacion a medida.</div>
              <div className="rounded-md bg-zinc-50 p-4">Otros textos e imagenes del sitio.</div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
