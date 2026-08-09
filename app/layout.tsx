import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";


export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Valor Business Group | Supply, Manufacturing & Business Solutions",
    template: "%s | Valor Business Group",
  },
  description:
    "Valor Business Group provides educational products, ICT supplies, stationery, sanitary products, garments, furniture, packaging solutions, and business supply services.",
  openGraph: {
    title: "Valor Business Group | Supply, Manufacturing & Business Solutions",
    description:
      "Reliable B2B supplier and manufacturing partner for institutions, NGOs, schools, businesses, and development organizations.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Valor Business Group | Supply, Manufacturing & Business Solutions",
    description:
      "Reliable supply, quality manufacturing, and practical business solutions for organizations.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-50 text-slate-900 font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
