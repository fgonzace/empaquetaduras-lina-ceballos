import Link from "next/link";
import { ClearCartOnMount } from "@/components/ClearCartOnMount";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

type ConfirmationSearchParams = Promise<{
  numero?: string;
}>;

export default async function PedidoConfirmadoPage({ searchParams }: { searchParams: ConfirmationSearchParams }) {
  const params = await searchParams;
  const number = params.numero || "Pedido registrado";

  return (
    <>
      <Header />
      <ClearCartOnMount />
      <main className="bg-white">
        <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-extrabold uppercase text-orange-500">Pedido recibido</p>
          <h1 className="mt-3 text-4xl font-black text-navy">Tu pedido quedó pendiente de confirmación</h1>
          <div className="mx-auto mt-6 rounded-lg border border-zinc-200 bg-zinc-50 p-6">
            <p className="text-sm text-slate-500">Número de pedido</p>
            <p className="mt-1 text-3xl font-black text-orange-500">{number}</p>
          </div>
          <p className="mt-6 leading-7 text-slate-600">
            Revisaremos disponibilidad y te contactaremos para avisarte cuando esté listo para retiro en tienda.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/catalogo" className="rounded-md border border-navy px-5 py-3 font-bold text-navy">Volver al catálogo</Link>
            <Link href="/" className="rounded-md bg-orange-500 px-5 py-3 font-bold text-white">Ir al inicio</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
