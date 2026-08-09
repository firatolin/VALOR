import type { Metadata } from "next";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = { title: "Sustainability", description: "Environmental and ethical sustainability focus areas for Valor Business Group." };

const topics = [
  "Environmental Responsibility",
  "Responsible Sourcing",
  "Waste Reduction",
  "Child Safeguarding",
  "Ethical Business Practices",
  "Labour Practices",
  "Community Impact",
  "GHG Emissions Reduction",
];

const placeholders = ["[Certification]", "[License]", "[Standard]", "[Membership]"];

export default function SustainabilityPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14 space-y-8">
      <SectionHeader title="Our Commitment" subtitle="We aim to build responsible supply and manufacturing practices that support people, institutions, and communities." />
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">{topics.map((topic) => <div key={topic} className="rounded-xl border border-slate-200 bg-white p-4">{topic}</div>)}</div>
      <div className="grid md:grid-cols-3 gap-4">
        <article className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-semibold">Current Practices</h3><p className="mt-2 text-slate-600">[Editable current sustainability practices]</p></article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-semibold">Future Goals</h3><p className="mt-2 text-slate-600">[Editable sustainability targets and measurement plan]</p></article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-semibold">Environmental Initiatives</h3><p className="mt-2 text-slate-600">[Editable environmental initiatives and reports]</p></article>
      </div>
      <article className="rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="font-semibold">Certifications & Compliance (Placeholders)</h3>
        <div className="mt-3 flex flex-wrap gap-2">{placeholders.map((p) => <span key={p} className="rounded-full bg-slate-100 px-3 py-1 text-sm">{p}</span>)}</div>
      </article>
      <article className="rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="font-semibold">Organizations We Work With</h3>
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-16 rounded-xl border border-dashed border-slate-300 flex items-center justify-center text-xs text-slate-500">[Logo Placeholder]</div>)}</div>
      </article>
    </section>
  );
}
