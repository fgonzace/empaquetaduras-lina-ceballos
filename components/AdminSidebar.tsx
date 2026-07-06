import { BrandLogo } from "./BrandLogo";
import { WhatsAppButton } from "./WhatsAppButton";

const items = ["Dashboard", "Productos", "Categorías", "Inventario", "Pedidos", "Consultas de Fabricación", "Clientes", "Configuración"];

export function AdminSidebar() {
  return (
    <aside className="hidden min-h-screen w-72 flex-col bg-navy text-white lg:flex">
      <div className="px-8 py-7">
        <BrandLogo compact />
      </div>
      <nav className="mt-4 flex flex-1 flex-col gap-2 px-4">
        {items.map((item, index) => (
          <a
            key={item}
            className={`rounded-md px-5 py-3 text-sm font-bold transition ${index === 0 ? "bg-white/10 text-orange-500" : "text-blue-100 hover:bg-white/10"}`}
            href="#"
          >
            {item}
          </a>
        ))}
      </nav>
      <div className="m-5 rounded-lg border border-white/15 p-5">
        <p className="font-extrabold">¿Necesitas ayuda?</p>
        <p className="mt-1 text-sm text-blue-100">Contáctanos por WhatsApp</p>
        <div className="mt-4">
          <WhatsAppButton label="Consultar ahora" outline />
        </div>
      </div>
    </aside>
  );
}
