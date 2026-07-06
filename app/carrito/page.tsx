import { BenefitCard } from "@/components/BenefitCard";
import { CartClient } from "@/components/CartClient";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { benefits } from "@/lib/catalog-data";

export default function CartPage() {
  return (
    <>
      <Header />
      <main className="bg-white">
        <CartClient />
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
