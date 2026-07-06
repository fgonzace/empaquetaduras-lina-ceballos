export function KpiCard({
  label,
  value,
  trend,
  tone = "blue",
}: {
  label: string;
  value: string;
  trend: string;
  tone?: "blue" | "orange";
}) {
  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-navy text-white">
          <span className={`h-5 w-5 rounded border-2 ${tone === "orange" ? "border-orange-500" : "border-blue-300"}`} />
        </span>
        <div>
          <p className="text-sm font-bold text-slate-600">{label}</p>
          <p className="mt-1 text-4xl font-black text-navy">{value}</p>
          <p className={`mt-2 text-sm font-bold ${trend.startsWith("-") ? "text-red-500" : "text-green-600"}`}>{trend} vs semana anterior</p>
        </div>
      </div>
      <div className="mt-6 flex h-10 items-end gap-1">
        {[28, 22, 38, 48, 35, 31, 26, 40, 28, 34, 24, 44, 61].map((height, index) => (
          <span key={index} className={`flex-1 rounded-t ${tone === "orange" ? "bg-orange-500" : "bg-blue-600"}`} style={{ height: `${height}%` }} />
        ))}
      </div>
    </article>
  );
}
