import type { Metadata } from "next";
import { QuoteForm } from "@/components/forms";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = { title: "Request a Quote", description: "Static quote request form with email, phone, and WhatsApp CTAs." };

export default function RequestQuotePage() {
  return (
    <section className="mx-auto max-w-4xl px-4 sm:px-6 py-14">
      <SectionHeader title="Request a Quote" subtitle="Share your procurement needs and product requirements." />
      <QuoteForm />
    </section>
  );
}
