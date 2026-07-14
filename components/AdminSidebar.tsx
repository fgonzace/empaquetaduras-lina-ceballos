"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AdminLogoutButton } from "./AdminLogoutButton";
import { BrandLogo } from "./BrandLogo";
import { WhatsAppButton } from "./WhatsAppButton";

const items = [
  { label: "Dashboard", href: "/admin/dashboard" },
  { label: "Productos", href: "/admin/productos" },
  { label: "Categorias", href: "/admin/categorias" },
  { label: "Pedidos", href: "/admin/pedidos" },
  { label: "Consultas de Fabricacion", href: "/admin/fabricacion" },
  { label: "Inventario", href: "/admin/inventario" },
  { label: "Clientes", href: "/admin/clientes" },
  { label: "Contenido", href: "/admin/contenido" },
  { label: "Configuracion", href: "/admin/configuracion" },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-72 flex-col bg-navy text-white lg:flex">
      <div className="px-8 py-7">
        <BrandLogo compact />
      </div>
      <nav className="mt-4 flex flex-1 flex-col gap-2 px-4">
        {items.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.label}
              className={`rounded-md px-5 py-3 text-sm font-bold transition ${isActive ? "bg-white/10 text-orange-500" : "text-blue-100 hover:bg-white/10"}`}
              href={item.href}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="m-5 rounded-lg border border-white/15 p-5">
        <p className="font-extrabold">Necesitas ayuda?</p>
        <p className="mt-1 text-sm text-blue-100">Contactanos por WhatsApp</p>
        <div className="mt-4">
          <WhatsAppButton label="Consultar ahora" outline />
        </div>
        <AdminLogoutButton />
      </div>
    </aside>
  );
}
