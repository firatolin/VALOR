"use client";

import { useMemo, useState } from "react";
import { products, showcaseFilters } from "@/data/products";
import { ProductCard } from "@/components/cards";

export function Showcase() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const filterMatch = filter === "All" || p.category === filter || (filter === "Toys" && p.category === "Educational");
      const searchMatch = `${p.name} ${p.description}`.toLowerCase().includes(search.toLowerCase());
      return filterMatch && searchMatch;
    });
  }, [filter, search]);

  return (
    <section>
      <div className="flex flex-wrap gap-2 mb-4">
        {showcaseFilters.map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-4 py-2 text-sm border ${filter === f ? "bg-sky-700 text-white border-sky-700" : "border-slate-300 text-slate-700"}`}>
            {f}
          </button>
        ))}
      </div>
      <label className="sr-only" htmlFor="search">Search products</label>
      <input id="search" type="search" placeholder="Search product showcase" value={search} onChange={(e) => setSearch(e.target.value)} className="mb-6 w-full max-w-lg rounded-xl border border-slate-300 px-4 py-2" />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((product) => <ProductCard key={product.slug} product={product} />)}
      </div>
    </section>
  );
}
