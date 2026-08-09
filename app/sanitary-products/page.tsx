import type { Metadata } from "next";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = { title: "Sanitary Products", description: "Institutional hygiene and cleaning supply categories." };

const categories = ["Hygiene products", "Cleaning supplies", "Sanitary consumables", "Hand hygiene products", "Tissue products", "Waste management products", "Institutional hygiene supplies"];

export default function SanitaryPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
      <SectionHeader title="Sanitary Products" subtitle="Institution-focused sanitary and hygiene supply solutions." />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{categories.map((item) => <article key={item} className="rounded-2xl bg-white border border-slate-200 p-5"><h3 className="font-semibold">{item}</h3><p className="mt-2 text-sm text-slate-600">Editable supply details, volumes, and packaging formats for organizational requirements.</p></article>)}</div>
      <p className="mt-5 text-sm text-slate-500">No medical claims are made on this page.</p>
    </section>
  );
}
