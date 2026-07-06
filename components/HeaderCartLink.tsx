"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cartCount, readCart } from "@/lib/cart";

export function HeaderCartLink() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const updateCount = () => setCount(cartCount(readCart()));

    updateCount();
    window.addEventListener("cart:updated", updateCount);
    window.addEventListener("storage", updateCount);

    return () => {
      window.removeEventListener("cart:updated", updateCount);
      window.removeEventListener("storage", updateCount);
    };
  }, []);

  return (
    <Link
      href="/carrito"
      className="hidden items-center gap-2 rounded-md border border-white/40 px-4 py-2.5 text-sm font-bold transition hover:border-orange-500 sm:inline-flex"
    >
      <span>Carrito</span>
      <span className="grid h-5 w-5 place-items-center rounded-full bg-orange-500 text-xs text-white">{count}</span>
    </Link>
  );
}
