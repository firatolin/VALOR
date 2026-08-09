import type { Metadata } from "next";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = { title: "Packaging Solutions", description: "Custom packaging solutions for SMEs, startups, retailers, and manufacturers." };

const products = ["Product boxes","Custom cartons","Paper bags","Shopping bags","Labels","Stickers","Product packaging","Custom printed packaging","Food/product packaging","Promotional packaging","Retail packaging"];
const customers = ["Small businesses","Medium businesses","Startups","Retailers","Food businesses","Manufacturers","Local brands"];
const process = ["Share Your Product","Choose Packaging","Approve Design","Production","Delivery"];

export default function PackagingPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14 space-y-8">
      <SectionHeader title="Packaging That Helps Your Business Stand Out." subtitle="Professional packaging support for growing brands and institutional product programs." />
      <article className="rounded-2xl bg-white border border-slate-200 p-6"><h3 className="font-semibold">Products and services</h3><p className="mt-2 text-slate-600">{products.join(" • ")}</p></article>
      <article className="rounded-2xl bg-white border border-slate-200 p-6"><h3 className="font-semibold">Target customers</h3><p className="mt-2 text-slate-600">{customers.join(" • ")}</p></article>
      <div className="grid md:grid-cols-5 gap-3">{process.map((step, i) => <div key={step} className="rounded-xl border border-slate-200 bg-white p-4 text-sm"><p className="font-semibold">{i + 1}</p><p>{step}</p></div>)}</div>
    </section>
  );
}
