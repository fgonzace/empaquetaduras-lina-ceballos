import Link from "next/link";

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 text-white">
      <span className="relative flex h-11 w-8 rotate-12 items-center justify-center rounded-[10px] border-2 border-white/80">
        <span className="absolute top-1.5 h-2.5 w-2.5 rounded-full border border-white/80" />
        <span className="absolute h-2.5 w-2.5 rounded-full border border-white/80" />
        <span className="absolute bottom-1.5 h-2.5 w-2.5 rounded-full border border-white/80" />
      </span>
      <span className="leading-none">
        <span className="block text-lg font-extrabold italic tracking-tight md:text-xl">Empaquetaduras</span>
        <span className="block text-xl font-extrabold italic tracking-tight text-orange-500 md:text-2xl">
          Lina Ceballos
        </span>
        {compact ? null : <span className="sr-only">Inicio</span>}
      </span>
    </Link>
  );
}
