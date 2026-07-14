function WhatsAppIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M16.03 3.2c-7.04 0-12.76 5.67-12.76 12.66 0 2.23.59 4.41 1.7 6.33L3.2 28.8l6.79-1.77a12.86 12.86 0 0 0 6.04 1.5c7.04 0 12.77-5.68 12.77-12.67S23.07 3.2 16.03 3.2Zm0 23.19c-1.91 0-3.78-.51-5.41-1.47l-.39-.23-4.03 1.05 1.08-3.9-.25-.4a10.38 10.38 0 0 1-1.6-5.58c0-5.81 4.76-10.53 10.6-10.53 5.85 0 10.61 4.72 10.61 10.53 0 5.8-4.76 10.53-10.61 10.53Zm5.82-7.89c-.32-.16-1.89-.93-2.18-1.03-.29-.11-.5-.16-.71.16-.21.31-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.49-2.57-1.57-.95-.84-1.59-1.88-1.78-2.2-.19-.31-.02-.49.14-.64.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.7-.97-2.33-.26-.61-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.62 0 1.55 1.14 3.04 1.3 3.25.16.21 2.24 3.39 5.43 4.75.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z"
      />
    </svg>
  );
}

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
      <WhatsAppIcon />
      {label}
    </a>
  );
}
