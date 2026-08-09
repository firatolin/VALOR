import type { Metadata } from "next";
import { company } from "@/data/site";
import { QuoteForm } from "@/components/forms";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = { title: "Contact Us", description: "Contact details and static enquiry form for Valor Business Group." };

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14 space-y-8">
      <SectionHeader title="Contact Us" subtitle="Reach VALOR BUSINESS GROUP for supply, manufacturing, and procurement enquiries." />
      <div className="grid lg:grid-cols-2 gap-6">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
          <p><strong>Address:</strong> {company.contact.address}</p>
          <p><strong>Phone:</strong> {company.contact.phone}</p>
          <p><strong>Email:</strong> {company.contact.email}</p>
          <p><strong>Website:</strong> {company.contact.website}</p>
          <p><strong>Business Hours:</strong> {company.contact.hours}</p>
          <p><strong>Social Media:</strong> [Social Links]</p>
          <p><strong>WhatsApp:</strong> {company.contact.whatsapp}</p>
        </article>
        <QuoteForm />
      </div>
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">Google Maps Placeholder</div>
    </section>
  );
}
