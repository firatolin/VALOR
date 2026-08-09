import type { Metadata } from "next";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = { title: "Furniture", description: "Institutional furniture supply and manufacturing for learning and workplace environments." };

const categories = ["School desks","Student chairs","Classroom furniture","Office desks","Office chairs","Storage cabinets","Shelving","Tables","Training tables","Institutional furniture","Custom furniture"];

export default function FurniturePage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
      <SectionHeader title="Designed for Learning. Built for Work." subtitle="Durable, practical, ergonomic, and easy-to-maintain furniture for institutional use with custom dimensions." />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{categories.map((item) => <article key={item} className="rounded-2xl border border-slate-200 bg-white p-5"><h3 className="font-semibold">{item}</h3><p className="mt-2 text-sm text-slate-600">Durability · Practicality · Ergonomics · Easy maintenance · Institutional use</p></article>)}</div>
    </section>
  );
}
