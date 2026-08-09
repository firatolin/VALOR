import type { Metadata } from "next";
import { Showcase } from "@/components/showcase";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = { title: "Product Showcase", description: "Search and filter static product showcase across all categories." };

export default function ProductShowcasePage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
      <SectionHeader title="Product Showcase" subtitle="Large product cards, category filtering, search, and linked product detail pages." />
      <Showcase />
    </section>
  );
}
