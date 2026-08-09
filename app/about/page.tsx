import type { Metadata } from "next";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = {
  title: "About Us",
  description: "Who we are, mission, vision, and values of Valor Business Group.",
};

const values = ["Integrity", "Quality", "Reliability", "Innovation", "Customer Focus", "Sustainability", "Accountability"];
const whyChoose = [
  "Reliable Supply",
  "Quality Products",
  "Custom Manufacturing",
  "Competitive Solutions",
  "Responsive Service",
  "Long-Term Partnerships",
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14 space-y-10">
      <SectionHeader title="Who We Are" subtitle="VALOR BUSINESS GROUP is a supplier, manufacturer, and business solutions provider serving organizations and institutions with practical, reliable products." />
      <div className="grid md:grid-cols-2 gap-6">
        <article className="rounded-2xl bg-white border border-slate-200 p-6"><h3 className="font-semibold text-lg">Our Mission</h3><p className="mt-2 text-slate-600">To provide dependable supply and manufacturing solutions that enable organizations to operate efficiently and serve communities effectively.</p></article>
        <article className="rounded-2xl bg-white border border-slate-200 p-6"><h3 className="font-semibold text-lg">Our Vision</h3><p className="mt-2 text-slate-600">To be a trusted long-term B2B partner for institutions, NGOs, schools, and businesses.</p></article>
      </div>
      <article className="rounded-2xl bg-white border border-slate-200 p-6">
        <h3 className="font-semibold text-lg">Our Values</h3>
        <div className="mt-3 flex flex-wrap gap-2">{values.map((v) => <span key={v} className="rounded-full bg-slate-100 px-3 py-1 text-sm">{v}</span>)}</div>
      </article>
      <article className="rounded-2xl bg-white border border-slate-200 p-6"><h3 className="font-semibold text-lg">What We Do</h3><p className="mt-2 text-slate-600">Supply and manufacturing across educational products, ICT, stationery, sanitary items, garments, furniture, and packaging solutions.</p></article>
      <div>
        <SectionHeader title="Why Choose Valor" subtitle="Professional support tailored for institutional procurement." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{whyChoose.map((item) => <div key={item} className="rounded-xl border border-slate-200 bg-white p-4">{item}</div>)}</div>
      </div>
    </section>
  );
}
