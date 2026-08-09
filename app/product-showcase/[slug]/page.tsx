import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  return { title: product ? product.name : "Product Detail", description: product?.description ?? "Product detail page" };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return notFound();

  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
      <div className="grid lg:grid-cols-2 gap-8">
        <Image src={product.image} width={800} height={600} alt={product.name} className="w-full rounded-2xl border border-slate-200 bg-white object-cover" />
        <div>
          <p className="text-sm text-sky-700 font-semibold">{product.category}</p>
          <h1 className="mt-2 text-3xl font-bold">{product.name}</h1>
          <p className="mt-3 text-slate-600">{product.description}</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li><strong>Age / Application:</strong> {product.ageOrApplication}</li>
            <li><strong>Material:</strong> {product.material}</li>
            <li><strong>Dimensions:</strong> {product.dimensions}</li>
            <li><strong>Available Colors:</strong> {product.colors}</li>
            <li><strong>Packaging:</strong> {product.packaging}</li>
          </ul>
          <div className="mt-5 flex gap-3">
            <Link href="/request-quote" className="rounded-xl bg-sky-700 text-white px-4 py-2 font-semibold">Request a Quote</Link>
            <Link href="#" className="rounded-xl border border-slate-300 px-4 py-2 font-semibold">Download Product Information</Link>
          </div>
        </div>
      </div>

      <div className="mt-10 grid md:grid-cols-2 gap-6">
        <article className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="font-semibold text-xl">Overview</h2><p className="mt-2 text-slate-600">{product.description}</p></article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="font-semibold text-xl">Specifications</h2><ul className="mt-2 text-slate-600 space-y-1">{product.specifications.map((s) => <li key={s}>• {s}</li>)}</ul></article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="font-semibold text-xl">Applications</h2><p className="mt-2 text-slate-600">{product.ageOrApplication}</p></article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="font-semibold text-xl">Benefits</h2><ul className="mt-2 text-slate-600 space-y-1">{product.benefits.map((b) => <li key={b}>• {b}</li>)}</ul></article>
      </div>

      <article className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold text-xl">Gallery</h2>
        <p className="mt-2 text-slate-600">[Add product gallery images]</p>
      </article>

      <article className="mt-8">
        <h2 className="font-semibold text-xl">Related Products</h2>
        <div className="mt-3 flex flex-wrap gap-2">{related.length ? related.map((r) => <Link key={r.slug} href={`/product-showcase/${r.slug}`} className="rounded-full bg-slate-100 px-3 py-1 text-sm">{r.name}</Link>) : <span className="text-sm text-slate-500">No related products added yet.</span>}</div>
      </article>
    </section>
  );
}
