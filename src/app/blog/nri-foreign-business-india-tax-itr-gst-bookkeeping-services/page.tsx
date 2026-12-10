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
  Sparkles,
  Globe2
} from "lucide-react";

export const metadata: Metadata = {
  title: "NRI & Foreign Startup India Tax, ITR, GST & Bookkeeping",
  description:
    "Affordable Indian ITR-2/ITR-3 filing for NRIs (USA, UAE, Canada, UK, Singapore, Australia) & outsourced bookkeeping, GST Export LUT (RFD-11) & TDS 27Q compliance.",
  keywords: [
    "nri itr filing india online",
    "affordable bookkeeping india remote",
    "outsourced bookkeeping india small business",
    "gst export of services lut rfd 11",
    "indian subsidiary gst tds accounting",
    "form 27q nri tds return filing",
    "income tax returns guide india nri"
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/nri-foreign-business-india-tax-itr-gst-bookkeeping-services",
  },
  openGraph: {
    title: "NRI & Global Founders: Affordable India ITR, GST, TDS 27Q & Bookkeeping (2026) | Taxoras",
    description:
      "100% digital Indian tax & bookkeeping desk for NRIs (US, UAE, Canada, UK, Singapore, Australia) and Indian SaaS/service exporters. Transparent pricing & WhatsApp coordination.",
    url: "https://www.taxoras.online/blog/nri-foreign-business-india-tax-itr-gst-bookkeeping-services",
    type: "article",
    publishedTime: "2026-12-10T09:00:00+05:30",
    modifiedTime: "2026-12-10T10:00:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "NRI and Global Business India Tax and Bookkeeping" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NRI & Global Business India Tax, GST & Bookkeeping (2026)",
    description: "Remote Indian ITR-2, TDS, GST LUT & cloud bookkeeping for NRIs and overseas founders.",
    images: ["https://www.taxoras.online/opengraph-image"],
  },
};

export default function NriGlobalBookkeepingTaxGuidePage() {
  const articleUrl = "https://www.taxoras.online/blog/nri-foreign-business-india-tax-itr-gst-bookkeeping-services";

  const FAQS = [
    {
      "@type": "Question",
      "name": "Which ITR form must an NRI living in the USA, UAE, Canada, Singapore, or Australia file in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Non-Resident Indians (NRIs) cannot file ITR-1 (Sahaj). NRIs earning Indian rental income, NRO bank interest, dividends, or capital gains from mutual funds/shares/property must file Form ITR-2 (or Form ITR-3 if they also have Indian business/professional income) to reconcile AIS/26AS and claim excess Section 195 TDS refunds."
      }
    },
    {
      "@type": "Question",
      "name": "How do Indian freelancers and SaaS agencies invoice US, UK, UAE, or Singapore clients with 0% GST?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Export of services under Section 2(6) of the IGST Act (where recipient is outside India and payment is received in convertible foreign exchange / FIRC) qualifies as a Zero-Rated Supply under Section 16. By filing an annual Letter of Undertaking (Form GST RFD-11 LUT) on gst.gov.in, exporters legally raise 0% IGST invoices without paying upfront tax."
      }
    },
    {
      "@type": "Question",
      "name": "Can overseas founders manage an Indian entity's GST, TDS, and bookkeeping 100% remotely?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Taxoras manages monthly cloud bookkeeping (Zoho Books / Tally), GSTR-1/3B/2B filings (from ₹799/mo), quarterly TDS Form 24Q/26Q/27Q (from ₹999/qtr), and bank reconciliation completely online with async WhatsApp and email updates across US, UK, UAE, Singapore, and Australian time zones."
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
        "headline": "NRI & Global Founders Guide: Affordable India ITR-2, GST Export LUT, TDS & Cloud Bookkeeping (2026)",
        "description":
          "Remote Indian tax compliance and cloud bookkeeping for NRIs in the USA, UAE, Canada, UK, Singapore, and Australia, plus Indian SaaS/service exporters.",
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
          { "@type": "ListItem", "position": 3, "name": "NRI & Global India Tax & Bookkeeping", "item": articleUrl }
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
    "Hello Taxoras, I am reaching out regarding NRI ITR / Indian subsidiary GST, TDS & remote cloud bookkeeping. Please share pricing and process."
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
              <span className="text-[#FAF4EF] font-medium">NRI &amp; Global India Compliance</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-600/40 text-amber-300 text-xs font-bold">
                <Globe2 className="w-3.5 h-3.5" />
                USA • UAE • Canada • UK • Singapore • Australia
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2A1E15] border border-[#3D2B1F] text-xs text-[#C5A880]">
                <Clock className="w-3 h-3" />
                7 min read
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              NRI &amp; Overseas Founders Guide: Affordable India ITR, GST Export LUT &amp; Cloud Bookkeeping (2026)
            </h1>
            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              Manage your Indian income tax returns (ITR-2/3), Indian company bookkeeping, GST export compliance (RFD-11 LUT), and quarterly TDS filings 100% remotely via WhatsApp &amp; encrypted cloud folders.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          <section className="bg-[#1C140E] border-2 border-amber-600/40 rounded-2xl p-6 sm:p-7 shadow-lg space-y-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <h2 className="text-base sm:text-lg font-bold text-amber-300">
                Who This Remote Desk Serves
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-1">
              <div className="p-4 rounded-xl bg-[#140F0B] border border-[#3D2B1F] space-y-1">
                <strong className="text-amber-300 block">1. NRIs (US, UAE, Canada, SG, AU)</strong>
                <p className="text-[#C5A880]">ITR-2 filing for NRO interest, Indian rent, mutual fund/equity capital gains, and Section 195 TDS refund claims.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#140F0B] border border-[#3D2B1F] space-y-1">
                <strong className="text-emerald-300 block">2. Overseas Founders with India Ops</strong>
                <p className="text-[#C5A880]">Monthly Zoho Books / Tally bookkeeping (from ₹1,499/mo), GST GSTR-1/3B/2B (from ₹799/mo) &amp; payroll/vendor TDS (₹999/qtr).</p>
              </div>
              <div className="p-4 rounded-xl bg-[#140F0B] border border-[#3D2B1F] space-y-1">
                <strong className="text-amber-300 block">3. Indian SaaS &amp; IT Exporters</strong>
                <p className="text-[#C5A880]">0% IGST export billing under Form GST RFD-11 LUT, FIRC tracking, and unutilized ITC refund preparation (RFD-01).</p>
              </div>
            </div>
          </section>

          {/* Service Matrix */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              Transparent Fixed-Fee Schedule for Remote &amp; Cross-Border Clients
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#3D2B1F]">
              <table className="w-full text-left text-xs sm:text-sm text-[#FAF4EF]">
                <thead className="bg-[#241912] text-amber-300 uppercase text-[11px] font-bold border-b border-[#3D2B1F]">
                  <tr>
                    <th className="p-3">Compliance Requirement</th>
                    <th className="p-3">Applicable Form / Rule</th>
                    <th className="p-3">Taxoras Fee (INR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E1F16] bg-[#18110C]">
                  <tr>
                    <td className="p-3 font-bold text-amber-200">Monthly Cloud Bookkeeping &amp; BRS</td>
                    <td className="p-3 text-[#C5A880]">Zoho Books / Tally Prime + Monthly P&amp;L</td>
                    <td className="p-3 text-emerald-400 font-bold">From ₹1,499 / month</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">India Entity GST Return + 2B Match</td>
                    <td className="p-3 text-[#C5A880]">GSTR-1 + GSTR-3B + Export Table 6A</td>
                    <td className="p-3 text-emerald-400 font-bold">From ₹799 / month</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">Quarterly India Payroll &amp; Vendor TDS</td>
                    <td className="p-3 text-[#C5A880]">Form 24Q / Form 26Q + Challan 281</td>
                    <td className="p-3 text-emerald-400 font-bold">From ₹999 / quarter</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">Individual / NRI Income Tax Return</td>
                    <td className="p-3 text-[#C5A880]">ITR-1 / ITR-2 / ITR-3 / ITR-4 + AIS Match</td>
                    <td className="p-3 text-emerald-400 font-bold">From ₹699 – ₹1,999</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-[#201610] via-[#2A1D15] to-[#201610] border border-amber-600/40 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              Connect Directly on WhatsApp From Any Time Zone
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% digital document sharing — zero physical visits</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Transparent INR pricing without overseas markup</span>
              </div>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg">
                <span>WhatsApp Desk (+91 88103 81949)</span>
              </a>
              <Link href="/services/bookkeeping-services" className="inline-flex items-center justify-center gap-2 bg-[#18110C] hover:bg-[#241912] text-amber-300 font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-[#3D2B1F]">
                <span>Cloud Bookkeeping</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/services/income-tax-return" className="inline-flex items-center justify-center gap-2 bg-[#18110C] hover:bg-[#241912] text-[#FAF4EF] font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-[#3D2B1F]">
                <Phone className="w-4 h-4 text-amber-400" />
                <span>ITR Filing Desk</span>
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
