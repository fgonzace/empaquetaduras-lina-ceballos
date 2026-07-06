import { ProductVisual } from "./ProductVisual";

export function CategoryCard({
  name,
  description,
  count,
  visual,
}: {
  name: string;
  description: string;
  count: number;
  visual: string;
}) {
  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="grid h-24 place-items-center rounded-md bg-zinc-50">
        <ProductVisual visual={visual} className="scale-75" />
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-extrabold text-navy">{name}</h3>
          <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p>
        </div>
        <span className="rounded-full bg-orange-50 px-2 py-1 text-xs font-black text-orange-600">{count}</span>
      </div>
    </article>
  );
}
