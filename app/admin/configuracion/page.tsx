import { AdminSidebar } from "@/components/AdminSidebar";
import { AdminTopbar } from "@/components/AdminTopbar";
import { updateBusinessSettings } from "@/app/admin/configuracion/actions";
import { getBusinessSettings, whatsappUrl } from "@/lib/business-settings";

export default async function AdminConfiguracionPage() {
  const settings = await getBusinessSettings();

  return (
    <div className="min-h-screen bg-soft text-navy lg:flex">
      <AdminSidebar />
      <div className="min-w-0 flex-1">
        <AdminTopbar />
        <main className="px-4 py-8 sm:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-extrabold uppercase text-orange-500">Administracion</p>
              <h1 className="mt-1 text-4xl font-black tracking-tight">Configuracion</h1>
              <p className="mt-2 max-w-2xl text-slate-500">Datos visibles del negocio, contacto y retiro en tienda.</p>
            </div>
            <a href={whatsappUrl(settings.whatsapp)} className="rounded-md border border-green-500 px-4 py-3 text-sm font-extrabold text-green-600">
              Probar WhatsApp
            </a>
          </div>

          <form action={updateBusinessSettings} className="mt-8 grid gap-6 xl:grid-cols-[1fr_.8fr]">
            <section className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black">Datos generales</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold">
                  Nombre del negocio
                  <input name="businessName" defaultValue={settings.businessName} className="rounded-md border border-zinc-200 px-3 py-3 text-sm" />
                </label>
                <label className="grid gap-2 text-sm font-bold">
                  Email
                  <input name="email" type="email" defaultValue={settings.email} className="rounded-md border border-zinc-200 px-3 py-3 text-sm" />
                </label>
                <label className="grid gap-2 text-sm font-bold">
                  Telefono
                  <input name="phone" defaultValue={settings.phone} className="rounded-md border border-zinc-200 px-3 py-3 text-sm" />
                </label>
                <label className="grid gap-2 text-sm font-bold">
                  WhatsApp
                  <input name="whatsapp" defaultValue={settings.whatsapp} className="rounded-md border border-zinc-200 px-3 py-3 text-sm" />
                </label>
                <label className="grid gap-2 text-sm font-bold">
                  Direccion
                  <input name="address" defaultValue={settings.address} className="rounded-md border border-zinc-200 px-3 py-3 text-sm" />
                </label>
                <label className="grid gap-2 text-sm font-bold">
                  Ciudad
                  <input name="city" defaultValue={settings.city} className="rounded-md border border-zinc-200 px-3 py-3 text-sm" />
                </label>
              </div>
            </section>

            <section className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black">Retiro y horarios</h2>
              <div className="mt-5 grid gap-4">
                <label className="grid gap-2 text-sm font-bold">
                  Horario lunes a viernes
                  <input name="weekdayHours" defaultValue={settings.weekdayHours} className="rounded-md border border-zinc-200 px-3 py-3 text-sm" />
                </label>
                <label className="grid gap-2 text-sm font-bold">
                  Horario sabado
                  <input name="saturdayHours" defaultValue={settings.saturdayHours} className="rounded-md border border-zinc-200 px-3 py-3 text-sm" />
                </label>
                <label className="grid gap-2 text-sm font-bold">
                  Mensaje retiro en tienda
                  <textarea name="pickupMessage" defaultValue={settings.pickupMessage} rows={5} className="rounded-md border border-zinc-200 px-3 py-3 text-sm" />
                </label>
              </div>
            </section>

            <section className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm xl:col-span-2">
              <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <h2 className="text-xl font-black">Guardar cambios</h2>
                  <p className="mt-1 text-sm text-slate-500">Estos datos se usan en secciones publicas como el footer y mensajes de contacto.</p>
                </div>
                <button className="rounded-md bg-orange-500 px-6 py-3 text-sm font-extrabold text-white transition hover:bg-orange-600">
                  Guardar configuracion
                </button>
              </div>
            </section>
          </form>
        </main>
      </div>
    </div>
  );
}
