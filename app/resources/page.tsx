import type { Metadata } from "next";
import { resources } from "@/data/resources";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = { title: "Resources / Catalogue", description: "Downloadable placeholder resource links for company and product catalogues." };

export default function ResourcesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
      <SectionHeader title="Resources / Catalogue" subtitle="Replace placeholder links with approved downloadable documents." />
      <div className="grid md:grid-cols-2 gap-4">{resources.map((resource) => <article key={resource.name} className="rounded-2xl border border-slate-200 bg-white p-5 flex items-center justify-between"><div><h3 className="font-semibold">{resource.name}</h3><p className="text-sm text-slate-500">{resource.file}</p></div><a href="#" className="rounded-lg bg-slate-900 text-white px-3 py-2 text-sm">Download</a></article>)}</div>
    </section>
  );
}
