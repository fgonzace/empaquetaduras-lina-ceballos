import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { createManufacturingRequest } from "@/app/fabricacion/actions";

const steps = [
  ["Consulta", "Envíanos los datos de tu vehículo, muestra, plano o medida."],
  ["Evaluación", "Revisamos material, factibilidad y tiempos de entrega."],
  ["Fabricación", "Producimos tu empaquetadura con precisión."],
  ["Retiro en tienda", "Te avisamos cuando esté lista para retirar."],
];

export default function FabricationPage() {
  return (
    <>
      <Header />
      <main className="bg-white">
        <HeroSection
          fabrication
          title="Fabricación de empaquetaduras a medida"
          subtitle="Fabricamos empaquetaduras según muestra, plano o medida, garantizando un ajuste perfecto y la mejor calidad."
        />

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-black text-navy">Así es nuestro proceso de fabricación</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {steps.map(([title, text], index) => (
              <article key={title} className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-navy text-sm font-black text-white">{index + 1}</span>
                <h3 className="mt-4 font-extrabold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="consulta" className="mx-auto grid max-w-7xl gap-6 px-4 pb-10 sm:px-6 lg:grid-cols-[1.5fr_.8fr] lg:px-8">
          <form action={createManufacturingRequest} className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-black text-navy">Cuéntanos qué necesitas</h2>
            <p className="mt-1 text-sm text-slate-500">Completa el formulario y nos pondremos en contacto contigo.</p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <label className="text-sm font-bold text-navy">Nombre *<input name="name" required className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2 font-normal" placeholder="Ej. Juan Pérez" /></label>
              <label className="text-sm font-bold text-navy">Teléfono *<input name="phone" required className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2 font-normal" placeholder="+56 9 1234 5678" /></label>
              <label className="text-sm font-bold text-navy">Correo electrónico<input name="email" type="email" className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2 font-normal" placeholder="correo@ejemplo.cl" /></label>
              <label className="text-sm font-bold text-navy">Marca del vehículo *<input name="vehicleBrand" required className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2 font-normal" placeholder="Ej. Hyundai" /></label>
              <label className="text-sm font-bold text-navy">Modelo *<input name="vehicleModel" required className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2 font-normal" placeholder="Ej. Tucson" /></label>
              <label className="text-sm font-bold text-navy">Año<input name="vehicleYear" type="number" min={1900} className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2 font-normal" placeholder="Ej. 2018" /></label>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <label className="text-sm font-bold text-navy">
                Motor *
                <input name="engine" required className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2 font-normal" placeholder="Ej. 2.8 Diésel" />
              </label>
              <label className="text-sm font-bold text-navy">
                Tipo de empaquetadura *
                <select name="gasketType" required className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2 font-normal">
                  <option>Empaquetadura de culata</option>
                  <option>Empaquetadura tapa válvula</option>
                  <option>Empaquetadura de cárter</option>
                  <option>Otra empaquetadura individual</option>
                </select>
              </label>
            </div>
            <label className="mt-4 block text-sm font-bold text-navy">
              Descripción de la solicitud *
              <textarea name="description" required className="mt-2 min-h-28 w-full rounded-md border border-zinc-200 px-3 py-2 font-normal" placeholder="Describe la pieza, medidas, referencia, material, etc." />
            </label>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
              {[
                ["WHATSAPP", "WhatsApp"],
                ["TELEFONO", "Llamada telefónica"],
                ["EMAIL", "Correo electrónico"],
              ].map(([value, label], index) => (
                <label key={value} className="flex items-center gap-2">
                  <input type="radio" name="contactPref" value={value} defaultChecked={index === 0} />
                  {label}
                </label>
              ))}
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <button className="rounded-md bg-orange-500 px-5 py-3 font-extrabold text-white hover:bg-orange-600">Enviar consulta</button>
              <WhatsAppButton label="Hablar por WhatsApp" outline />
            </div>
          </form>

          <aside className="space-y-5">
            <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
              {["Atención personalizada", "Fabricación a medida", "Materiales de calidad", "Retiro en tienda"].map((item) => (
                <div key={item} className="border-b border-zinc-200 py-4 first:pt-0 last:border-b-0">
                  <h3 className="font-extrabold text-navy">{item}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">Te asesoramos en cada paso para encontrar la mejor solución.</p>
                </div>
              ))}
            </div>
          </aside>
        </section>
      </main>
      <Footer />
    </>
  );
}
