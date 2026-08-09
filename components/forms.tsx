import Link from "next/link";
import { company } from "@/data/site";

export function QuoteForm() {
  const fields = ["Full Name", "Organization", "Email", "Phone", "Product/Service", "Quantity", "Project Type"];

  return (
    <form className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" aria-label="Request a quote form">
      <div className="grid md:grid-cols-2 gap-4">
        {fields.map((label) => (
          <label key={label} className="text-sm text-slate-700">
            {label}
            <input className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" placeholder={`Enter ${label.toLowerCase()}`} />
          </label>
        ))}
      </div>
      <label className="mt-4 block text-sm text-slate-700">
        Message
        <textarea className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 min-h-28" placeholder="Share your requirements" />
      </label>
      <button type="button" className="mt-4 rounded-xl bg-sky-700 px-4 py-2 text-white font-semibold">Submit Request</button>
      <p className="mt-3 text-sm text-slate-600">Static form notice: This form does not submit data online. Send your request to <strong>{company.contact.email}</strong> or call <strong>{company.contact.phone}</strong>. WhatsApp: <strong>{company.contact.whatsapp}</strong>.</p>
      <div className="mt-3 text-sm text-sky-700">
        <Link href={`mailto:${company.contact.email}`}>Email CTA</Link> · <Link href={`tel:${company.contact.phone}`}>Phone CTA</Link> · <Link href="#">WhatsApp CTA</Link>
      </div>
    </form>
  );
}
