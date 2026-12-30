import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { EnquiryForm } from "@/components/common/EnquiryForm";
import { siteConfig } from "@/config/siteConfig";
import {
  HelpCircle,
  Clock,
  ShieldCheck,
  ArrowRight,
  AlertTriangle,
  Check,
  Phone,
  Sparkles,
  BookOpenCheck,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "What Is GSTR-9A? Discontinued Status, GSTR-4 Replacement & Filing (2027)",
  description:
    "Trying to file GSTR-9A on gst.gov.in? GSTR-9A was discontinued from FY 2019-20 & replaced by Annual GSTR-4 (due 30 June). Check current Composition rules, worked late-fee math & legacy FY 17-19 steps.",
  keywords: [
    "what is gstr 9a",
    "file gstr 9a",
    "how to file gstr 9a",
    "about gstr 9a",
    "gstr 9a applicability",
    "gstr 9a filing",
    "gstr 9a vs gstr 4",
    "gstr 4 annual return due date 30 june",
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/gstr-9a-filing-meaning-applicability-status",
  },
  openGraph: {
    title: "GSTR-9A Meaning, Discontinued Status & Annual GSTR-4 Replacement (2027) | Taxoras",
    description:
      "Complete guide on Form GSTR-9A for Composition Scheme taxpayers: why it stopped from FY 2019-20, annual GSTR-4 30 June deadline, CMP-08 reconciliation & legacy FY 17-19 steps.",
    url: "https://www.taxoras.online/blog/gstr-9a-filing-meaning-applicability-status",
    type: "article",
    publishedTime: "2026-12-05T09:00:00+05:30",
    modifiedTime: "2026-12-30T10:00:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "GSTR-9A Meaning Applicability and Filing Guide" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GSTR-9A Meaning, Applicability & GSTR-4 Status (2027)",
    description: "Check whether you need legacy GSTR-9A or active annual GSTR-4 (due 30 June) under GST Composition Scheme.",
    images: ["https://www.taxoras.online/opengraph-image"],
  },
};

export default function Gstr9aGuidePage() {
  const articleUrl = "https://www.taxoras.online/blog/gstr-9a-filing-meaning-applicability-status";

  const FAQS = [
    {
      "@type": "Question",
      "name": "What is Form GSTR-9A under GST?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Form GSTR-9A was the annual consolidated GST return prescribed under Section 44 for small businesses registered under the Composition Scheme (Section 10 of the CGST Act). It summarized all quarterly supplies, reverse-charge purchases, and tax paid during FY 2017-18 and FY 2018-19."
      }
    },
    {
      "@type": "Question",
      "name": "Is GSTR-9A still applicable in 2026 or 2027?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. CBIC discontinued Form GSTR-9A from FY 2019-20 onwards via Notification 47/2019-CT and subsequent CGST rule amendments. Composition dealers now pay tax quarterly via Form CMP-08 and file one annual Form GSTR-4 instead of GSTR-9A."
      }
    },
    {
      "@type": "Question",
      "name": "What is the due date for Annual Form GSTR-4 (which replaced GSTR-9A)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Following CBIC Notification 12/2024-Central Tax (applicable from FY 2024-25 onwards), the statutory due date for filing Annual Form GSTR-4 was permanently extended from 30th April to 30th June following the end of the relevant financial year."
      }
    },
    {
      "@type": "Question",
      "name": "What is the late fee if a Composition dealer misses the Annual GSTR-4 deadline?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Under Section 47 read with CBIC late-fee rationalization notifications, late filing of Annual Form GSTR-4 attracts ₹50 per day (₹25 CGST + ₹25 SGST) capped at ₹2,000 for active returns, and ₹20 per day (₹10 CGST + ₹10 SGST) capped at ₹500 if total tax payable is Nil."
      }
    },
    {
      "@type": "Question",
      "name": "How do I file legacy GSTR-9A online on gst.gov.in if I have a notice for FY 2017-18 or 2018-19?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Log in to gst.gov.in, open Services > Returns > Annual Return, select FY 2017-18 or 2018-19, click Prepare Online on the GSTR-9A tile, reconcile Parts II to V against your old quarterly GSTR-4 filings, pay any short tax via DRC-03 or cash ledger, and submit using EVC (OTP) or DSC."
      }
    },
    {
      "@type": "Question",
      "name": "What is the exact difference between GSTR-9, GSTR-9A, GSTR-9C, and Annual GSTR-4?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "GSTR-9 is the annual return for Regular GST taxpayers (mandatory above ₹2 Crore turnover). GSTR-9C is the self-certified reconciliation statement for Regular taxpayers above ₹5 Crore. GSTR-9A was the old annual return for Composition dealers (stopped from FY 2019-20), and Annual Form GSTR-4 is the active annual return that replaced GSTR-9A."
      }
    },
    {
      "@type": "Question",
      "name": "What if I switched from Composition Scheme to Regular Scheme mid-year?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If you opted out of Composition on say 1 October, you must file Annual Form GSTR-4 covering April–September (your Composition period) AND file Form GSTR-9 covering October–March if your total aggregate PAN turnover for the financial year exceeds ₹2 Crore."
      }
    },
    {
      "@type": "Question",
      "name": "Can Taxoras handle Composition Scheme (CMP-08 + Annual GSTR-4) and Regular GSTR-9 filings?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Taxoras handles quarterly CMP-08, Annual Form GSTR-4 reconciliation (matching GSTR-4A purchase auto-drafts and RCM liability), monthly GSTR-1/3B (from ₹499/mo, Nil ₹299/mo), and Annual GSTR-9 (from ₹1,999) completely online across India."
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
        "headline": "What Is GSTR-9A? Discontinued Status, Annual GSTR-4 Replacement & Legacy Filing Steps (2027)",
        "description":
          "Complete guide to Form GSTR-9A for Composition Scheme taxpayers: discontinuation from FY 2019-20, annual GSTR-4 30 June deadline, late fee caps, and legacy FY 17-19 filing steps.",
        "image": "https://www.taxoras.online/opengraph-image",
        "datePublished": "2026-12-05T09:00:00+05:30",
        "dateModified": "2026-12-30T10:00:00+05:30",
        "mainEntityOfPage": articleUrl,
        "author": {
          "@type": "Organization",
          "name": "Taxoras Compliance Research Desk",
          "url": "https://www.taxoras.online/editorial-policy"
        },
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
          { "@type": "ListItem", "position": 3, "name": "GSTR-9A Meaning & Filing Guide", "item": articleUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${articleUrl}#faq`,
        "mainEntity": FAQS
      }
    ]
  };

  const whatsappInquiryUrl = `https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
    "Hello Taxoras, I need help with Composition GSTR-4 / CMP-08 or Annual GSTR-9 return filing for my business. Please share requirements and fee details."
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
              <span className="text-[#FAF4EF] font-medium">GSTR-9A Filing &amp; Status</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-600/40 text-amber-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                2027 Composition &amp; Annual Return Status
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2A1E15] border border-[#3D2B1F] text-xs text-[#C5A880]">
                <Clock className="w-3 h-3" />
                9 min read • Updated Dec 2026
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              What Is GSTR-9A? Discontinued Status, Annual GSTR-4 Replacement &amp; Filing Guide (2027)
            </h1>

            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              Every year, thousands of Composition Scheme shopkeepers search &quot;how to file GSTR-9A&quot; and panic when the tile doesn&apos;t appear on gst.gov.in. Here is the exact legal status, why Annual GSTR-4 replaced GSTR-9A, and what to check before the 30 June deadline.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          {/* Direct Answer */}
          <section className="bg-[#1C140E] border-2 border-amber-600/40 rounded-2xl p-6 sm:p-7 shadow-lg">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-amber-600/20 flex items-center justify-center text-amber-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="text-base sm:text-lg font-bold text-amber-300">
                Quick Answer: Do You Need to File GSTR-9A in 2027?
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-[#FAF4EF]/90 space-y-3 leading-relaxed">
              <p>
                <strong>No—Form GSTR-9A was permanently discontinued from FY 2019–20 onwards.</strong> Under GST Composition Scheme (Section 10), you now pay flat-rate tax quarterly via <strong>Form CMP-08</strong> (due 18th of month after each quarter) and file one annual <strong>Form GSTR-4</strong> (due <strong>30th June</strong> under Notification 12/2024-CT).
              </p>
              <p>
                Form GSTR-9A only appears on <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">gst.gov.in</a> if you select legacy years <strong>FY 2017–18 or FY 2018–19</strong>—and even for those two years, CBIC made GSTR-9A optional via Notification 47/2019-Central Tax.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors shadow-md"
                >
                  <span>File Composition GSTR-4 / CMP-08 / GSTR-9 (WhatsApp)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#blog-enquiry"
                  className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs px-4 py-2.5 rounded-xl transition-colors"
                >
                  <span>Request Phone Callback</span>
                </a>
                <Link
                  href="/tools#gstr9a-checker"
                  className="inline-flex items-center gap-1.5 bg-[#2A1E15] hover:bg-[#38281C] text-amber-300 font-semibold text-xs px-3.5 py-2.5 rounded-xl border border-[#3D2B1F]"
                >
                  <span>Free GSTR-9 / GSTR-4 Checker</span>
                </Link>
              </div>
            </div>
          </section>

          <div id="blog-enquiry" className="scroll-mt-24">
            <EnquiryForm
              compact
              initialService="GST Annual Return Filing (GSTR-9 & 9C)"
              sourceContext="blog_gstr_9a_status"
              title="Need Composition GSTR-4 / CMP-08 or Annual GSTR-9 Filing?"
              subtitle="Monthly/Quarterly GST from ₹499 (Nil ₹299) and 12-month Annual GSTR-9 / GSTR-4 reconciliation from ₹1,999."
            />
          </div>

          {/* Comparison Table */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              1. GSTR-9 vs GSTR-9A vs Annual GSTR-4: Which Form Applies to You?
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#3D2B1F]">
              <table className="w-full text-left text-xs sm:text-sm text-[#FAF4EF]">
                <thead className="bg-[#241912] text-amber-300 uppercase text-[11px] font-bold border-b border-[#3D2B1F]">
                  <tr>
                    <th className="p-3 sm:p-4">Return Form</th>
                    <th className="p-3 sm:p-4">Taxpayer Category</th>
                    <th className="p-3 sm:p-4">2027 Status</th>
                    <th className="p-3 sm:p-4">Statutory Due Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E1F16] bg-[#18110C]">
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Form GSTR-4 (Annual)</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Composition Scheme Dealers (Replaced GSTR-9A)</td>
                    <td className="p-3 sm:p-4 text-emerald-400 font-semibold">Active</td>
                    <td className="p-3 sm:p-4 text-[#FAF4EF] font-semibold">30th June</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Form GSTR-9A</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Composition Dealers (FY 2017–18 &amp; 2018–19 only)</td>
                    <td className="p-3 sm:p-4 text-rose-300 font-semibold">Discontinued (from FY 19–20)</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Legacy periods only</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Form GSTR-9</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Regular GST Taxpayers (Mandatory above ₹2 Cr)</td>
                    <td className="p-3 sm:p-4 text-emerald-400 font-semibold">Active</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">31st December</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Form GSTR-9C</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Regular Taxpayers with Turnover &gt; ₹5 Crore</td>
                    <td className="p-3 sm:p-4 text-emerald-400 font-semibold">Active</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">31st December</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 2: Worked Composition Annual GSTR-4 Example */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              2. Worked Example: Reconciling 4 Quarterly CMP-08s Into Annual Form GSTR-4
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              The biggest mistake Composition retailers and restaurants make on Annual GSTR-4 is forgetting that <strong>Table 6 (Tax Rate-Wise Outward Supplies)</strong> must tally with the total tax already paid across all four quarterly <strong>CMP-08</strong> filings—and that inward purchases attracting Reverse Charge (such as GTA freight or unregistered legal services) must be declared separately in Table 4B/4C.
            </p>
            <div className="bg-[#1C140E] border border-[#3D2B1F] rounded-2xl p-5 sm:p-6 space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-bold text-emerald-300">
                <FileText className="w-4 h-4" />
                <span>Sample Retail Trader Under Composition (1% Tax Rate: 0.5% CGST + 0.5% SGST)</span>
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-[#FAF4EF]/90">
                <li><strong>Total Annual Turnover Across Q1–Q4:</strong> ₹48,00,000 → Total 1% Composition Tax = <strong>₹48,000</strong>.</li>
                <li><strong>Tax Already Paid via 4 Quarterly CMP-08s:</strong> ₹45,000 (because ₹3,00,000 of March sales were accidentally missed in Q4 CMP-08).</li>
                <li><strong>Fix Inside Annual GSTR-4 (Before 30 June):</strong> Declare the true ₹48,00,000 turnover in Table 6, pay the short ₹3,000 tax difference via cash ledger (or Form DRC-03) plus 18% p.a. interest, and verify Table 4A against auto-populated <strong>GSTR-4A</strong> vendor invoices.</li>
              </ul>
            </div>
          </section>

          {/* How to File Legacy GSTR-9A */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              3. How to Check or File Legacy GSTR-9A on gst.gov.in (FY 2017–18 / 2018–19 Only)
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              If a state GST officer asks for old FY 2017–18 or FY 2018–19 Composition records during cancellation or audit verification on <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">gst.gov.in</a>, follow these five steps:
            </p>
            <div className="space-y-3">
              {[
                { step: "1", title: "Log in to www.gst.gov.in", desc: "Enter your GSTIN credentials and open Services > Returns > Annual Return." },
                { step: "2", title: "Select Financial Year 2017-18 or 2018-19", desc: "Only these two legacy years display the Annual Return (GSTR-9A) tile; later years route to Annual GSTR-4." },
                { step: "3", title: "Choose Nil Return Option (If Zero Transactions)", desc: "If there were zero outward supplies, zero inward RCM supplies, and zero demands/refunds, select Yes for Nil GSTR-9A." },
                { step: "4", title: "Verify Auto-Populated Parts II to V", desc: "Reconcile outward/inward totals (Part II), tax paid (Part III), prior-period edits (Part IV), and ITC reversals or demands (Part V)." },
                { step: "5", title: "Preview Draft PDF & Submit via EVC / DSC", desc: "Compute any pending liability, pay via Electronic Cash Ledger, and file using Aadhaar OTP (EVC) or DSC." }
              ].map((item) => (
                <div key={item.step} className="p-4 rounded-xl bg-[#1C140E] border border-[#3D2B1F] flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-amber-600/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#FAF4EF]">{item.title}</h3>
                    <p className="text-xs text-[#C5A880] mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Notice Callout */}
          <section className="bg-amber-950/20 border border-amber-500/30 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-amber-300 font-bold text-sm sm:text-base">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <span>Regular vs Composition Mid-Year Switch Warning</span>
            </div>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              If your business switched from Composition Scheme to Regular Scheme mid-year (or vice versa), you may have to file <strong>both</strong> Annual GSTR-4 (for the Composition months) and Form GSTR-9 (for the Regular months if PAN turnover exceeds ₹2 Crore). See our{" "}
              <Link href="/services/gst-annual-return-gstr-9" className="text-amber-300 underline hover:text-amber-200">
                GSTR-9 &amp; GSTR-9C Annual Return Service
              </Link>{" "}
              for full reconciliation details.
            </p>
          </section>

          {/* CTA Section */}
          <section className="bg-gradient-to-r from-[#201610] via-[#2A1D15] to-[#201610] border border-amber-600/40 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              Need Help with Composition GSTR-4, CMP-08, or Regular GSTR-9?
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Taxoras Advisory &amp; Compliance manages quarterly CMP-08, Annual GSTR-4, monthly GSTR-1/3B (from ₹499/mo, Nil ₹299/mo), and Annual GSTR-9 filings across India with transparent fixed pricing.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#FAF4EF]">
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Full 4-quarter CMP-08 &amp; GSTR-4A purchase reconciliation</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Direct specialist support (+91 88103 81949)</span>
              </div>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg"
              >
                <span>Chat on WhatsApp (+91 88103 81949)</span>
              </a>
              <a
                href={siteConfig.links.phoneUrl}
                className="inline-flex items-center justify-center gap-2 bg-[#18110C] hover:bg-[#241912] text-[#FAF4EF] font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-[#3D2B1F]"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call Helpline</span>
              </a>
              <Link
                href="/services/gst-annual-return-gstr-9"
                className="inline-flex items-center justify-center gap-2 bg-[#18110C] hover:bg-[#241912] text-amber-300 font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-[#3D2B1F]"
              >
                <span>GSTR-9 Filing Service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* Editorial Verification Box */}
          <section className="bg-[#18110C] border border-[#3D2B1F] rounded-2xl p-5 text-xs text-[#C5A880]">
            <div className="flex items-start gap-3">
              <BookOpenCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-[#FAF4EF]">Reviewed by Taxoras Compliance Research Desk (New Delhi)</p>
                <p>
                  Notification 47/2019-CT, Notification 12/2024-CT (30 June GSTR-4 due date), and late-fee caps verified against{" "}
                  <a href="https://www.cbic.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">cbic.gov.in</a> and{" "}
                  <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">gst.gov.in</a>. Read our{" "}
                  <Link href="/editorial-policy" className="text-amber-300 underline">Editorial Policy</Link>.
                </p>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="space-y-4 pt-4 border-t border-[#3D2B1F]">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-400" />
              Frequently Asked Questions on GSTR-9A &amp; Annual GSTR-4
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
