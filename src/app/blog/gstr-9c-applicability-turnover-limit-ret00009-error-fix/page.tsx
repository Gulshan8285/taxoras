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
  Sparkles,
  BookOpenCheck,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "GSTR-9 & 9C Turnover Limit, Format, Late Fees & RET00009 Fix (2027)",
  description:
    "2027 GSTR-9 & GSTR-9C compliance guide: ₹2 Cr & ₹5 Cr turnover slabs, 6-part GSTR-9 table reconciliation (Table 8A vs 2B), late fee tiers, DRC-03 shortfall math & instant RET00009 portal fix.",
  keywords: [
    "gstr 9 turnover limit",
    "gst annual return turnover limit",
    "gstr 9c applicability",
    "how to file gstr 9c",
    "what is gstr 9c",
    "gstr 9 format",
    "ret00009 error in gstr 9",
    "ret00009 error in cmp 08",
    "gstr 9 table 8a vs 2b",
    "gstr 9 due date 31 december",
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/gstr-9c-applicability-turnover-limit-ret00009-error-fix",
  },
  openGraph: {
    title: "GSTR-9 & GSTR-9C Turnover Limit, Format, Late Fees & RET00009 Error Fix (2027) | Taxoras",
    description:
      "Check GSTR-9 (₹2 Cr) and GSTR-9C (₹5 Cr) turnover limits, Part-wise GSTR-9 format, Table 8A vs GSTR-2B reconciliation, DRC-03 shortfall payment & RET00009 fix.",
    url: "https://www.taxoras.online/blog/gstr-9c-applicability-turnover-limit-ret00009-error-fix",
    type: "article",
    publishedTime: "2026-12-10T09:00:00+05:30",
    modifiedTime: "2026-12-30T10:00:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "GSTR-9 and GSTR-9C Turnover Limits and RET00009 Fix" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GSTR-9 & 9C Turnover Limit, Format & RET00009 Fix (2027)",
    description: "₹2 Cr & ₹5 Cr turnover limits, Table 8A vs 2B math, GSTR-9C filing steps & RET00009 portal error fix.",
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
        "text": "Aggregate PAN-India turnover up to ₹2 Crore is exempt from mandatory Form GSTR-9. Turnover above ₹2 Crore up to ₹5 Crore requires mandatory Form GSTR-9 (while GSTR-9C remains exempt). Turnover exceeding ₹5 Crore requires both Form GSTR-9 and self-certified reconciliation statement Form GSTR-9C by 31st December."
      }
    },
    {
      "@type": "Question",
      "name": "Is turnover for GSTR-9 and GSTR-9C calculated GSTIN-wise or PAN-wise?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Strictly PAN-wise (All-India Aggregate Turnover across every state GSTIN registered under the same PAN, including taxable, exempt, and zero-rated export supplies). For example, if your Delhi GSTIN has ₹1.40 Cr turnover and your Maharashtra GSTIN has ₹0.90 Cr turnover, your aggregate turnover is ₹2.30 Cr—making GSTR-9 mandatory for BOTH GSTINs."
      }
    },
    {
      "@type": "Question",
      "name": "Does Form GSTR-9C still require mandatory Chartered Accountant (CA) certification?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Under amended Section 44 of the CGST Act, businesses crossing ₹5 Crore aggregate turnover file a self-certified Form GSTR-9C signed directly via DSC or EVC without a statutory CA signature. However, thorough specialist reconciliation before upload prevents Table 12/14 ITC mismatches and DRC-01 demand notices."
      }
    },
    {
      "@type": "Question",
      "name": "How do I fix the RET00009 error in GSTR-9 or CMP-08 on gst.gov.in?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Error code RET00009 ('Return already under process') appears when GSTN backend queues are still executing a prior Compute Liabilities or Save request. Stop clicking submit repeatedly, wait 24 hours, log in via an incognito window to check Services > Returns > Track Return Status, and if stuck past 48 hours raise a grievance ticket on selfservice.gstsystem.in with full-screen timestamp screenshots."
      }
    },
    {
      "@type": "Question",
      "name": "What are the tiered late fees for delayed Form GSTR-9 filing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Following CBIC late-fee rationalization (Notification 07/2023-CT): turnover up to ₹5 Cr attracts ₹50/day (capped at 0.04% of state turnover); turnover above ₹5 Cr up to ₹20 Cr attracts ₹100/day (capped at 0.04%); and turnover above ₹20 Cr attracts ₹200/day (capped at 0.50% of state turnover)."
      }
    },
    {
      "@type": "Question",
      "name": "Can Form GSTR-9 be revised if I spot a typo after clicking File?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Form GSTR-9 cannot be revised even once after filing on gst.gov.in. If you discover unpaid outward tax or excess ITC later, the only remedy is paying the shortfall voluntarily via Form DRC-03—which is why line-by-line pre-filing verification is critical."
      }
    },
    {
      "@type": "Question",
      "name": "Why does Table 8A in GSTR-9 now auto-populate from GSTR-2B instead of GSTR-2A?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "From FY 2023-24 annual returns onwards, GSTN switched Table 8A auto-population from GSTR-2A to GSTR-2B to align with Section 16(2)(aa). As a result, any invoice filed late by a vendor (which appears in next year's April–October GSTR-2B) must be carefully reconciled across Table 8C and Table 13 so genuine credit isn't flagged as excess ITC."
      }
    },
    {
      "@type": "Question",
      "name": "What are the 6 Parts of the GSTR-9 return format?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Form GSTR-9 spans 6 Parts (Tables 1 to 19): Part I (Basic GSTIN details, Tables 1–3), Part II (Outward & RCM supplies declared during the FY, Tables 4–5), Part III (ITC availed, reversed & Table 8A vs 2B comparison, Tables 6–8), Part IV (Tax paid summary, Table 9), Part V (Prior-FY adjustments reported up to 30 November of next FY, Tables 10–14), and Part VI (Demands, refunds, mandatory outward HSN summary in Table 17 & late fees, Tables 15–19)."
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
        "headline": "GSTR-9 & GSTR-9C Turnover Limit, Format, Late Fees & How to Fix RET00009 Error (2027)",
        "description":
          "Complete statutory guide to GSTR-9 (₹2 Cr) and GSTR-9C (₹5 Cr) PAN-wise turnover slabs, Table 8A vs GSTR-2B worked example, tiered late fees, and fixing RET00009 portal error.",
        "image": "https://www.taxoras.online/opengraph-image",
        "datePublished": "2026-12-10T09:00:00+05:30",
        "dateModified": "2026-12-30T10:00:00+05:30",
        "mainEntityOfPage": articleUrl,
        "author": { "@type": "Organization", "name": "Taxoras Compliance Research Desk", "url": "https://www.taxoras.online/editorial-policy" },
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
                31st December Annual Return &amp; Reconciliation Guide
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2A1E15] border border-[#3D2B1F] text-xs text-[#C5A880]">
                <Clock className="w-3 h-3" />
                10 min read • Updated Dec 2026
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              GSTR-9 &amp; GSTR-9C Turnover Limit, Format, Late Fees &amp; RET00009 Error Fix (2027)
            </h1>
            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              Unlike monthly returns, Form GSTR-9 gives you zero second chances—once filed, it cannot be revised. Here is how the ₹2 Crore and ₹5 Crore PAN-wise turnover slabs work, how to reconcile Table 8A against GSTR-2B, and how to recover safely if the portal freezes with error <code className="text-amber-300">RET00009</code>.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          {/* Direct Answer */}
          <section className="bg-[#1C140E] border-2 border-amber-600/40 rounded-2xl p-6 sm:p-7 shadow-lg space-y-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <h2 className="text-base sm:text-lg font-bold text-amber-300">
                Quick Answer: GSTR-9 &amp; GSTR-9C PAN-Wise Turnover Slabs (2027)
              </h2>
            </div>
            <ul className="text-xs sm:text-sm text-[#FAF4EF]/90 space-y-1.5 leading-relaxed">
              <li>&bull; <strong>Aggregate Turnover up to ₹2 Crore:</strong> GSTR-9 is <strong>Optional / Exempt</strong>; GSTR-9C Not Applicable.</li>
              <li>&bull; <strong>Turnover &gt; ₹2 Crore to ₹5 Crore:</strong> <strong>GSTR-9 is Mandatory</strong> (Late fee ₹50/day, max 0.04%); GSTR-9C Exempt.</li>
              <li>&bull; <strong>Turnover above ₹5 Crore:</strong> <strong>Both GSTR-9 &amp; Self-Certified GSTR-9C are Mandatory</strong> (Due Date: <strong>31st December</strong>).</li>
              <li>&bull; <strong>Composition Dealers:</strong> File Annual <strong>Form GSTR-4</strong> by 30th June (GSTR-9A is discontinued from FY 2019–20).</li>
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
              1. GSTR-9 Format: All 6 Parts &amp; Critical Reconciliation Tables (Tables 1 to 19)
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#3D2B1F]">
              <table className="w-full text-left text-xs sm:text-sm text-[#FAF4EF]">
                <thead className="bg-[#241912] text-amber-300 uppercase text-[11px] font-bold border-b border-[#3D2B1F]">
                  <tr>
                    <th className="p-3 sm:p-4">Part</th>
                    <th className="p-3 sm:p-4">Tables</th>
                    <th className="p-3 sm:p-4">What Must Be Reconciled Before Filing</th>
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
                    <td className="p-3 sm:p-4 text-[#C5A880]">Taxable outward supplies, exports, RCM &amp; exempt/nil turnover vs GSTR-1 &amp; audited P&amp;L</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Part III</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Tables 6, 7 &amp; 8</td>
                    <td className="p-3 sm:p-4 text-[#FAF4EF]">ITC availed in 3B (Inputs vs Capital Goods vs Input Services), Rule 37/42/17(5) reversals &amp; <strong>Table 8A vs GSTR-2B</strong> variance</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Part IV</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Table 9</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Tax payable vs actual cash + ITC discharged across all 12 GSTR-3B returns</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Part V</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Tables 10–14</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Prior-FY sales amendments or missed ITC claimed in April–October returns (up to 30 November cutoff)</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Part VI</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Tables 15–19</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Refunds, demands, mandatory outward HSN summary (Table 17 — 4/6 digits) &amp; late fee check</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Worked Table 8A vs 2B Reconciliation Example */}
          <section className="bg-[#1C140E] border border-[#3D2B1F] rounded-2xl p-5 sm:p-6 space-y-3 text-xs sm:text-sm">
            <h2 className="text-base sm:text-lg font-bold text-emerald-300 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              2. Worked Example: Avoiding a Table 8D Negative ITC Notice
            </h2>
            <p className="text-[#FAF4EF]/90 leading-relaxed">
              Suppose a Delhi trading firm with ₹3.40 Crore turnover has <strong>₹24,50,000</strong> auto-populated in <strong>Table 8A</strong> (from GSTR-2B), while total ITC claimed in its 12 GSTR-3B returns (Table 6B) was <strong>₹25,10,000</strong>. That leaves a negative Table 8D variance of <strong>-₹60,000</strong>—which GSTN&apos;s scrutiny algorithms immediately flag for an ASMT-10 notice unless explained properly:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#C5A880]">
              <li><strong>Check 1:</strong> Did ₹42,000 of that ITC belong to the <em>previous</em> financial year claimed during April–October? If yes, report it accurately in Table 6A/6M split so Table 8B doesn&apos;t double-count it.</li>
              <li><strong>Check 2:</strong> Was the remaining ₹18,000 claimed on a vendor bill where the vendor never filed GSTR-1? Reverse/pay that ₹18,000 via <strong>Form DRC-03</strong> (cause: <em>Annual Return</em>) before filing GSTR-9 so no Section 73/74 demand notice is raised later.</li>
            </ul>
          </section>

          {/* How to File GSTR-9C */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              3. How to File Self-Certified GSTR-9C Online (For Turnover Above ₹5 Crore)
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-[#C5A880]">
              <div className="p-4 rounded-xl bg-[#1C140E] border border-[#3D2B1F]">
                <strong className="text-[#FAF4EF] block mb-1">Step 1: File Form GSTR-9 First</strong>
                The GSTR-9C tile unlocks on <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">gst.gov.in</a> only after Form GSTR-9 for that financial year shows &quot;Filed&quot;.
              </div>
              <div className="p-4 rounded-xl bg-[#1C140E] border border-[#3D2B1F]">
                <strong className="text-[#FAF4EF] block mb-1">Step 2: Reconcile Audited Financials via GSTR-9C Offline Utility</strong>
                Download the official GSTR-9C Offline Tool from gst.gov.in, map audited Balance Sheet &amp; P&amp;L revenue (Part A Tables 5–11, including unbilled revenue, advances, and credit notes) plus book ITC vs GSTR-9 ITC (Tables 12–16), and generate the validated JSON.
              </div>
              <div className="p-4 rounded-xl bg-[#1C140E] border border-[#3D2B1F]">
                <strong className="text-[#FAF4EF] block mb-1">Step 3: Pay Any Shortfall via Form DRC-03 &amp; Attach Audited Financials</strong>
                If Table 11 or Table 16 reveals unpaid tax or ineligible ITC, pay voluntarily via Form DRC-03 (&quot;Annual Return&quot;) in cash/credit as permitted, upload your audited Balance Sheet and P&amp;L PDFs, and sign with DSC/EVC.
              </div>
            </div>
          </section>

          {/* RET00009 Error Fix */}
          <section className="bg-rose-950/25 border border-rose-500/40 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-rose-300 font-bold text-base sm:text-lg">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
              <span>4. How to Fix &quot;RET00009: Return Already Under Process&quot; Error in GSTR-9 &amp; CMP-08</span>
            </div>
            <p className="text-xs sm:text-sm text-[#FAF4EF]/90 leading-relaxed">
              During December deadline rush, clicking <em>Compute Liabilities</em>, <em>Set-Off Liability</em>, or <em>Proceed to File</em> on <strong>GSTR-9</strong> or quarterly Composition <strong>Form CMP-08</strong> often freezes with error <strong>RET00009</strong>. Follow this exact 4-step recovery:
            </p>
            <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-[#D4A373]">
              <li><strong>Stop Clicking Immediately:</strong> Repeatedly hitting Save/Proceed re-queues the backend lock on your GSTIN and extends the freeze.</li>
              <li><strong>Wait 24 Hours &amp; Check Track Return Status:</strong> Log in via an Incognito browser window and check <em>Services &rarr; Returns &rarr; Track Return Status</em> (plus Electronic Cash Ledger for CMP-08 PMT-06 challan credit) to see if status changed to &quot;Ready to File&quot;.</li>
              <li><strong>Re-Download System Computed PDF:</strong> Once unlocked, confirm Table 8A/9 (for GSTR-9) or Table 3 tax offset (for CMP-08) stayed intact before clicking Proceed to File.</li>
              <li><strong>Raise Self-Service Grievance (If Stuck &gt; 48h):</strong> File a ticket on <a href="https://selfservice.gstsystem.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">selfservice.gstsystem.in</a> under <em>Technical Error RET00009</em> with full-screen timestamp screenshots so your timely attempt is formally logged.</li>
            </ol>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-[#201610] via-[#2A1D15] to-[#201610] border border-amber-600/40 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              Get Your 12-Month GSTR-9 &amp; GSTR-9C Reconciled Error-Free (From ₹1,999)
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Remember: <strong>Form GSTR-9 cannot be revised once filed.</strong> Our specialists reconcile all 12 months of GSTR-1, GSTR-3B, GSTR-2B, Table 17 HSN summaries, and books before your final OTP/DSC confirmation.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Table 8A vs GSTR-2B &amp; DRC-03 variance check</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Direct specialist desk (+91 88103 81949)</span>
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

          {/* Editorial Verification Box */}
          <section className="bg-[#18110C] border border-[#3D2B1F] rounded-2xl p-5 text-xs text-[#C5A880]">
            <div className="flex items-start gap-3">
              <BookOpenCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-[#FAF4EF]">Reviewed by Taxoras Compliance Research Desk (New Delhi)</p>
                <p>
                  Section 44 turnover thresholds, Notification 07/2023-CT late fees, and Table 8A GSTR-2B updates verified against{" "}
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
              Frequently Asked Questions (GSTR-9, GSTR-9C &amp; RET00009)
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
