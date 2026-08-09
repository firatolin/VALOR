import type { Metadata } from "next";
import { testimonials } from "@/data/testimonials";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = { title: "Testimonials", description: "Placeholder testimonials marked for replacement with verified client statements." };

export default function TestimonialsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
      <SectionHeader title="Testimonials" subtitle="No real customer claims are shown. Replace these placeholders with verified testimonials." />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{testimonials.map((t) => <article key={t.id} className="rounded-2xl border border-slate-200 bg-white p-6"><p className="text-xs text-amber-700 font-semibold">{t.label}</p><p className="mt-3 text-slate-700">“{t.text}”</p><p className="mt-4 text-sm text-slate-600">{t.name} · {t.position}</p><p className="text-sm text-slate-500">{t.organization} · {t.projectCategory}</p></article>)}</div>
    </section>
  );
}
