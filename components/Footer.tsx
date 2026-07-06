import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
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
          <p className="mt-4 text-sm text-blue-100">Maipu 185<br />Concepcion, Bio Bio</p>
          <p className="mt-3 text-sm text-blue-100">+56 9 1234 5678</p>
          <p className="mt-3 text-sm text-blue-100">empaquetadurasceballos2020@gmail.com</p>
        </div>
        <div>
          <h3 className="font-bold">Horario de atención</h3>
          <p className="mt-4 text-sm text-blue-100">Lunes a Viernes<br />09:00 a 18:00 hrs.</p>
          <p className="mt-3 text-sm text-blue-100">Sábados<br />09:00 a 14:00 hrs.</p>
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
          <p className="mt-4 text-sm leading-6 text-blue-100">Haz tu pedido online y retíralo en nuestra tienda.</p>
          <p className="mt-3 text-sm font-extrabold text-orange-500">Rápido, fácil y seguro.</p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-blue-100">
        © 2026 Empaquetaduras Lina Ceballos. Todos los derechos reservados.
      </div>
    </footer>
  );
}
