import type { Metadata } from "next";
import { categories } from "@/data/site";
import { CategoryCard } from "@/components/cards";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = {
  title: "Products & Services",
  description: "Explore product and service categories from educational kits to packaging solutions.",
};

export default function ProductsServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
      <SectionHeader title="Our Products & Services" subtitle="From educational materials to ICT infrastructure and business packaging, we provide practical solutions designed around your organization's needs." />
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">{categories.map((category) => <CategoryCard key={category.slug} {...category} />)}</div>
    </section>
  );
}
