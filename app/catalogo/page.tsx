import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import { ProductVisual } from "@/components/ProductVisual";
import { formatPrice, getCatalogProducts, getFeaturedProducts, getPublicCategories } from "@/lib/catalog-data";

type CatalogSearchParams = Promise<{
  categoria?: string;
  q?: string;
}>;

export default async function CatalogPage({ searchParams }: { searchParams: CatalogSearchParams }) {
  const params = await searchParams;
  const selectedCategory = params.categoria;
  const query = params.q;
  const [categories, products, featuredProducts] = await Promise.all([
    getPublicCategories(),
    getCatalogProducts({ category: selectedCategory, query }),
    getFeaturedProducts(3),
  ]);
  const totalCount = categories.reduce((total, category) => total + category.count, 0);

  return (
    <>
      <Header />
      <main className="bg-white">
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-sm text-slate-500">Inicio / Catálogo</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-navy">Catálogo de productos</h1>
          <p className="mt-2 text-slate-500">Explora productos individuales disponibles para retiro en tienda.</p>

          <div className="mt-8 grid gap-6 lg:grid-cols-[250px_1fr]">
            <aside className="rounded-lg border border-zinc-200 bg-white shadow-sm">
              <form className="border-b border-zinc-200 p-4">
                {selectedCategory ? <input type="hidden" name="categoria" value={selectedCategory} /> : null}
                <label className="text-sm font-extrabold text-navy">Buscar productos</label>
                <input name="q" defaultValue={query || ""} className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2 text-sm" placeholder="Busca por nombre, SKU o vehículo..." />
                <button className="mt-3 w-full rounded-md bg-orange-500 px-3 py-2 text-sm font-extrabold text-white">Buscar</button>
              </form>
              <div className="border-b border-zinc-200 p-4">
                <h2 className="text-sm font-extrabold text-navy">Categorías</h2>
                <div className="mt-3 space-y-2 text-sm">
                  <Link href={query ? `/catalogo?q=${encodeURIComponent(query)}` : "/catalogo"} className={`flex justify-between rounded px-2 py-1 font-bold ${!selectedCategory ? "border border-orange-500 text-orange-600" : "text-slate-600"}`}>
                    <span>Todas las categorías</span>
                    <span>{totalCount}</span>
                  </Link>
                  {categories.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/catalogo?categoria=${category.slug}${query ? `&q=${encodeURIComponent(query)}` : ""}`}
                      className={`flex justify-between rounded px-2 py-1 ${selectedCategory === category.slug ? "border border-orange-500 font-bold text-orange-600" : "text-slate-600"}`}
                    >
                      <span>{category.name}</span>
                      <span>{category.count}</span>
                    </Link>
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
                  {featuredProducts.map((product) => (
                    <Link key={product.slug} href={`/producto/${product.slug}`} className="flex items-center gap-3 text-sm">
                      <div className="h-12 w-12 overflow-hidden rounded bg-zinc-50">
                        <ProductVisual visual={product.visual} className="scale-50" />
                      </div>
                      <div>
                        <p className="font-bold text-navy">{product.name}</p>
                        <p className="font-bold text-orange-500">{formatPrice(product.price)}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>

            <section>
              <div className="mb-4 grid gap-3 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_auto_280px]">
                <p className="text-sm text-slate-600">Mostrando {products.length} productos activos</p>
                <select className="rounded-md border border-zinc-200 px-3 py-2 text-sm" defaultValue="destacados">
                  <option value="destacados">Destacados primero</option>
                  <option value="nombre">Nombre</option>
                </select>
                <form>
                  {selectedCategory ? <input type="hidden" name="categoria" value={selectedCategory} /> : null}
                  <input name="q" defaultValue={query || ""} className="w-full rounded-md border border-zinc-200 px-3 py-2 text-sm" placeholder="Buscar en el catálogo..." />
                </form>
              </div>
              {products.length === 0 ? (
                <div className="rounded-lg border border-zinc-200 bg-white p-8 text-center text-slate-500">No encontramos productos activos con esos filtros.</div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                  {products.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </div>
              )}
            </section>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
