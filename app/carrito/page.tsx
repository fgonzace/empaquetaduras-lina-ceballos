import { BenefitCard } from "@/components/BenefitCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductVisual } from "@/components/ProductVisual";
import { benefits, formatPrice, products } from "@/lib/mock-data";
import Link from "next/link";

const cartItems = [products[0], products[2], products[4]];
const total = cartItems.reduce((sum, product) => sum + product.price, 0);

export default function CartPage() {
  return (
    <>
      <Header cartCount={3} />
      <main className="bg-white">
        <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1.6fr_.95fr] lg:px-8">
          <div>
            <h1 className="text-4xl font-black text-navy">Tu carrito</h1>
            <div className="mt-4 rounded-lg border border-blue-300 bg-blue-50 p-5">
              <h2 className="font-extrabold text-navy">Primera versión: solo trabajamos con retiro en tienda.</h2>
              <p className="mt-1 text-sm text-slate-600">Realiza tu pedido y retíralo en nuestras instalaciones.</p>
            </div>

            <div className="mt-6 overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm">
              <div className="hidden grid-cols-[1fr_130px_150px_130px_80px] bg-zinc-50 px-4 py-3 text-sm font-extrabold text-navy md:grid">
                <span>Producto</span><span>Precio</span><span>Cantidad</span><span>Subtotal</span><span>Acciones</span>
              </div>
              {cartItems.map((product) => (
                <div key={product.slug} className="grid gap-4 border-t border-zinc-200 p-4 md:grid-cols-[1fr_130px_150px_130px_80px] md:items-center">
                  <div className="flex items-center gap-4">
                    <div className="h-20 w-20 rounded-md border border-zinc-200 bg-zinc-50">
                      <ProductVisual visual={product.visual} className="scale-75" />
                    </div>
                    <div>
                      <h2 className="font-extrabold text-navy">{product.name}</h2>
                      <p className="text-sm text-slate-500">{product.description}</p>
                      <p className="mt-1 text-sm font-bold text-green-600">En stock</p>
                    </div>
                  </div>
                  <p className="font-extrabold">{formatPrice(product.price)}</p>
                  <div className="flex w-fit items-center rounded-md border border-zinc-200">
                    <button className="px-4 py-2 font-bold">−</button>
                    <span className="border-x border-zinc-200 px-4 py-2 font-bold">1</span>
                    <button className="px-4 py-2 font-bold">+</button>
                  </div>
                  <p className="font-extrabold">{formatPrice(product.price)}</p>
                  <button className="font-black text-orange-500">Eliminar</button>
                </div>
              ))}
            </div>

            <Link href="/catalogo" className="mt-5 inline-flex rounded-md border border-navy px-4 py-2 font-bold text-navy">Seguir comprando</Link>
            <div className="mt-5 rounded-lg border border-zinc-200 p-5">
              <h2 className="font-extrabold text-navy">Información importante</h2>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
                <li>Solo realizamos ventas con retiro en tienda.</li>
                <li>Tu pedido estará listo para retiro dentro de nuestro horario de atención.</li>
                <li>Te notificaremos cuando el pedido esté disponible.</li>
              </ul>
            </div>
          </div>

          <aside className="h-fit rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-black text-navy">Resumen del pedido</h2>
            <div className="mt-5 space-y-3 border-b border-zinc-200 pb-5 text-sm">
              <div className="flex justify-between"><span>Subtotal (3 productos)</span><strong>{formatPrice(total)}</strong></div>
              <div className="flex justify-between"><span>Descuento</span><strong>$0</strong></div>
            </div>
            <div className="mt-5 flex justify-between">
              <span className="text-xl font-black text-navy">Total</span>
              <span className="text-3xl font-black text-orange-500">{formatPrice(total)}</span>
            </div>
            <div className="mt-6 rounded-lg border border-orange-200 bg-orange-50 p-5">
              <h3 className="text-xl font-black text-navy">Retiro en tienda</h3>
              <p className="mt-1 text-sm text-slate-600">Tu pedido estará listo para retiro en nuestras instalaciones.</p>
            </div>
            <div className="mt-5 rounded-lg border border-zinc-200 p-5">
              <h3 className="font-extrabold text-navy">Información para el retiro</h3>
              <div className="mt-4 grid gap-3">
                <input className="rounded-md border border-zinc-200 px-3 py-2 text-sm" placeholder="Nombre completo *" />
                <input className="rounded-md border border-zinc-200 px-3 py-2 text-sm" placeholder="Teléfono *" />
                <input className="rounded-md border border-zinc-200 px-3 py-2 text-sm" placeholder="Correo electrónico *" />
                <textarea className="min-h-24 rounded-md border border-zinc-200 px-3 py-2 text-sm" placeholder="Observaciones (opcional)" />
              </div>
            </div>
            <button className="mt-6 w-full rounded-md bg-orange-500 px-5 py-4 text-lg font-black text-white hover:bg-orange-600">Confirmar pedido</button>
            <p className="mt-3 text-center text-xs text-slate-500">Al confirmar, aceptas nuestros términos y condiciones.</p>
          </aside>
        </section>
        <section className="border-y border-zinc-200 bg-zinc-50">
          <div className="mx-auto grid max-w-7xl gap-4 px-4 py-5 sm:px-6 md:grid-cols-4 lg:px-8">
            {benefits.map((benefit) => <BenefitCard key={benefit.title} {...benefit} />)}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
