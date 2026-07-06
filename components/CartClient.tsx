"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createPickupOrder } from "@/app/carrito/actions";
import { cartTotal, readCart, writeCart, type CartItem } from "@/lib/cart";
import { formatPrice } from "@/lib/catalog-data";
import { ProductVisual } from "@/components/ProductVisual";

const initialState = {
  ok: true,
  message: "",
};

export function CartClient() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [state, formAction, pending] = useActionState(createPickupOrder, initialState);
  const total = useMemo(() => cartTotal(items), [items]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setItems(readCart());
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  function updateItems(nextItems: CartItem[]) {
    setItems(nextItems);
    writeCart(nextItems);
  }

  function updateQuantity(slug: string, quantity: number) {
    updateItems(
      items.map((item) => (item.slug === slug ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) } : item))
    );
  }

  function removeItem(slug: string) {
    updateItems(items.filter((item) => item.slug !== slug));
  }

  const checkoutItems = items.map((item) => ({ slug: item.slug, quantity: item.quantity }));

  return (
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
          {items.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              Tu carrito esta vacio. Revisa el catalogo y agrega productos individuales.
            </div>
          ) : (
            items.map((product) => (
              <div key={product.slug} className="grid gap-4 border-t border-zinc-200 p-4 md:grid-cols-[1fr_130px_150px_130px_80px] md:items-center">
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 rounded-md border border-zinc-200 bg-zinc-50">
                    <ProductVisual visual={product.visual} className="scale-75" />
                  </div>
                  <div>
                    <h2 className="font-extrabold text-navy">{product.name}</h2>
                    <p className="text-sm text-slate-500">{product.description}</p>
                    <p className="mt-1 text-sm font-bold text-green-600">Stock disponible: {product.stock}</p>
                  </div>
                </div>
                <p className="font-extrabold">{formatPrice(product.price)}</p>
                <div className="flex w-fit items-center rounded-md border border-zinc-200">
                  <button type="button" className="px-4 py-2 font-bold" onClick={() => updateQuantity(product.slug, product.quantity - 1)}>−</button>
                  <span className="border-x border-zinc-200 px-4 py-2 font-bold">{product.quantity}</span>
                  <button type="button" className="px-4 py-2 font-bold" onClick={() => updateQuantity(product.slug, product.quantity + 1)}>+</button>
                </div>
                <p className="font-extrabold">{formatPrice(product.price * product.quantity)}</p>
                <button type="button" className="font-black text-orange-500" onClick={() => removeItem(product.slug)}>Eliminar</button>
              </div>
            ))
          )}
        </div>

        <Link href="/catalogo" className="mt-5 inline-flex rounded-md border border-navy px-4 py-2 font-bold text-navy">Seguir comprando</Link>
        <div className="mt-5 rounded-lg border border-zinc-200 p-5">
          <h2 className="font-extrabold text-navy">Información importante</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
            <li>Solo realizamos ventas con retiro en tienda.</li>
            <li>Tu pedido quedará pendiente hasta que el equipo confirme disponibilidad.</li>
            <li>Te notificaremos cuando el pedido esté listo para retiro.</li>
          </ul>
        </div>
      </div>

      <aside className="h-fit rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-black text-navy">Resumen del pedido</h2>
        <div className="mt-5 space-y-3 border-b border-zinc-200 pb-5 text-sm">
          <div className="flex justify-between"><span>Subtotal ({items.length} productos)</span><strong>{formatPrice(total)}</strong></div>
          <div className="flex justify-between"><span>Descuento</span><strong>$0</strong></div>
        </div>
        <div className="mt-5 flex justify-between">
          <span className="text-xl font-black text-navy">Total</span>
          <span className="text-3xl font-black text-orange-500">{formatPrice(total)}</span>
        </div>
        <div className="mt-6 rounded-lg border border-orange-200 bg-orange-50 p-5">
          <h3 className="text-xl font-black text-navy">Retiro en tienda</h3>
          <p className="mt-1 text-sm text-slate-600">Sin despacho ni pago online en esta primera versión.</p>
        </div>
        <form action={formAction} className="mt-5 rounded-lg border border-zinc-200 p-5">
          <h3 className="font-extrabold text-navy">Información para el retiro</h3>
          <input type="hidden" name="items" value={JSON.stringify(checkoutItems)} />
          <div className="mt-4 grid gap-3">
            <input name="name" required className="rounded-md border border-zinc-200 px-3 py-2 text-sm" placeholder="Nombre completo *" />
            <input name="phone" required className="rounded-md border border-zinc-200 px-3 py-2 text-sm" placeholder="Teléfono *" />
            <input name="email" type="email" className="rounded-md border border-zinc-200 px-3 py-2 text-sm" placeholder="Correo electrónico" />
            <textarea name="notes" className="min-h-24 rounded-md border border-zinc-200 px-3 py-2 text-sm" placeholder="Observaciones (opcional)" />
          </div>
          {!state.ok && state.message ? <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm font-bold text-red-700">{state.message}</p> : null}
          <button disabled={items.length === 0 || pending} className="mt-6 w-full rounded-md bg-orange-500 px-5 py-4 text-lg font-black text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-slate-300">
            {pending ? "Confirmando..." : "Confirmar pedido"}
          </button>
          <p className="mt-3 text-center text-xs text-slate-500">Al confirmar, registraremos tu pedido como pendiente para retiro en tienda.</p>
        </form>
      </aside>
    </section>
  );
}
