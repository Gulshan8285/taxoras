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
  title: "Online GST, TCS & Accounts Reconciliation Services (₹799+)",
  description:
    "Managed accounts reconciliation services in India: GSTR-2B purchase matching, e-commerce TCS reconciliation (GSTR-8), Bank BRS, 26AS/AIS & state E-Way Bill limits (Rajasthan ₹1L/₹2L).",
  keywords: [
    "reconciliation services",
    "accounts reconciliation services",
    "online reconciliation system",
    "tcs reconciliation",
    "bank reconciliation services",
    "eway bill limit in rajasthan",
    "eway bill rules",
    "gstr 2b purchase reconciliation"
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/gst-tds-tcs-accounts-reconciliation-services-india",
  },
  openGraph: {
    title: "Online Accounts, GSTR-2B, E-Commerce TCS & Bank Reconciliation Services India (2026) | Taxoras",
    description:
      "End-to-end reconciliation services for Indian MSMEs & e-commerce sellers: GSTR-2B ITC, Amazon/Flipkart Section 52 TCS, 26AS vs Books, Bank BRS & state E-Way Bill limits.",
    url: "https://www.taxoras.online/blog/gst-tds-tcs-accounts-reconciliation-services-india",
    type: "article",
    publishedTime: "2026-12-10T09:00:00+05:30",
    modifiedTime: "2026-12-10T10:00:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "Accounts GST TCS and Bank Reconciliation Services India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online GST, TCS & Accounts Reconciliation India (2026)",
    description: "GSTR-2B, Amazon/Flipkart TCS, Bank BRS & 26AS reconciliation from ₹799–₹999/mo.",
    images: ["https://www.taxoras.online/opengraph-image"],
  },
};

export default function AccountsTcsReconciliationGuidePage() {
  const articleUrl = "https://www.taxoras.online/blog/gst-tds-tcs-accounts-reconciliation-services-india";

  const FAQS = [
    {
      "@type": "Question",
      "name": "What does accounts and tax reconciliation cover for an Indian business?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Complete business reconciliation covers five pillars: (1) Bank Reconciliation Statement (BRS) matching bank feeds with Tally/Zoho cash books, (2) GSTR-2B vs Purchase Register matching for 100% eligible ITC, (3) E-Commerce Section 52 GST TCS & Section 194-O TDS reconciliation across Amazon/Flipkart/Meesho settlements, (4) Form 26AS & AIS vs Revenue reconciliation, and (5) Debtors/Creditors aging with Section 43B(h) 45-day MSME tracking."
      }
    },
    {
      "@type": "Question",
      "name": "How does GST TCS reconciliation work for Amazon, Flipkart, and Meesho sellers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Marketplace operators collect 0.5% GST TCS (0.25% CGST + 0.25% SGST, or 0.5% IGST) under Section 52 and report it in GSTR-8. Sellers must reconcile marketplace MTR/tax reports against the 'TDS and TCS Credit Received' tile on gst.gov.in every month; once accepted, the TCS amount credits directly into your GST Electronic Cash Ledger to pay GSTR-3B tax."
      }
    },
    {
      "@type": "Question",
      "name": "What is the E-Way Bill limit in Rajasthan vs all-India rules?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For inter-state movement across India, an E-Way Bill is mandatory above ₹50,000 consignment value under Rule 138. Within Rajasthan (intra-state), the threshold is ₹1,00,000 for inter-city movement between districts, and ₹2,00,000 for intra-city movement within the same municipal limit (excluding specified goods such as tobacco, pan masala, wood, and iron/steel)."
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
        "headline": "Online Accounts, GSTR-2B, E-Commerce TCS & Bank Reconciliation Services in India (2026)",
        "description":
          "Comprehensive guide to online accounts reconciliation, Amazon/Flipkart Section 52 TCS credit claiming, Bank BRS, Form 26AS matching, and state E-Way Bill limits.",
        "image": "https://www.taxoras.online/opengraph-image",
        "datePublished": "2026-12-10T09:00:00+05:30",
        "dateModified": "2026-12-10T10:00:00+05:30",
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
          { "@type": "ListItem", "position": 3, "name": "Accounts, GST & TCS Reconciliation", "item": articleUrl }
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
    "Hello Taxoras, I need help with monthly Accounts / GSTR-2B / E-commerce TCS / Bank Reconciliation for my business. Please share pricing."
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
              <span className="text-[#FAF4EF] font-medium">Accounts, GST &amp; TCS Reconciliation</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                5-Way Financial &amp; Tax Reconciliation
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2A1E15] border border-[#3D2B1F] text-xs text-[#C5A880]">
                <Clock className="w-3 h-3" />
                7 min read
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              Online Accounts, GSTR-2B, E-Commerce TCS &amp; Bank Reconciliation Services in India (2026)
            </h1>
            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              Eliminate unclaimed GST cash ledger TCS, lost GSTR-2B credits, bank book variances, and E-Way Bill dispatch mismatches with structured monthly reconciliation starting at ₹799–₹999/month.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          <section className="bg-[#1C140E] border-2 border-emerald-600/40 rounded-2xl p-6 sm:p-7 shadow-lg space-y-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <h2 className="text-base sm:text-lg font-bold text-emerald-300">
                5 Reconciliations Every Growing Indian Business Needs Monthly
              </h2>
            </div>
            <div className="overflow-x-auto rounded-xl border border-[#3D2B1F] mt-2">
              <table className="w-full text-left text-xs sm:text-sm text-[#FAF4EF]">
                <thead className="bg-[#241912] text-amber-300 uppercase text-[11px] font-bold border-b border-[#3D2B1F]">
                  <tr>
                    <th className="p-3">Reconciliation Type</th>
                    <th className="p-3">What Is Matched</th>
                    <th className="p-3">Taxoras Starting Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E1F16] bg-[#18110C]">
                  <tr>
                    <td className="p-3 font-bold text-amber-200">1. GSTR-2B vs Purchase Books</td>
                    <td className="p-3 text-[#C5A880]">Supplier GSTIN, invoice value &amp; Section 16(2)(aa) ITC</td>
                    <td className="p-3 text-emerald-400 font-bold">Included in ₹799/mo GST Plan</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">2. E-Commerce TCS &amp; 194-O</td>
                    <td className="p-3 text-[#C5A880]">Amazon/Flipkart MTR vs GSTR-8 TCS &amp; Form 26AS 194-O TDS</td>
                    <td className="p-3 text-emerald-400 font-bold">From ₹999/mo</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">3. Bank Reconciliation (BRS)</td>
                    <td className="p-3 text-[#C5A880]">Current account statements, UPI/razorpay settlements vs Tally/Zoho</td>
                    <td className="p-3 text-emerald-400 font-bold">From ₹999/mo</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">4. Debtors &amp; Creditors (43B(h))</td>
                    <td className="p-3 text-[#C5A880]">Receivable aging &amp; MSME vendor 45-day payment disallowance check</td>
                    <td className="p-3 text-emerald-400 font-bold">From ₹999/mo</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">5. E-Way Bill vs GSTR-1 Sales</td>
                    <td className="p-3 text-[#C5A880]">ewaybillgst.gov.in dispatches vs outward B2B invoices</td>
                    <td className="p-3 text-emerald-400 font-bold">Included in Standard ₹1,499/mo</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* E-way Bill State Limits Table (Rajasthan + Major States) */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              E-Way Bill Threshold Limits (Rajasthan ₹1L / ₹2L Rule vs Major Indian States)
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Before closing monthly sales reconciliation, always match E-Way Bill portal dispatches with GSTR-1. Note how intrastate limits differ across key trading states:
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#3D2B1F]">
              <table className="w-full text-left text-xs sm:text-sm text-[#FAF4EF]">
                <thead className="bg-[#241912] text-amber-300 uppercase text-[11px] font-bold border-b border-[#3D2B1F]">
                  <tr>
                    <th className="p-3">State / Movement Type</th>
                    <th className="p-3">E-Way Bill Mandatory Above</th>
                    <th className="p-3">Key Exception Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E1F16] bg-[#18110C]">
                  <tr>
                    <td className="p-3 font-bold text-amber-200">All India — Inter-State</td>
                    <td className="p-3 text-emerald-300 font-bold">₹50,000</td>
                    <td className="p-3 text-[#C5A880]">Mandatory even below ₹50k for inter-state job work &amp; handicrafts</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">Rajasthan — Intra-State (Inter-City)</td>
                    <td className="p-3 text-emerald-300 font-bold">₹1,00,000 (₹1 Lakh)</td>
                    <td className="p-3 text-[#C5A880]">Movement between two cities/districts inside Rajasthan</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">Rajasthan — Intra-City (Same City)</td>
                    <td className="p-3 text-emerald-300 font-bold">₹2,00,000 (₹2 Lakhs)</td>
                    <td className="p-3 text-[#C5A880]">Excludes tobacco, pan masala, wood &amp; iron/steel items</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">Delhi &amp; Maharashtra — Intra-State</td>
                    <td className="p-3 text-emerald-300 font-bold">₹1,00,000 (₹1 Lakh)</td>
                    <td className="p-3 text-[#C5A880]">Movement within Delhi NCT or within Maharashtra state</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">UP, Karnataka, Haryana, Telangana</td>
                    <td className="p-3 text-emerald-300 font-bold">₹50,000</td>
                    <td className="p-3 text-[#C5A880]">Follows standard ₹50,000 intra-state threshold</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-[#201610] via-[#2A1D15] to-[#201610] border border-amber-600/40 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              Outsource Monthly Bank, GST &amp; E-Commerce TCS Reconciliation
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Claim 100% stuck Amazon/Flipkart GST TCS cash credits</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Audit-ready Tally / Zoho Books BRS every month</span>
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
              <Link href="/services/bank-reconciliation" className="inline-flex items-center justify-center gap-2 bg-[#18110C] hover:bg-[#241912] text-amber-300 font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-[#3D2B1F]">
                <span>BRS Service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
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
