import Link from "next/link";
import { company, categories } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-16 bg-slate-950 text-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-white">{company.name}</h3>
          <p className="mt-3 text-sm text-slate-300">Reliable B2B supplier, manufacturer, and business solutions partner for institutions and organizations.</p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Products & Services</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}><Link href={`/${c.slug}`} className="hover:text-white">{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Company</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/about">About</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/sustainability">Sustainability</Link></li>
            <li><Link href="/resources">Resources</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>{company.contact.phone}</li>
            <li>{company.contact.email}</li>
            <li>{company.contact.address}</li>
            <li>[Social Media]</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 px-4 sm:px-6 text-xs text-slate-400 flex flex-col md:flex-row gap-2 justify-between max-w-7xl mx-auto">
        <span>© 2026 Valor Business Group. All Rights Reserved.</span>
        <span>Privacy Policy · Terms & Conditions</span>
      </div>
    </footer>
  );
}
