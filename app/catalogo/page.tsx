import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import { ProductVisual } from "@/components/ProductVisual";
import { categories, products } from "@/lib/mock-data";

export default function CatalogPage() {
  return (
    <>
      <Header />
      <main className="bg-white">
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-sm text-slate-500">Inicio / Catálogo</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-navy">Catálogo de productos</h1>
          <p className="mt-2 text-slate-500">Explora nuestra selección de productos automotrices de alta calidad.</p>

          <div className="mt-8 grid gap-6 lg:grid-cols-[250px_1fr]">
            <aside className="rounded-lg border border-zinc-200 bg-white shadow-sm">
              <div className="border-b border-zinc-200 p-4">
                <label className="text-sm font-extrabold text-navy">Buscar productos</label>
                <input className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2 text-sm" placeholder="Busca por nombre o código..." />
              </div>
              <div className="border-b border-zinc-200 p-4">
                <h2 className="text-sm font-extrabold text-navy">Categorías</h2>
                <div className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between rounded border border-orange-500 px-2 py-1 font-bold text-orange-600">
                    <span>Todas las categorías</span>
                    <span>145</span>
                  </div>
                  {categories.map((category) => (
                    <div key={category.name} className="flex justify-between text-slate-600">
                      <span>{category.name}</span>
                      <span>{category.count}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-b border-zinc-200 p-4">
                <h2 className="text-sm font-extrabold text-navy">Rango de precio</h2>
                <div className="mt-5 h-1 rounded bg-orange-500" />
                <div className="mt-2 flex justify-between text-sm font-bold text-navy">
                  <span>$0</span>
                  <span>$150.000+</span>
                </div>
              </div>
              <div className="p-4">
                <h2 className="text-sm font-extrabold text-navy">Productos destacados</h2>
                <div className="mt-3 space-y-3">
                  {products.slice(0, 3).map((product) => (
                    <div key={product.slug} className="flex items-center gap-3 text-sm">
                      <div className="h-12 w-12 overflow-hidden rounded bg-zinc-50">
                        <ProductVisual visual={product.visual} className="scale-50" />
                      </div>
                      <div>
                        <p className="font-bold text-navy">{product.name}</p>
                        <p className="font-bold text-orange-500">${product.price.toLocaleString("es-CL")}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            <section>
              <div className="mb-4 grid gap-3 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_auto_280px]">
                <p className="text-sm text-slate-600">Mostrando 1-10 de 145 productos</p>
                <select className="rounded-md border border-zinc-200 px-3 py-2 text-sm">
                  <option>Más vendidos</option>
                  <option>Menor precio</option>
                  <option>Mayor precio</option>
                </select>
                <input className="rounded-md border border-zinc-200 px-3 py-2 text-sm" placeholder="Buscar en el catálogo..." />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                {products.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
              <div className="mt-8 flex justify-center gap-2">
                {["1", "2", "3", "4", "...", "13"].map((item) => (
                  <button key={item} className={`h-9 min-w-9 rounded-md border px-3 text-sm font-bold ${item === "1" ? "border-orange-500 bg-orange-500 text-white" : "border-zinc-200 text-navy"}`}>
                    {item}
                  </button>
                ))}
              </div>
            </section>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
