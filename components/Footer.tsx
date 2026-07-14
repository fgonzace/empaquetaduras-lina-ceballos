import Link from "next/link";
import { getBusinessSettings } from "@/lib/business-settings";
import { BrandLogo } from "./BrandLogo";

export async function Footer() {
  const settings = await getBusinessSettings();

  return (
    <footer id="contacto" className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-1">
          <BrandLogo compact />
          <p className="mt-4 text-sm leading-6 text-blue-100">
            Venta y fabricación de empaquetaduras automotrices. Productos individuales y servicio de fabricación a medida.
          </p>
        </div>
        <div>
          <h3 className="font-bold">Información de contacto</h3>
          <p className="mt-4 text-sm text-blue-100">{settings.address}<br />{settings.city}</p>
          <p className="mt-3 text-sm text-blue-100">{settings.phone}</p>
          <p className="mt-3 text-sm text-blue-100">{settings.email}</p>
        </div>
        <div>
          <h3 className="font-bold">Horario de atención</h3>
          <p className="mt-4 text-sm text-blue-100">{settings.weekdayHours}</p>
          <p className="mt-3 text-sm text-blue-100">{settings.saturdayHours}</p>
        </div>
        <div>
          <h3 className="font-bold">Enlaces rápidos</h3>
          <div className="mt-4 flex flex-col gap-2 text-sm text-blue-100">
            <Link href="/">Inicio</Link>
            <Link href="/catalogo">Catálogo</Link>
            <Link href="/fabricacion">Fabricación</Link>
            <Link href="/carrito">Carrito</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Retiro en tienda</h3>
          <p className="mt-4 text-sm leading-6 text-blue-100">{settings.pickupMessage}</p>
          <p className="mt-3 text-sm font-extrabold text-orange-500">Rápido, fácil y seguro.</p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-blue-100">
        © 2026 {settings.businessName}. Todos los derechos reservados.
      </div>
    </footer>
  );
}
