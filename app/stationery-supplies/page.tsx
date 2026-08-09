import type { Metadata } from "next";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = { title: "Stationery Supplies", description: "Office and school stationery solutions for institutional procurement." };

const items = ["Exercise books","Notebooks","Pens","Pencils","Markers","Erasers","Sharpeners","Rulers","Files","Folders","Envelopes","Printing paper","Office supplies","School supplies","Art materials"];

export default function StationeryPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
      <SectionHeader title="Stationery Supplies" subtitle="A complete, editable stationery catalogue for schools, offices, and organizations." />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">{items.map((item) => <div key={item} className="rounded-xl bg-white border border-slate-200 p-4 text-sm font-medium">{item}</div>)}</div>
    </section>
  );
}
