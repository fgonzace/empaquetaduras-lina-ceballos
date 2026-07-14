import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { BenefitCard } from "@/components/BenefitCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import { ProductVisual } from "@/components/ProductVisual";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { benefits, formatPrice, getProductBySlug, getRelatedProducts } from "@/lib/catalog-data";
import Link from "next/link";

function ProductMedia({ product, large = false }: { product: NonNullable<Awaited<ReturnType<typeof getProductBySlug>>>; large?: boolean }) {
  if (product.imageUrl) {
    return <img src={product.imageUrl} alt={product.imageAlt ?? product.name} className={`h-full w-full object-contain ${large ? "p-8" : "p-2"}`} />;
  }

  return <ProductVisual visual={product.visual} className={large ? "scale-150" : undefined} />;
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const isAvailable = product.isActive && product.categoryIsActive;

  if (!isAvailable) {
    return (
      <>
        <Header />
        <main className="bg-white">
          <section className="mx-auto grid min-h-[560px] max-w-5xl place-items-center px-4 py-12 sm:px-6 lg:px-8">
            <div className="w-full rounded-lg border border-zinc-200 bg-white p-6 text-center shadow-sm sm:p-10">
              <div className="mx-auto grid h-44 max-w-sm place-items-center overflow-hidden rounded-lg bg-zinc-50">
                <ProductMedia product={product} />
              </div>
              <p className="mt-6 text-sm font-extrabold uppercase text-orange-500">Producto no disponible</p>
              <h1 className="mt-2 text-3xl font-black tracking-tight text-navy">{product.name}</h1>
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
                Este producto actualmente no se encuentra disponible en el catalogo. Puede estar desactivado temporalmente o pendiente de revision.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/catalogo" className="rounded-md bg-orange-500 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-orange-600">
                  Volver al catalogo
                </Link>
                <WhatsAppButton label="Consultar disponibilidad" outline />
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  const related = await getRelatedProducts(product, 4);
  const years = product.yearFrom && product.yearTo ? `${product.yearFrom} - ${product.yearTo}` : product.yearFrom ? `Desde ${product.yearFrom}` : product.yearTo ? `Hasta ${product.yearTo}` : "Consultar";

  return (
    <>
      <Header />
      <main className="bg-white">
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-sm text-slate-500">Inicio / Catalogo / {product.category} / Producto</p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <div className="grid min-h-[360px] place-items-center overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm">
                <ProductMedia product={product} large />
              </div>
              {product.images.length > 0 ? (
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                  {product.images.map((image, index) => (
                    <div key={`${image.url}-${index}`} className={`grid h-20 place-items-center overflow-hidden rounded-lg border bg-white ${index === 0 ? "border-orange-500" : "border-zinc-200"}`}>
                      <img src={image.url} alt={image.altText ?? product.name} className="h-full w-full object-contain p-2" />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <div>
              <h1 className="text-4xl font-black tracking-tight text-navy">{product.name}</h1>
              <div className="mt-3 flex flex-wrap gap-5 text-sm font-bold text-slate-600">
                <span>SKU: {product.sku}</span>
                <span>Categoria: {product.category}</span>
                {product.isManufactured ? <span className="text-orange-600">Fabricado</span> : null}
              </div>
              <p className="mt-5 text-4xl font-black text-orange-500">{formatPrice(product.price)} <span className="text-sm text-navy">CLP</span></p>
              <p className="mt-4 text-sm font-bold text-green-600">En stock - {product.stock} unidades disponibles</p>
              <p className="mt-5 max-w-2xl leading-7 text-slate-600">{product.description}</p>

              <div className="mt-6 rounded-lg border border-zinc-200 p-5">
                <h2 className="font-extrabold text-navy">Compatibilidad</h2>
                <div className="mt-4 grid gap-4 text-sm sm:grid-cols-4">
                  <div><p className="text-slate-500">Marca</p><p className="font-extrabold">{product.vehicleBrand || "Consultar"}</p></div>
                  <div><p className="text-slate-500">Modelo</p><p className="font-extrabold">{product.vehicleModel || "Consultar"}</p></div>
                  <div><p className="text-slate-500">Motor</p><p className="font-extrabold">{product.engine || "Consultar"}</p></div>
                  <div><p className="text-slate-500">Anos</p><p className="font-extrabold">{years}</p></div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center rounded-md border border-zinc-200">
                  <button className="px-4 py-3 font-bold">-</button>
                  <span className="border-x border-zinc-200 px-5 py-3 font-bold">1</span>
                  <button className="px-4 py-3 font-bold">+</button>
                </div>
                <AddToCartButton
                  product={product}
                  className="flex-1 rounded-md bg-orange-500 px-6 py-3 font-extrabold text-white hover:bg-orange-600 disabled:bg-slate-300"
                />
                <WhatsAppButton label="Consultar por WhatsApp" outline />
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {benefits.slice(0, 3).map((benefit) => (
                  <div key={benefit.title} className="rounded-lg border border-zinc-200 p-4">
                    <h3 className="font-extrabold text-navy">{benefit.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-lg border border-zinc-200 bg-white">
            <div className="flex gap-8 overflow-x-auto border-b border-zinc-200 px-5">
              {["Descripcion", "Compatibilidad", "Informacion adicional"].map((tab, index) => (
                <button key={tab} className={`whitespace-nowrap py-4 font-extrabold ${index === 0 ? "border-b-2 border-orange-500 text-navy" : "text-slate-500"}`}>{tab}</button>
              ))}
            </div>
            <div className="grid gap-8 p-5 lg:grid-cols-2">
              <div className="leading-7 text-slate-600">
                <p>{product.description}</p>
                <ul className="mt-4 list-disc pl-5 text-sm">
                  <li>Producto individual, nuevo y de alta calidad.</li>
                  <li>Recomendamos confirmar modelo antes de comprar.</li>
                  <li>Disponible para retiro en tienda.</li>
                </ul>
              </div>
              <div className="overflow-hidden rounded border border-zinc-200 text-sm">
                {[
                  `Compatibilidad: ${product.compatibility}`,
                  `SKU interno: ${product.sku}`,
                  `Marca: ${product.brand || "Consultar"}`,
                  "Retiro: Disponible en tienda",
                ].map((item) => (
                  <div key={item} className="border-b border-zinc-200 px-4 py-3 last:border-b-0">{item}</div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-end justify-between gap-4">
            <h2 className="text-2xl font-black text-navy">Productos relacionados</h2>
            <Link href="/catalogo" className="text-sm font-bold text-orange-500">Ver catalogo</Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
        <section className="border-y border-zinc-200 bg-zinc-50">
          <div className="mx-auto grid max-w-7xl gap-4 px-4 py-5 sm:px-6 md:grid-cols-4 lg:px-8">
            {benefits.map((benefit) => <BenefitCard key={benefit.title} {...benefit} />)}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
