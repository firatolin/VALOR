import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/data/products";

export function CategoryCard({ name, description, examples, slug }: { name: string; description: string; examples: string[]; slug: string }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="h-40 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 text-sm">{name}</div>
      <h3 className="mt-4 text-lg font-semibold text-slate-900">{name}</h3>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
      <p className="mt-2 text-xs text-slate-500">{examples.join(" • ")}</p>
      <Link href={`/${slug}`} className="mt-4 inline-block text-sm font-semibold text-sky-700 hover:text-sky-800">Explore Category →</Link>
    </article>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:-translate-y-1 transition-transform">
      <Image src={product.image} width={500} height={320} alt={product.name} className="h-44 w-full object-cover rounded-xl bg-slate-100" loading="lazy" />
      <h3 className="mt-4 text-lg font-semibold text-slate-900">{product.name}</h3>
      <p className="text-sm text-sky-700">{product.category} · {product.ageOrApplication}</p>
      <p className="mt-2 text-sm text-slate-600">{product.description}</p>
      <p className="mt-2 text-xs text-slate-500">Benefits: {product.benefits.join(", ")}</p>
      <p className="mt-2 text-xs text-slate-500">Specification: {product.specifications[0]}</p>
      <div className="mt-4 flex gap-3 text-sm">
        <Link href={`/product-showcase/${product.slug}`} className="font-semibold text-sky-700">View Product</Link>
        <Link href="/request-quote" className="font-semibold text-emerald-700">Request Quote</Link>
      </div>
    </article>
  );
}

export function ProjectCard({ project }: { project: { name: string; client: string; year: string; category: string; productsSupplied: string; description: string; image: string } }) {
  return (
    <article className="rounded-2xl border border-slate-200 p-5 bg-white shadow-sm">
      <Image src={project.image} width={500} height={280} alt={project.name} className="h-40 w-full rounded-xl bg-slate-100 object-cover" loading="lazy" />
      <h3 className="mt-4 font-semibold text-slate-900">{project.name}</h3>
      <p className="text-sm text-slate-600">{project.client} · {project.year}</p>
      <p className="text-sm text-slate-700 mt-2">{project.category}</p>
      <p className="text-sm text-slate-600">Products Supplied: {project.productsSupplied}</p>
      <p className="text-sm text-slate-600 mt-2">{project.description}</p>
    </article>
  );
}
