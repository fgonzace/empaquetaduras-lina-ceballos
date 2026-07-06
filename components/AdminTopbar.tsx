export function AdminTopbar() {
  return (
    <header className="flex items-center justify-between gap-4 bg-navy px-4 py-5 text-white sm:px-8">
      <button className="rounded border border-white/20 px-3 py-2 font-bold lg:hidden">Menú</button>
      <div className="hidden max-w-xl flex-1 rounded-md border border-white/20 px-4 py-3 text-blue-100 md:block">Buscar en el sistema...</div>
      <div className="ml-auto flex items-center gap-4">
        <span className="relative h-6 w-6 rounded-full border border-white/60">
          <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-orange-500 text-[10px] font-bold">3</span>
        </span>
        <div className="text-right">
          <p className="font-extrabold">Administrador</p>
          <p className="text-xs text-blue-100">admin@linaceballos.cl</p>
        </div>
      </div>
    </header>
  );
}
