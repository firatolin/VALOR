import type { Metadata } from "next";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = { title: "Garment Products", description: "Uniform and custom garment supply and manufacturing options." };

const garments = ["Uniforms","Workwear","School uniforms","Corporate garments","Promotional clothing","Protective clothing","T-shirts","Jackets","Vests","Custom garments"];
const options = ["Fabric options", "Sizes", "Colors", "Branding", "Printing", "Embroidery"];

export default function GarmentPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
      <SectionHeader title="Garment Products" subtitle="Supply & Custom Manufacturing" />
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <p className="font-semibold">Product range</p>
        <p className="mt-2 text-slate-600">{garments.join(" • ")}</p>
      </div>
      <div className="mt-6 grid md:grid-cols-3 gap-4">{options.map((option) => <div key={option} className="rounded-xl border border-slate-200 bg-white p-4">{option}: [Editable]</div>)}</div>
    </section>
  );
}
