import Link from "next/link";
import { categories, company, procurementFeatures } from "@/data/site";
import { SectionHeader } from "@/components/section-header";
import { CategoryCard, ProductCard } from "@/components/cards";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="inline-flex rounded-full bg-sky-100 text-sky-800 px-3 py-1 text-xs font-semibold">Professional B2B Supply & Manufacturing Partner</p>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">{company.tagline}</h1>
            <p className="mt-4 text-lg text-slate-600">{company.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/request-quote" className="rounded-xl bg-sky-700 px-5 py-3 text-white font-semibold">Request a Quote</Link>
              <Link href="/products-services" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold">Explore Our Products</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              "Educational Toys",
              "Learning Kits",
              "Computers",
              "Stationery",
              "Furniture",
              "Garments",
              "Sanitary Products",
              "Packaging",
            ].map((item) => (
              <div key={item} className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm text-sm font-medium text-slate-700">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-14">
        <SectionHeader title="One Partner. Multiple Solutions." subtitle="Trusted support for NGOs, institutions, schools, businesses, and procurement teams." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {company.stats.map((stat) => (
            <div key={stat} className="rounded-2xl bg-white border border-slate-200 p-5 text-center font-semibold text-slate-800">{stat}</div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-14">
        <SectionHeader
          title="Our Products & Services"
          subtitle="From educational materials to ICT infrastructure and business packaging, we provide practical solutions designed around your organization's needs."
        />
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {categories.map((category) => <CategoryCard key={category.slug} {...category} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-14">
        <SectionHeader title="Featured Products" subtitle="Editable sample products for catalogue planning and procurement discussions." />
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {products.slice(0, 6).map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-14">
        <SectionHeader title="Built for Institutional & Bulk Procurement" subtitle="Designed for organizations requiring reliable, repeatable supply and documentation." />
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="font-semibold">Eligible organization types (editable):</p>
            <p className="mt-2 text-slate-600">Schools · NGOs · Government institutions · Businesses · Development organizations · Offices · Retailers</p>
          </div>
          <ul className="rounded-2xl border border-slate-200 bg-white p-6 grid sm:grid-cols-2 gap-3">
            {procurementFeatures.map((feature) => <li key={feature} className="text-slate-700">• {feature}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
