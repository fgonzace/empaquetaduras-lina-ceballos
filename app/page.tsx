import { BenefitCard } from "@/components/BenefitCard";
import { CategoryCard } from "@/components/CategoryCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { benefits, getFeaturedProducts, getPublicCategories } from "@/lib/catalog-data";
import Link from "next/link";

export default async function Home() {
  const [categories, products] = await Promise.all([getPublicCategories(5), getFeaturedProducts(5)]);

  return (
    <>
      <Header />
      <main className="bg-white">
        <HeroSection />

        <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[160px_1fr] lg:px-8">
          <div>
            <h2 className="text-2xl font-black leading-tight text-navy">
              Categorías <span className="block text-orange-500">destacadas</span>
            </h2>
            <div className="mt-4 h-1 w-10 bg-navy" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((category) => (
              <Link key={category.slug} href={`/catalogo?categoria=${category.slug}`}>
                <CategoryCard {...category} />
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-8 sm:px-6 lg:grid-cols-[160px_1fr] lg:px-8">
          <div>
            <h2 className="text-2xl font-black leading-tight text-navy">
              Productos <span className="block text-orange-500">destacados</span>
            </h2>
            <div className="mt-4 h-1 w-10 bg-navy" />
            <Link href="/catalogo" className="mt-5 inline-flex rounded-md border border-navy px-4 py-2 text-sm font-bold text-navy">
              Ver catálogo completo
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 rounded-lg bg-navy p-7 text-white md:grid-cols-[1fr_auto_auto]">
            <div>
              <p className="text-lg">¿Necesitas una empaquetadura especial?</p>
              <h2 className="text-2xl font-black text-orange-500">Fabricamos a medida</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-blue-100">
              Contamos con fabricación de empaquetaduras según plano, muestra o medida. Consulta materiales y tiempos de entrega.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton label="Consultar por WhatsApp" />
              <Link href="/fabricacion" className="rounded-md border border-white/40 px-4 py-2.5 text-center text-sm font-bold">
                Formulario de contacto
              </Link>
            </div>
          </div>
        </section>

        <section className="border-y border-zinc-200 bg-zinc-50">
          <div className="mx-auto grid max-w-7xl gap-4 px-4 py-5 sm:px-6 md:grid-cols-4 lg:px-8">
            {benefits.map((benefit) => (
              <BenefitCard key={benefit.title} {...benefit} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
