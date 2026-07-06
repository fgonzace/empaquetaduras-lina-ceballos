import Link from "next/link";
import { WhatsAppButton } from "./WhatsAppButton";

export function HeroSection({
  title = "Venta y fabricación de empaquetaduras automotrices",
  subtitle = "Productos individuales, de calidad y listos para tu vehículo. Retiro en tienda.",
  fabrication = false,
}: {
  title?: string;
  subtitle?: string;
  fabrication?: boolean;
}) {
  return (
    <section className="overflow-hidden bg-navy text-white">
      <div className="mx-auto grid max-w-7xl items-stretch lg:grid-cols-[1fr_1.15fr]">
        <div className="relative z-10 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <h1 className="max-w-2xl text-4xl font-black leading-tight tracking-tight md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-xl text-lg leading-8 text-blue-100">{subtitle}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            {fabrication ? (
              <>
                <a href="#consulta" className="rounded-md bg-orange-500 px-6 py-3 text-center font-extrabold text-white hover:bg-orange-600">
                  Enviar consulta
                </a>
                <WhatsAppButton label="Hablar por WhatsApp" outline />
              </>
            ) : (
              <>
                <Link href="/catalogo" className="rounded-md bg-orange-500 px-6 py-3 text-center font-extrabold text-white hover:bg-orange-600">
                  Ver catálogo
                </Link>
                <Link href="/fabricacion" className="rounded-md border border-white/60 px-6 py-3 text-center font-extrabold text-white hover:border-orange-500">
                  Consultar fabricación
                </Link>
              </>
            )}
          </div>
          <div className="mt-10 grid gap-4 text-sm sm:grid-cols-3">
            {["Calidad garantizada", "Amplio stock", "Retiro en tienda"].map((item) => (
              <div key={item} className="border-l border-white/20 pl-4">
                <p className="font-bold">{item}</p>
                <p className="mt-1 text-blue-100">Servicio simple y confiable.</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative min-h-72 bg-[radial-gradient(circle_at_40%_35%,#f97316_0_2%,transparent_18%),linear-gradient(135deg,rgba(2,6,23,.05),rgba(2,6,23,.88)),repeating-linear-gradient(145deg,#334155_0_12px,#111827_12px_24px)]">
          <div className="absolute inset-0 bg-[linear-gradient(110deg,#001b3c_0_24%,transparent_24%)]" />
          <div className="absolute left-1/2 top-1/2 h-44 w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-[4rem] border-[18px] border-zinc-300/85 shadow-2xl">
            <span className="absolute left-10 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full border-[18px] border-navy bg-zinc-200" />
            <span className="absolute left-48 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full border-[18px] border-navy bg-zinc-200" />
            <span className="absolute right-10 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full border-[18px] border-navy bg-zinc-200" />
            <span className="absolute inset-x-8 top-3 h-1 rounded bg-orange-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
