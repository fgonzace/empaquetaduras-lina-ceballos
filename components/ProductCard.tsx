import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import type { PublicProduct } from "@/lib/catalog-data";
import { formatPrice } from "@/lib/catalog-data";
import { ProductVisual } from "./ProductVisual";

export function ProductCard({ product }: { product: PublicProduct }) {
  return (
    <article className="group flex h-full flex-col rounded-lg border border-zinc-200 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/producto/${product.slug}`} className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <span className="self-start rounded bg-zinc-100 px-2 py-1 text-[11px] font-bold text-slate-700">{product.category}</span>
          {product.isFeatured ? <span className="rounded bg-orange-50 px-2 py-1 text-[11px] font-black text-orange-600">Destacado</span> : null}
        </div>
        <div className="mt-2 grid h-32 place-items-center overflow-hidden rounded-md bg-gradient-to-br from-white to-zinc-50">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.imageAlt ?? product.name} className="h-full w-full object-contain p-2 transition group-hover:scale-105" />
          ) : (
            <ProductVisual visual={product.visual} />
          )}
        </div>
        <h3 className="mt-3 min-h-10 text-center text-sm font-extrabold text-navy">{product.name}</h3>
        <p className="mt-1 text-center text-lg font-black text-orange-500">{formatPrice(product.price)}</p>
        <p className="mt-1 text-center text-xs font-bold text-slate-500">Stock: {product.stock}</p>
      </Link>
      <AddToCartButton
        product={product}
        className="mt-3 rounded-md border border-orange-500 px-3 py-2 text-xs font-bold text-orange-500 transition hover:bg-orange-500 hover:text-white disabled:border-slate-300 disabled:text-slate-400"
      />
    </article>
  );
}
