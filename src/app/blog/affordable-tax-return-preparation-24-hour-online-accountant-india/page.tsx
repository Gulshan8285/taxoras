import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { siteConfig } from "@/config/siteConfig";
import {
  HelpCircle,
  Clock,
  ShieldCheck,
  ArrowRight,
  Check,
  Phone,
  Sparkles
} from "lucide-react";

export const metadata: Metadata = {
  title: "Affordable Tax Return & 24–48h Online Accountant India (₹699+)",
  description:
    "Affordable tax return preparation & 24–48h online accountant services in India (Bengaluru, Delhi, Mumbai & remote): ITR from ₹699, GST ₹799/mo & bookkeeping ₹1,499/mo.",
  keywords: [
    "cheap tax return",
    "tax return preparation and filing",
    "24 hour accountant bengaluru",
    "day to day accounting",
    "online bookkeeping services in india",
    "affordable online accountant india",
    "affordable itr filing online"
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/affordable-tax-return-preparation-24-hour-online-accountant-india",
  },
  openGraph: {
    title: "Affordable Tax Return Preparation & 24–48h Online Accountant in India (2026) | Taxoras",
    description:
      "Get fast 24–48h online accountant support for ITR filing (₹699+), monthly GST (₹799/mo), and Tally/Zoho day-to-day bookkeeping (₹1,499/mo) across Bengaluru & India.",
    url: "https://www.taxoras.online/blog/affordable-tax-return-preparation-24-hour-online-accountant-india",
    type: "article",
    publishedTime: "2026-12-19T09:00:00+05:30",
    modifiedTime: "2026-12-19T10:00:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "Affordable Tax Return and Online Accountant India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Affordable Tax Return & Online Accountant India (₹699+)",
    description: "ITR from ₹699, GST ₹799/mo & Zoho/Tally bookkeeping ₹1,499/mo with 24–48h SLA.",
    images: ["https://www.taxoras.online/opengraph-image"],
  },
};

export default function AffordableTaxReturnOnlineAccountantPage() {
  const articleUrl = "https://www.taxoras.online/blog/affordable-tax-return-preparation-24-hour-online-accountant-india";

  const FAQS = [
    {
      "@type": "Question",
      "name": "How much does affordable tax return preparation and filing cost in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "At Taxoras Advisory & Compliance, assisted Income Tax Return (ITR-1 salaried & ITR-4 Section 44AD/44ADA presumptive business/freelancer) filing starts at ₹699–₹999, including complete AIS, TIS, and Form 26AS verification so you don't receive defective return (139(9)) or mismatch notices."
      }
    },
    {
      "@type": "Question",
      "name": "Can a startup or small business in Bengaluru, Mumbai, or Delhi get 24–48 hour online accountant support?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Instead of hiring a full-time in-house bookkeeper at ₹25,000–₹40,000/month, businesses use Taxoras's 24–48h SLA cloud accounting desk starting at ₹1,499/month covering Tally Prime / Zoho Books voucher entry, bank reconciliation (BRS), and monthly P&L summaries over WhatsApp."
      }
    },
    {
      "@type": "Question",
      "name": "What is included in day-to-day accounting services for small businesses?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Day-to-day accounting covers sales and purchase register posting, expense categorization, bank and payment gateway reconciliation (BRS), debtor/creditor aging (including 45-day MSME Section 43B(h) tracking), and ready data for monthly GSTR-1/3B and quarterly TDS returns."
      }
    }
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${articleUrl}#article`,
        "isPartOf": { "@type": "WebPage", "@id": articleUrl },
        "headline": "Affordable Tax Return Preparation & 24–48h Online Accountant Services in India (2026 Guide)",
        "description":
          "Compare full-time accountant costs vs 24–48h SLA online bookkeeping (₹1,499/mo), GST filing (₹799/mo), and ITR preparation (₹699+) for Indian startups, freelancers, and MSMEs.",
        "image": "https://www.taxoras.online/opengraph-image",
        "datePublished": "2026-12-19T09:00:00+05:30",
        "dateModified": "2026-12-19T10:00:00+05:30",
        "mainEntityOfPage": articleUrl,
        "author": { "@type": "Organization", "name": "Taxoras Compliance Research Desk", "url": "https://www.taxoras.online" },
        "publisher": {
          "@type": "Organization",
          "name": "Taxoras Advisory & Compliance",
          "url": "https://www.taxoras.online",
          "logo": { "@type": "ImageObject", "url": "https://www.taxoras.online/icon.svg" }
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${articleUrl}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.taxoras.online" },
          { "@type": "ListItem", "position": 2, "name": "Blog & Guides", "item": "https://www.taxoras.online/blog" },
          { "@type": "ListItem", "position": 3, "name": "Affordable Tax Return & Online Accountant", "item": articleUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${articleUrl}#faq`,
        "mainEntity": FAQS
      }
    ]
  };

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
    "Hello Taxoras, I need affordable tax return preparation (₹699+) / day-to-day online accountant support (₹1,499/mo). Please share details."
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#140F0B] text-[#FAF4EF]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <main className="flex-1 pb-16">
        <section className="bg-gradient-to-b from-[#1C140E] to-[#140F0B] border-b border-[#3D2B1F] py-8 sm:py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs text-[#C5A880] mb-4">
              <Link href="/" className="hover:text-amber-400">Home</Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-amber-400">Blog &amp; Guides</Link>
              <span>/</span>
              <span className="text-[#FAF4EF] font-medium">Affordable Tax Return &amp; Online Accountant</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                24–48h SLA Turnaround • ITR ₹699+ • Accounting ₹1,499/mo
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2A1E15] border border-[#3D2B1F] text-xs text-[#C5A880]">
                <Clock className="w-3 h-3" />
                6 min read
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              Affordable Tax Return Preparation &amp; 24–48h Online Accountant Services in India (2026)
            </h1>
            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              How freelancers, salaried employees, Bengaluru startups, and MSMEs across India get accurate tax return filing and day-to-day Zoho/Tally bookkeeping without paying ₹30,000/month in-house salaries.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          <section className="bg-[#1C140E] border-2 border-emerald-600/40 rounded-2xl p-6 sm:p-7 shadow-lg space-y-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <h2 className="text-base sm:text-lg font-bold text-emerald-300">
                2026 Transparent Fee Matrix: Tax Returns &amp; Day-to-Day Bookkeeping
              </h2>
            </div>
            <div className="overflow-x-auto rounded-xl border border-[#3D2B1F] mt-2">
              <table className="w-full text-left text-xs sm:text-sm text-[#FAF4EF]">
                <thead className="bg-[#241912] text-amber-300 uppercase text-[11px] font-bold border-b border-[#3D2B1F]">
                  <tr>
                    <th className="p-3">Service</th>
                    <th className="p-3">What&apos;s Included</th>
                    <th className="p-3">Starting Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E1F16] bg-[#18110C]">
                  <tr>
                    <td className="p-3 font-bold text-amber-200">Salaried &amp; Freelancer ITR (ITR-1 / ITR-4)</td>
                    <td className="p-3 text-[#C5A880]">Form 16, AIS/26AS verification, Sec 44AD/44ADA &amp; refund tracking</td>
                    <td className="p-3 text-emerald-400 font-bold">From ₹699 – ₹999</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">Monthly GST Return + 2B Match</td>
                    <td className="p-3 text-[#C5A880]">GSTR-1 + GSTR-3B + 100% GSTR-2B purchase reconciliation</td>
                    <td className="p-3 text-emerald-400 font-bold">From ₹799 / month</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">Day-to-Day Cloud Accounting</td>
                    <td className="p-3 text-[#C5A880]">Tally Prime / Zoho Books ledgers, BRS &amp; monthly trial balance</td>
                    <td className="p-3 text-emerald-400 font-bold">From ₹1,499 / month</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">Balance Sheet &amp; P&amp;L Compilation</td>
                    <td className="p-3 text-[#C5A880]">Year-end financial statements &amp; depreciation schedules</td>
                    <td className="p-3 text-emerald-400 font-bold">From ₹2,999</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Quick Links to Core Money Pages */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              Explore Dedicated Accounting &amp; Tax Return Desks
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 text-xs">
              {[
                { label: "Bengaluru 24–48h Accounting", href: "/locations/bengaluru/daily-accounting" },
                { label: "Gurugram Accounting Desk", href: "/locations/gurugram/daily-accounting" },
                { label: "Day-to-Day Accounting India", href: "/services/daily-accounting" },
                { label: "Income Tax Return (₹699+)", href: "/services/income-tax-return" },
                { label: "Balance Sheet & P&L", href: "/services/balance-sheet" },
                { label: "Debtors/Creditors Reconcile", href: "/services/debtors-creditors-reconciliation" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="p-3 rounded-xl bg-[#1C140E] border border-[#3D2B1F] hover:border-amber-500 text-amber-300 font-semibold flex items-center justify-between">
                  <span>{l.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-[#201610] via-[#2A1D15] to-[#201610] border border-amber-600/40 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              Talk to a Dedicated Tax &amp; Accounting Specialist Today
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>24–48 hour onboarding &amp; WhatsApp support</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Clear fixed pricing — zero surprise add-ons</span>
              </div>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg">
                <span>Chat on WhatsApp (+91 88103 81949)</span>
              </a>
              <a href={siteConfig.links.phoneUrl} className="inline-flex items-center justify-center gap-2 bg-[#18110C] hover:bg-[#241912] text-[#FAF4EF] font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-[#3D2B1F]">
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call Helpline</span>
              </a>
            </div>
          </section>

          <section className="space-y-4 pt-4 border-t border-[#3D2B1F]">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-400" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((faq, idx) => (
                <div key={idx} className="bg-[#1C140E] rounded-xl p-4 sm:p-5 border border-[#3D2B1F] space-y-2">
                  <h3 className="text-xs sm:text-sm font-bold text-amber-300">{faq.name}</h3>
                  <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">{faq.acceptedAnswer.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
