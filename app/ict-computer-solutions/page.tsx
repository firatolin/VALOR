import type { Metadata } from "next";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = { title: "ICT & Computer Solutions", description: "B2B computer hardware, office technology, and ICT infrastructure supply." };

const sections = {
  "Computer & Hardware Supply": ["Desktop computers", "Laptops", "Monitors", "Printers", "Accessories", "UPS systems", "Storage devices", "ICT peripherals"],
  "Networking & Infrastructure": ["Networking equipment", "Routers", "Switches", "Structured cabling"],
  "Office Technology": ["Printers", "Monitors", "Office hardware bundles"],
  "ICT Setup & Support": ["Basic ICT infrastructure solutions [Editable/Company-confirmed]"],
};

export default function ICTPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
      <SectionHeader title="Computers & ICT Infrastructure" subtitle="Professional B2B technology supply for institutions and organizations." />
      <div className="grid md:grid-cols-2 gap-6">{Object.entries(sections).map(([title, items]) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-semibold text-lg">{title}</h3><ul className="mt-3 space-y-2 text-slate-600">{items.map((i) => <li key={i}>• {i}</li>)}</ul></article>)}</div>
      <p className="mt-6 text-sm text-slate-500">Note: Technical service capabilities should be updated only after company confirmation.</p>
    </section>
  );
}
