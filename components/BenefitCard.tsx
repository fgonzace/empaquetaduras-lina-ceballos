export function BenefitCard({ title, description }: { title: string; description: string }) {
  return (
    <article className="flex items-center gap-4 border-zinc-200 py-4 md:border-r md:last:border-r-0">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg border border-navy/20 text-navy">
        <span className="h-5 w-5 rounded-full border-4 border-current" />
      </div>
      <div>
        <h3 className="font-extrabold text-navy">{title}</h3>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
    </article>
  );
}
