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
  Sparkles
} from "lucide-react";

export const metadata: Metadata = {
  title: "File GSTR-9A Online: Discontinued Status & GSTR-4 Rule (2027)",
  description:
    "Trying to file GSTR-9A on gst.gov.in? GSTR-9A was discontinued from FY 2019-20 & replaced by Annual GSTR-4. Check your exact form in 10 seconds + legacy FY 17-19 steps.",
  keywords: [
    "what is gstr 9a",
    "file gstr 9a",
    "how to file gstr 9a",
    "about gstr 9a",
    "gstr 9a applicability",
    "gstr 9a filing",
    "gstr 9a vs gstr 4",
    "gstr 9a composition scheme annual return"
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/gstr-9a-filing-meaning-applicability-status",
  },
  openGraph: {
    title: "GSTR-9A Meaning, Applicability & How to File (2027 Status Update) | Taxoras",
    description:
      "Complete guide on Form GSTR-9A for Composition Scheme taxpayers: current applicability, GSTR-4 replacement, and step-by-step filing on gst.gov.in.",
    url: "https://www.taxoras.online/blog/gstr-9a-filing-meaning-applicability-status",
    type: "article",
    publishedTime: "2026-12-05T09:00:00+05:30",
    modifiedTime: "2026-12-29T11:30:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "GSTR-9A Meaning Applicability and Filing Guide" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GSTR-9A Meaning, Applicability & Filing Status (2027)",
    description: "Check whether you need to file GSTR-9A or annual GSTR-4 under the GST Composition Scheme.",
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
        "text": "Form GSTR-9A was the annual GST return prescribed for taxpayers registered under the Composition Scheme under Section 10 of the CGST Act. It consolidated all quarterly returns filed during a financial year."
      }
    },
    {
      "@type": "Question",
      "name": "Is GSTR-9A still applicable in 2027?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Form GSTR-9A has been discontinued from FY 2019-20 onwards. Composition taxpayers now file an annual Form GSTR-4 (along with quarterly tax payment via Form CMP-08) instead of GSTR-9A. GSTR-9A is only relevant for legacy periods FY 2017-18 and FY 2018-19."
      }
    },
    {
      "@type": "Question",
      "name": "How to file GSTR-9A online on gst.gov.in for legacy periods?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Log in to www.gst.gov.in, go to Services > Returns > Annual Return, select FY 2017-18 or 2018-19, click Prepare Online on the GSTR-9A tile, verify auto-populated Part II to Part V figures, compute any applicable late fees, and submit using DSC or EVC (Aadhaar OTP)."
      }
    },
    {
      "@type": "Question",
      "name": "What is the difference between GSTR-9, GSTR-9A, and GSTR-4?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "GSTR-9 is the annual return for regular GST taxpayers (optional up to ₹2 Crore turnover). GSTR-9A was the annual return for composition dealers (discontinued from FY 2019-20). Annual Form GSTR-4 replaced GSTR-9A for composition taxpayers from FY 2019-20 onwards."
      }
    },
    {
      "@type": "Question",
      "name": "Can Taxoras help with Composition Scheme (CMP-08, GSTR-4) and GSTR-9 filings?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Taxoras Advisory & Compliance assists both Composition Scheme dealers (quarterly CMP-08 & annual GSTR-4) and regular taxpayers (GSTR-1, GSTR-3B, and GSTR-9 annual returns) starting from ₹499/month with direct WhatsApp support at +91 88103 81949."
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
        "headline": "GSTR-9A Meaning, Applicability & How to File (2027 Status Update)",
        "description":
          "Complete guide to Form GSTR-9A for Composition Scheme taxpayers: discontinuation status from FY 2019-20, annual GSTR-4 replacement, and step-by-step portal filing for FY 2017-18 and FY 2018-19.",
        "image": "https://www.taxoras.online/opengraph-image",
        "datePublished": "2026-12-05T09:00:00+05:30",
        "dateModified": "2026-12-29T11:30:00+05:30",
        "mainEntityOfPage": articleUrl,
        "author": {
          "@type": "Organization",
          "name": "Taxoras Compliance Research Desk",
          "url": "https://www.taxoras.online"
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
        "@type": "AccountingService",
        "@id": `${articleUrl}#service`,
        "name": "Taxoras Advisory & Compliance - GST Annual Return Desk",
        "url": articleUrl,
        "telephone": siteConfig.contact.phone,
        "priceRange": "₹799 - ₹2499/month",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Suite 402, Barakhamba Road, Connaught Place",
          "addressLocality": "New Delhi",
          "addressRegion": "Delhi",
          "postalCode": "110001",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "FAQPage",
        "@id": `${articleUrl}#faq`,
        "mainEntity": FAQS
      }
    ]
  };

  const whatsappInquiryUrl = `https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
    "Hello Taxoras, I need help with GSTR-9 / GSTR-9A / GSTR-4 annual GST return filing for my business. Please share requirements and pricing."
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#140F0B] text-[#FAF4EF]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="flex-1 pb-16">
        <section className="bg-gradient-to-b from-[#1C140E] to-[#140F0B] border-b border-[#3D2B1F] py-8 sm:py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs text-[#C5A880] mb-4">
              <Link href="/" className="hover:text-amber-400">Home</Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-amber-400">Blog & Guides</Link>
              <span>/</span>
              <span className="text-[#FAF4EF] font-medium">GSTR-9A Filing & Status</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-600/40 text-amber-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                2026 Composition & Annual Return Update
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2A1E15] border border-[#3D2B1F] text-xs text-[#C5A880]">
                <Clock className="w-3 h-3" />
                7 min read
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              What is GSTR-9A? Applicability, Status Update & How to File Online (2027 Guide)
            </h1>

            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              Clear explanation of Form GSTR-9A for GST Composition Scheme taxpayers, why it was discontinued from FY 2019-20 in favor of annual GSTR-4, and how to handle legacy FY 2017-18 / 2018-19 filings on gst.gov.in.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          {/* AI Direct Answer & GEO Summary */}
          <section className="bg-[#1C140E] border-2 border-amber-600/40 rounded-2xl p-6 sm:p-7 shadow-lg">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-amber-600/20 flex items-center justify-center text-amber-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="text-base sm:text-lg font-bold text-amber-300">
                Quick Answer: Do You Need to File GSTR-9A? (2027 Status)
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-[#FAF4EF]/90 space-y-3 leading-relaxed">
              <p>
                <strong>What is GSTR-9A?</strong> Form GSTR-9A was the annual consolidated return for businesses registered under the <strong>GST Composition Scheme</strong> (Section 10).
              </p>
              <p>
                <strong>Current Status (Important):</strong> <strong>GSTR-9A is discontinued from FY 2019-20 onwards.</strong> Composition taxpayers now file quarterly <strong>CMP-08</strong> challans and one annual <strong>Form GSTR-4</strong> (due 30th June) instead of GSTR-9A. Form GSTR-9A only existed for <strong>FY 2017-18 and FY 2018-19</strong> (where it was also made optional via Notification 47/2019-CT).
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
              subtitle="From ₹799 for quarterly CMP-08 / monthly GST and ₹1,999 for 12-month GSTR-9 reconciliation. Start on WhatsApp or request a callback."
            />
          </div>

          {/* Comparison Table */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              1. GSTR-9 vs GSTR-9A vs Annual GSTR-4: Which One Applies to You?
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#3D2B1F]">
              <table className="w-full text-left text-xs sm:text-sm text-[#FAF4EF]">
                <thead className="bg-[#241912] text-amber-300 uppercase text-[11px] font-bold border-b border-[#3D2B1F]">
                  <tr>
                    <th className="p-3 sm:p-4">Return Form</th>
                    <th className="p-3 sm:p-4">Taxpayer Category</th>
                    <th className="p-3 sm:p-4">Current Status</th>
                    <th className="p-3 sm:p-4">Due Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E1F16] bg-[#18110C]">
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Form GSTR-9</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Regular GST Taxpayers (Mandatory above ₹2 Cr turnover)</td>
                    <td className="p-3 sm:p-4 text-emerald-400 font-semibold">Active</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">31st December</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Form GSTR-9A</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Composition Scheme Dealers (FY 2017-18 & 2018-19 only)</td>
                    <td className="p-3 sm:p-4 text-rose-300 font-semibold">Discontinued (from FY 2019-20)</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Legacy periods only</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Form GSTR-4 (Annual)</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Composition Scheme Dealers (Replaced GSTR-9A)</td>
                    <td className="p-3 sm:p-4 text-emerald-400 font-semibold">Active</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">30th April / 30th June (as notified)</td>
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

          {/* How to File GSTR-9A */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              2. How to File GSTR-9A Online on GST Portal (For FY 2017-18 / 2018-19)
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              If you opted into the Composition Scheme during FY 2017-18 or FY 2018-19 and are checking your annual return status or clearing old notices on <code className="text-amber-300">gst.gov.in</code>, follow these steps:
            </p>
            <div className="space-y-3">
              {[
                { step: "1", title: "Log in to www.gst.gov.in", desc: "Enter your GSTIN credentials and navigate to Services > Returns > Annual Return." },
                { step: "2", title: "Select Financial Year (2017-18 or 2018-19)", desc: "Choose the relevant legacy Financial Year and click Search. Locate the Annual Return (GSTR-9A) tile." },
                { step: "3", title: "Select Nil Return Option (If Applicable)", desc: "If you had zero outward supplies, zero inward supplies, and no tax liability/refunds, select Yes for Nil GSTR-9A." },
                { step: "4", title: "Review Auto-Populated Parts II to V", desc: "Verify outward/inward supply summaries (Part II), tax paid (Part III), prior year adjustments (Part IV), and ITC reversal/demand details (Part V)." },
                { step: "5", title: "Preview Draft & Compute Liabilities", desc: "Download the draft PDF summary, compute any pending tax or late fees, pay via electronic cash ledger, and file with DSC or EVC (Aadhaar OTP)." }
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
              <span>Regular vs Composition Switch Tip</span>
            </div>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              If you switched from Composition Scheme to Regular Scheme mid-year (or vice versa), you may have to file <strong>both</strong> annual GSTR-4 (for the composition period) and Form GSTR-9 (for the regular period, if turnover exceeds ₹2 Crore). Read our complete{" "}
              <Link href="/services/gst-annual-return-gstr-9" className="text-amber-300 underline hover:text-amber-200">
                GSTR-9 &amp; GSTR-9C Annual Return Service
              </Link>{" "}
              page for full compliance rules.
            </p>
          </section>

          {/* CTA Section */}
          <section className="bg-gradient-to-r from-[#201610] via-[#2A1D15] to-[#201610] border border-amber-600/40 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              Need Help with GSTR-9, GSTR-4, or Monthly GST Filing?
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Taxoras Advisory &amp; Compliance handles monthly GSTR-1/3B, GSTR-2B reconciliation, CMP-08, annual GSTR-4, and GSTR-9 filings across India with transparent retainers starting at ₹499/month.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#FAF4EF]">
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Full 12-month GSTR-1, 3B &amp; 2B reconciliation</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Direct WhatsApp compliance desk (+91 88103 81949)</span>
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

          {/* FAQs */}
          <section className="space-y-4 pt-4 border-t border-[#3D2B1F]">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-400" />
              Frequently Asked Questions on GSTR-9A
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
