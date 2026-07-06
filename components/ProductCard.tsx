import Link from "next/link";
import type { Product } from "@/lib/mock-data";
import { formatPrice } from "@/lib/mock-data";
import { ProductVisual } from "./ProductVisual";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col rounded-lg border border-zinc-200 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/producto/${product.slug}`} className="flex flex-1 flex-col">
        <span className="self-start rounded bg-zinc-100 px-2 py-1 text-[11px] font-bold text-slate-700">{product.category}</span>
        <div className="mt-2 grid h-32 place-items-center rounded-md bg-gradient-to-br from-white to-zinc-50">
          <ProductVisual visual={product.visual} />
        </div>
        <h3 className="mt-3 min-h-10 text-center text-sm font-extrabold text-navy">{product.name}</h3>
        <p className="mt-1 text-center text-lg font-black text-orange-500">{formatPrice(product.price)}</p>
      </Link>
      <button className="mt-3 rounded-md border border-orange-500 px-3 py-2 text-xs font-bold text-orange-500 transition hover:bg-orange-500 hover:text-white">
        Agregar al carrito
      </button>
    </article>
  );
}
