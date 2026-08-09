import type { Metadata } from "next";
import { reviewSummary, reviews } from "@/data/reviews";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = { title: "Reviews", description: "Editable sample product reviews and ratings for static display." };

export default function ReviewsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
      <SectionHeader title="Product Reviews" subtitle="Static sample reviews until verified customer reviews are available." />
      <div className="rounded-2xl border border-slate-200 bg-white p-6 mb-6"><p className="text-2xl font-bold">{reviewSummary.stars}</p><p className="text-slate-700">{reviewSummary.rating}</p></div>
      <div className="grid md:grid-cols-2 gap-6">{reviews.map((r, i) => <article key={i} className="rounded-2xl border border-slate-200 bg-white p-6"><p className="font-semibold">{r.rating}</p><p className="mt-2 text-slate-700">“{r.text}”</p><p className="mt-3 text-sm text-slate-500">{r.customerType} · {r.product} · {r.date}</p></article>)}</div>
    </section>
  );
}
