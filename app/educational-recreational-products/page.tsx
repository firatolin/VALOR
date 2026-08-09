import type { Metadata } from "next";
import { products } from "@/data/products";
import { ProductCard } from "@/components/cards";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = { title: "Educational & Recreational Products", description: "Educational kits, toys, and learning materials for early childhood and classroom engagement." };

const educationalItems = [
  "Educational learning kits", "Shape sorter toys", "Alphabet learning sets", "Number learning sets", "Building blocks", "Puzzle games", "Storytelling graphics", "Flash cards", "Early childhood learning materials", "Classroom activity materials", "Recreational toys",
];

export default function EducationalProductsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14 space-y-8">
      <SectionHeader title="Educational Kits, Toys & Learning Materials" subtitle="Designed to support creativity, problem solving, fine motor development, cognitive development, and classroom engagement." />
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="font-semibold">Included product categories</h3>
        <p className="mt-2 text-slate-600">{educationalItems.join(" • ")}</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{products.filter((p) => p.category === "Educational").map((p) => <ProductCard key={p.slug} product={p} />)}</div>
    </section>
  );
}
