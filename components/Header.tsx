import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { HeaderCartLink } from "./HeaderCartLink";
import { WhatsAppButton } from "./WhatsAppButton";

const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/fabricacion", label: "Fabricación" },
  { href: "#contacto", label: "Contacto" },
];

export function Header() {
  return (
    <header className="bg-navy text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <BrandLogo />
        <nav className="hidden items-center gap-10 text-sm font-medium md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="border-b-2 border-transparent py-2 hover:border-orange-500">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <HeaderCartLink />
          <WhatsAppButton />
        </div>
      </div>
    </header>
  );
}
