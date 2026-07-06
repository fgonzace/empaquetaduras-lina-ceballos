export function WhatsAppButton({ label = "WhatsApp", outline = false }: { label?: string; outline?: boolean }) {
  return (
    <a
      href="https://wa.me/56912345678"
      className={
        outline
          ? "inline-flex items-center justify-center gap-2 rounded-md border border-green-500 px-4 py-2.5 text-sm font-bold text-green-600 transition hover:bg-green-50"
          : "inline-flex items-center justify-center gap-2 rounded-md bg-green-500 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-green-600"
      }
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current text-xs">W</span>
      {label}
    </a>
  );
}
