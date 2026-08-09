import Link from "next/link";
import { Menu, MessageSquareQuote } from "lucide-react";
import { navLinks } from "@/data/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="font-bold tracking-wide text-slate-900">VALOR BUSINESS GROUP</Link>

        <nav className="hidden lg:flex items-center gap-5" aria-label="Primary">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-slate-700 hover:text-sky-700 transition-colors">
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link href="/request-quote" className="inline-flex items-center gap-2 rounded-xl bg-sky-700 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800 transition-colors">
            <MessageSquareQuote size={16} /> Request a Quote
          </Link>
        </div>

        <details className="lg:hidden relative">
          <summary className="list-none cursor-pointer rounded-lg border border-slate-300 p-2" aria-label="Open menu">
            <Menu size={18} />
          </summary>
          <div className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white shadow-xl p-3">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100">
                  {link.name}
                </Link>
              ))}
              <Link href="/request-quote" className="mt-1 rounded-md bg-sky-700 px-3 py-2 text-sm text-white text-center">Request a Quote</Link>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
