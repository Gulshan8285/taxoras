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
  AlertTriangle,
  Check,
  Phone,
  Sparkles
} from "lucide-react";

export const metadata: Metadata = {
  title: "GSTR-9 & 9C Turnover Limit, Format & RET00009 Fix (2027)",
  description:
    "2026 GSTR-9 & GSTR-9C applicability: ₹2 Cr & ₹5 Cr turnover limits, GSTR-9 table format, how to file GSTR-9C online, due date (31 Dec), and how to fix RET00009 error.",
  keywords: [
    "gstr 9 turnover limit",
    "gst annual return turnover limit",
    "gstr 9c applicability",
    "how to file gstr 9c",
    "what is gstr 9c",
    "gstr 9 format",
    "ret00009 error in gstr 9",
    "ret00009 error in cmp 08",
    "how to file gstr 9 return",
    "gstr 9 due date"
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/gstr-9c-applicability-turnover-limit-ret00009-error-fix",
  },
  openGraph: {
    title: "GSTR-9 & GSTR-9C Turnover Limit, Format & RET00009 Error Fix (2027) | Taxoras",
    description:
      "Check GSTR-9 (₹2 Cr) and GSTR-9C (₹5 Cr) turnover limits, Part-wise GSTR-9 format, self-certified GSTR-9C steps, and instant fix for GST portal error RET00009.",
    url: "https://www.taxoras.online/blog/gstr-9c-applicability-turnover-limit-ret00009-error-fix",
    type: "article",
    publishedTime: "2026-12-10T09:00:00+05:30",
    modifiedTime: "2026-12-29T11:30:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "GSTR-9 and GSTR-9C Turnover Limits and RET00009 Fix" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GSTR-9 & 9C Turnover Limit & RET00009 Fix (2027)",
    description: "₹2 Cr & ₹5 Cr turnover limits, GSTR-9C filing steps, and RET00009 portal error fix.",
    images: ["https://www.taxoras.online/opengraph-image"],
  },
};

export default function Gstr9cTurnoverRet00009GuidePage() {
  const articleUrl = "https://www.taxoras.online/blog/gstr-9c-applicability-turnover-limit-ret00009-error-fix";

  const FAQS = [
    {
      "@type": "Question",
      "name": "What is the turnover limit for GSTR-9 and GSTR-9C in 2027?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Aggregate PAN-India turnover up to ₹2 Crore is exempt from mandatory Form GSTR-9. Turnover above ₹2 Crore up to ₹5 Crore requires mandatory Form GSTR-9 (GSTR-9C is exempt). Turnover exceeding ₹5 Crore requires both Form GSTR-9 and self-certified reconciliation statement Form GSTR-9C by 31st December."
      }
    },
    {
      "@type": "Question",
      "name": "What is GSTR-9C and does it require mandatory CA certification?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Form GSTR-9C is an annual reconciliation statement comparing turnover, tax paid, and Input Tax Credit in audited financial statements with figures declared in Form GSTR-9. Under amended Section 44 of the CGST Act, taxpayers with turnover above ₹5 Crore can file a self-certified GSTR-9C signed via DSC/EVC, though specialist verification prevents Table 12/14 ITC demand notices."
      }
    },
    {
      "@type": "Question",
      "name": "How to fix RET00009 error in GSTR-9 on the GST portal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Error code RET00009 ('Return already under process') occurs when GSTN backend queues are still processing your Compute Liabilities or JSON upload request. Stop clicking submit repeatedly, wait 24 hours, check Services > Returns > Track Return Status in an incognito browser window, and if stuck beyond 48 hours raise a grievance ticket on selfservice.gstsystem.in with a screenshot and timestamp."
      }
    },
    {
      "@type": "Question",
      "name": "What are the 6 Parts of the GSTR-9 format?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Form GSTR-9 consists of 6 Parts (Tables 1 to 19): Part I (Basic GSTIN details, Tables 1–3), Part II (Outward & RCM supplies declared during FY, Tables 4–5), Part III (ITC availed, reversed & Table 8A vs 2B comparison, Tables 6–8), Part IV (Tax paid summary, Table 9), Part V (Previous FY transactions reported up to 30th Nov of next FY, Tables 10–14), and Part VI (Demands, refunds, HSN summary & late fees, Tables 15–19)."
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
        "headline": "GSTR-9 & GSTR-9C Turnover Limit, Applicability, Format & How to Fix RET00009 Error (2027)",
        "description":
          "Complete statutory guide to GSTR-9 (₹2 Cr limit) and GSTR-9C (₹5 Cr limit), 6-part GSTR-9 table format, step-by-step GSTR-9C online filing, and fixing RET00009 error.",
        "image": "https://www.taxoras.online/opengraph-image",
        "datePublished": "2026-12-10T09:00:00+05:30",
        "dateModified": "2026-12-29T11:30:00+05:30",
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
          { "@type": "ListItem", "position": 3, "name": "GSTR-9 & 9C Turnover Limit & RET00009 Fix", "item": articleUrl }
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
    "Hello Taxoras, I need help with GSTR-9 / GSTR-9C annual return reconciliation and filing before 31st December. Please share quote."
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
              <span className="text-[#FAF4EF] font-medium">GSTR-9 &amp; 9C Limits &amp; RET00009 Fix</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-600/40 text-amber-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                31st December Annual Return Guide
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2A1E15] border border-[#3D2B1F] text-xs text-[#C5A880]">
                <Clock className="w-3 h-3" />
                8 min read
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              GSTR-9 &amp; GSTR-9C Turnover Limit, Applicability, Format &amp; RET00009 Error Fix (2027)
            </h1>
            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              Exact ₹2 Crore and ₹5 Crore turnover thresholds under Section 44, complete 6-part GSTR-9 table structure, how to file self-certified GSTR-9C online, and resolving stuck GST portal error <code className="text-amber-300">RET00009</code>.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          {/* AI Direct Answer */}
          <section className="bg-[#1C140E] border-2 border-amber-600/40 rounded-2xl p-6 sm:p-7 shadow-lg space-y-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <h2 className="text-base sm:text-lg font-bold text-amber-300">
                Quick Answer: GSTR-9 &amp; GSTR-9C Turnover Slabs (2027)
              </h2>
            </div>
            <ul className="text-xs sm:text-sm text-[#FAF4EF]/90 space-y-1.5 leading-relaxed">
              <li>&bull; <strong>Turnover up to ₹2 Crore:</strong> GSTR-9 is <strong>Optional / Exempt</strong>; GSTR-9C Not Applicable.</li>
              <li>&bull; <strong>Turnover &gt; ₹2 Crore to ₹5 Crore:</strong> <strong>GSTR-9 is Mandatory</strong>; GSTR-9C Exempt.</li>
              <li>&bull; <strong>Turnover above ₹5 Crore:</strong> <strong>Both GSTR-9 &amp; Self-Certified GSTR-9C are Mandatory</strong> (Due Date: <strong>31st December</strong>).</li>
              <li>&bull; <strong>Composition Dealers:</strong> File Annual <strong>Form GSTR-4</strong> (GSTR-9A is discontinued from FY 2019-20).</li>
            </ul>
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md"
              >
                <span>File GSTR-9 / 9C Before 31st Dec (WhatsApp)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <Link href="/tools#gstr9a-checker" className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs px-4 py-2.5 rounded-xl">
                <span>Check Annual Return Form Free</span>
              </Link>
            </div>
          </section>

          {/* Format Table */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              1. GSTR-9 Format: All 6 Parts &amp; Critical Tables (Tables 1 to 19)
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#3D2B1F]">
              <table className="w-full text-left text-xs sm:text-sm text-[#FAF4EF]">
                <thead className="bg-[#241912] text-amber-300 uppercase text-[11px] font-bold border-b border-[#3D2B1F]">
                  <tr>
                    <th className="p-3 sm:p-4">Part</th>
                    <th className="p-3 sm:p-4">Tables</th>
                    <th className="p-3 sm:p-4">What Must Be Reconciled</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E1F16] bg-[#18110C]">
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Part I</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Tables 1–3B</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Basic GSTIN, Legal Name &amp; Financial Year details</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Part II</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Tables 4 &amp; 5</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Taxable outward supplies, exports, RCM &amp; exempt/nil turnover vs GSTR-1 &amp; books</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Part III</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Tables 6, 7 &amp; 8</td>
                    <td className="p-3 sm:p-4 text-[#FAF4EF]">ITC availed in 3B, Rule 37/42/43/17(5) reversals &amp; <strong>Table 8A vs GSTR-2B</strong> variance</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Part IV</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Table 9</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Tax payable vs actual cash + ITC paid across 12 monthly GSTR-3B returns</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Part V</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Tables 10–14</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Prior FY amendments/ITC reported in April–October returns up to 30th November</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Part VI</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Tables 15–19</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Refunds, demands, mandatory outward HSN summary (Table 17) &amp; late fee computation</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* How to File GSTR-9C */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              2. How to File GSTR-9C Online (For Turnover Above ₹5 Crore)
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-[#C5A880]">
              <div className="p-4 rounded-xl bg-[#1C140E] border border-[#3D2B1F]">
                <strong className="text-[#FAF4EF] block mb-1">Step 1: File Form GSTR-9 First</strong>
                GSTR-9C tile unlocks on <code className="text-amber-300">gst.gov.in</code> only after Form GSTR-9 for that Financial Year is successfully filed.
              </div>
              <div className="p-4 rounded-xl bg-[#1C140E] border border-[#3D2B1F]">
                <strong className="text-[#FAF4EF] block mb-1">Step 2: Prepare GSTR-9C Offline Utility JSON</strong>
                Download the latest GSTR-9C Offline Tool from gst.gov.in, reconcile audited Balance Sheet &amp; P&amp;L revenue (Part A Tables 5–11) and book ITC vs GSTR-9 ITC (Tables 12–16), and generate the JSON file.
              </div>
              <div className="p-4 rounded-xl bg-[#1C140E] border border-[#3D2B1F]">
                <strong className="text-[#FAF4EF] block mb-1">Step 3: Pay Any Unreconciled Shortfall via Form DRC-03</strong>
                If Table 11 or Table 16 shows unpaid tax or excess ITC, pay voluntarily via Form DRC-03 (&quot;Annual Return&quot; cause) before signing GSTR-9C with DSC/EVC, attaching your audited Balance Sheet and P&amp;L PDFs.
              </div>
            </div>
          </section>

          {/* RET00009 Error Fix */}
          <section className="bg-rose-950/25 border border-rose-500/40 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-rose-300 font-bold text-base sm:text-lg">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
              <span>3. How to Fix &quot;RET00009: Return Already Under Process&quot; Error in GSTR-9 &amp; CMP-08</span>
            </div>
            <p className="text-xs sm:text-sm text-[#FAF4EF]/90 leading-relaxed">
              During peak deadline days, clicking <em>Compute Liabilities</em>, <em>Set-Off Liability</em>, or <em>Proceed to File</em> on <strong>GSTR-9</strong> or quarterly Composition <strong>Form CMP-08</strong> can trigger error <strong>RET00009</strong>. Follow this exact 4-step recovery:
            </p>
            <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-[#D4A373]">
              <li><strong>Stop Clicking Immediately:</strong> Repeated submissions re-queue your GSTIN lock on both GSTR-9 and CMP-08 and extend the backend freeze.</li>
              <li><strong>Wait 24 Hours &amp; Check Track Return Status:</strong> Log in via an Incognito window and check <em>Services &rarr; Returns &rarr; Track Return Status</em> (and Electronic Cash Ledger for CMP-08 challan PMT-06 credit) to see if status moved to &quot;Ready to File&quot;.</li>
              <li><strong>Re-Download System Computed PDF:</strong> Once unlocked, verify Table 8A/9 (for GSTR-9) or Table 3 outward/RCM tax offset (for CMP-08) did not reset before clicking Proceed to File.</li>
              <li><strong>Raise Self-Service Grievance (If Stuck &gt; 48h):</strong> Submit a ticket on <code className="text-amber-300">selfservice.gstsystem.in</code> under category <em>Technical Error RET00009 (GSTR-9 / CMP-08)</em> with full-screen timestamp proof so your timely filing attempt is documented.</li>
            </ol>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-[#201610] via-[#2A1D15] to-[#201610] border border-amber-600/40 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              Get Your 12-Month GSTR-9 &amp; GSTR-9C Reconciled Error-Free (From ₹1,999)
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Remember: <strong>Form GSTR-9 cannot be revised once filed.</strong> Our specialists reconcile all 12 months of GSTR-1, GSTR-3B, GSTR-2B, and books before submission.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Table 8A vs 2B &amp; DRC-03 variance check</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Direct WhatsApp desk (+91 88103 81949)</span>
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
              <Link href="/services/gst-annual-return-gstr-9" className="inline-flex items-center justify-center gap-2 bg-[#18110C] hover:bg-[#241912] text-amber-300 font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-[#3D2B1F]">
                <span>GSTR-9 Service Details</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* FAQs */}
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
