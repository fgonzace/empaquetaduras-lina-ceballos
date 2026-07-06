import type { Product } from "@/lib/mock-data";

type ProductVisualProps = {
  visual: Product["visual"] | string;
  className?: string;
};

export function ProductVisual({ visual, className = "" }: ProductVisualProps) {
  if (visual === "spray") {
    return (
      <div className={`relative mx-auto h-28 w-16 ${className}`}>
        <div className="mx-auto h-5 w-8 rounded-t bg-zinc-950" />
        <div className="mx-auto h-24 w-11 rounded-b-lg rounded-t-sm border border-zinc-300 bg-white shadow-sm">
          <div className="h-8 rounded-t-sm bg-sky-600" />
          <div className="mx-1 mt-3 rounded bg-orange-500 py-1 text-center text-[9px] font-black text-white">LINA</div>
          <div className="mx-2 mt-2 h-7 rounded bg-zinc-100" />
        </div>
      </div>
    );
  }

  if (visual === "tube") {
    return (
      <div className={`relative mx-auto h-28 w-14 ${className}`}>
        <div className="mx-auto h-4 w-7 rounded-t bg-zinc-900" />
        <div className="mx-auto h-24 w-10 rounded-md border border-zinc-300 bg-gradient-to-b from-zinc-100 to-zinc-800 shadow-sm">
          <div className="mx-1 mt-4 h-12 rounded bg-zinc-950/80" />
          <div className="mx-2 mt-2 h-2 rounded bg-orange-500" />
        </div>
      </div>
    );
  }

  if (visual === "jug") {
    return (
      <div className={`relative mx-auto h-28 w-20 ${className}`}>
        <div className="ml-11 h-4 w-5 rounded-t bg-blue-700" />
        <div className="mx-auto h-22 w-16 rounded-md border border-blue-200 bg-gradient-to-br from-blue-50 to-blue-500 shadow-sm">
          <div className="mx-2 mt-7 rounded bg-white/80 py-2 text-center text-[9px] font-bold text-blue-950">AGUA</div>
        </div>
      </div>
    );
  }

  if (visual === "seal" || visual === "rings") {
    return (
      <div className={`relative mx-auto flex h-28 w-28 items-center justify-center ${className}`}>
        <span className="absolute h-16 w-16 rounded-full border-[14px] border-zinc-900 shadow-md" />
        <span className="absolute left-4 top-7 h-11 w-11 rounded-full border-[10px] border-stone-700" />
        <span className="absolute bottom-5 right-4 h-10 w-10 rounded-full border-[9px] border-zinc-700" />
      </div>
    );
  }

  return (
    <div className={`relative mx-auto flex h-28 w-44 items-center justify-center ${className}`}>
      <div className="relative h-16 w-40 rounded-[26px] border-[10px] border-zinc-800 bg-zinc-100 shadow-lg">
        <span className="absolute left-4 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full border-[7px] border-white bg-zinc-100" />
        <span className="absolute left-14 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full border-[7px] border-white bg-zinc-100" />
        <span className="absolute right-4 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full border-[7px] border-white bg-zinc-100" />
        <span className="absolute inset-x-2 -top-2 h-1 rounded-full bg-orange-500" />
      </div>
    </div>
  );
}
