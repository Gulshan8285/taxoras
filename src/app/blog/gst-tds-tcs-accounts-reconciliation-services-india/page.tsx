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
  BookOpenCheck,
  AlertTriangle,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Online GST, TCS & Accounts Reconciliation Services India (₹499+ | 2027)",
  description:
    "Practical 2027 guide to 5-way accounts reconciliation in India: GSTR-2B ITC matching, Amazon/Flipkart Section 52 GST TCS & 194-O TDS recovery, Bank BRS, Section 43B(h) MSME checks & state E-Way Bill limits.",
  keywords: [
    "reconciliation services",
    "accounts reconciliation services",
    "online reconciliation system",
    "tcs reconciliation amazon flipkart",
    "bank reconciliation services",
    "eway bill limit in rajasthan",
    "gstr 2b purchase reconciliation",
    "section 194-o ecommerce tds",
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/gst-tds-tcs-accounts-reconciliation-services-india",
  },
  openGraph: {
    title: "Online Accounts, GSTR-2B, E-Commerce TCS & Bank Reconciliation Services India (2027) | Taxoras",
    description:
      "How Indian MSMEs and Amazon/Flipkart sellers recover stuck Section 52 GST TCS, reconcile GSTR-2B, clean up Tally/Zoho BRS, and match E-Way Bills with GSTR-1.",
    url: "https://www.taxoras.online/blog/gst-tds-tcs-accounts-reconciliation-services-india",
    type: "article",
    publishedTime: "2026-12-10T09:00:00+05:30",
    modifiedTime: "2026-12-30T10:00:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "Accounts GST TCS and Bank Reconciliation Services India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online GST, TCS & Accounts Reconciliation India (2027)",
    description: "Worked Amazon/Flipkart TCS credit recovery, GSTR-2B matching, Bank BRS & E-Way Bill reconciliation.",
    images: ["https://www.taxoras.online/opengraph-image"],
  },
};

export default function AccountsTcsReconciliationGuidePage() {
  const articleUrl = "https://www.taxoras.online/blog/gst-tds-tcs-accounts-reconciliation-services-india";

  const FAQS = [
    {
      "@type": "Question",
      "name": "What are the five monthly reconciliations every Indian business should perform?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A reliable monthly close covers five checks: (1) Bank Reconciliation Statement (BRS) matching current account and Razorpay/UPI gateway settlements against Tally/Zoho, (2) GSTR-2B vs Purchase Register matching for Section 16(2)(aa) ITC, (3) E-Commerce Section 52 GST TCS (0.5%) & Section 194-O Income Tax TDS (0.1%) matching, (4) Form 26AS/AIS vs revenue books, and (5) Debtors/Creditors aging including Section 43B(h) 45-day MSME payment tracking."
      }
    },
    {
      "@type": "Question",
      "name": "How does GST TCS reconciliation work for Amazon, Flipkart, and Meesho sellers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "E-commerce operators collect 0.5% GST TCS (0.25% CGST + 0.25% SGST for intra-state, or 0.5% IGST for inter-state) on net taxable supplies under Section 52 and report it in GSTR-8 by the 10th of the next month. Sellers must log in to gst.gov.in > Returns > TDS and TCS Credit Received, verify against marketplace MTR reports, accept matching rows, and file—which instantly credits cash into your GST Electronic Cash Ledger."
      }
    },
    {
      "@type": "Question",
      "name": "What is the difference between Section 52 GST TCS (0.5%) and Section 194-O TDS (0.1%) for online sellers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Section 52 GST TCS (reduced from 1% to 0.5% via Notification 15/2024-CT) is collected under GST law and credited to your GST Cash Ledger on gst.gov.in to offset monthly GSTR-3B tax. Section 194-O TDS (reduced from 1% to 0.1% effective October 2024) is deducted under the Income Tax Act on gross sales and appears in your Form 26AS / AIS on incometax.gov.in to offset annual ITR tax."
      }
    },
    {
      "@type": "Question",
      "name": "What happens if a seller forgets to claim GST TCS Credit Received on gst.gov.in?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Unlike GSTR-2B ITC, GST TCS does not automatically enter your Electronic Cash Ledger until you explicitly open the 'TDS and TCS Credit Received' return on gst.gov.in, accept the rows, and submit with OTP/EVC. Leaving it unclaimed means paying extra cash out of pocket every month in GSTR-3B while thousands of rupees sit idle on the portal."
      }
    },
    {
      "@type": "Question",
      "name": "What is the E-Way Bill limit in Rajasthan compared to other major states?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For inter-state movement anywhere in India, an E-Way Bill is mandatory above ₹50,000 consignment value under Rule 138. Within Rajasthan (intra-state), the threshold is ₹1,00,000 for movement between different cities/districts and ₹2,00,000 for intra-city movement within the same municipal limit (except specified items like tobacco, pan masala, wood, and iron/steel)."
      }
    },
    {
      "@type": "Question",
      "name": "Why should E-Way Bill dispatches be reconciled with GSTR-1 every month?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "GSTN's automated analytics compare outward E-Way Bills generated on ewaybillgst.gov.in with sales declared in GSTR-1. Uncancelled duplicate E-Way Bills, rejected shipments, or missed delivery-challan tagging frequently trigger automated DRC-01B or ASMT-10 scrutiny notices if left unreconciled."
      }
    },
    {
      "@type": "Question",
      "name": "How does Section 43B(h) impact creditors reconciliation at year-end?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Under Section 43B(h) of the Income Tax Act, payments due to registered Micro and Small enterprises (holding a valid Udyam certificate) that remain unpaid beyond 45 days (or 15 days without a written agreement) as of 31 March are disallowed as a business expense in that year—directly increasing your taxable profit."
      }
    },
    {
      "@type": "Question",
      "name": "How much does Taxoras charge for monthly GST, Bank BRS & E-Commerce TCS reconciliation?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "100% GSTR-2B purchase reconciliation is built into our ₹499/month active GST filing plan. Dedicated Bank Reconciliation (BRS), Tally/Zoho bookkeeping, Debtors/Creditors 43B(h) tracking, and Amazon/Flipkart TCS + 194-O reconciliation start at ₹999/month."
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
        "headline": "Online Accounts, GSTR-2B, E-Commerce TCS & Bank Reconciliation Services in India (2027)",
        "description":
          "Practical 5-way reconciliation guide for Indian MSMEs and e-commerce sellers: GSTR-2B ITC, Amazon/Flipkart Section 52 TCS & 194-O TDS, Bank BRS, Section 43B(h) & E-Way Bill limits.",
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
                10 min read • Updated Dec 2026
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              Online Accounts, GSTR-2B, E-Commerce TCS &amp; Bank Reconciliation Services in India (2027)
            </h1>
            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              Most cash leaks in Indian SMEs and Amazon/Flipkart stores don&apos;t come from low sales—they come from unreconciled books: unclaimed GST TCS sitting on gst.gov.in, suppliers who didn&apos;t file GSTR-1, payment gateway settlements stuck in suspense accounts, and E-Way Bills that don&apos;t match GSTR-1.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          {/* 5-Way Table */}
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
                    <th className="p-3">Exact Datasets Matched</th>
                    <th className="p-3">Taxoras 2027 Starting Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E1F16] bg-[#18110C]">
                  <tr>
                    <td className="p-3 font-bold text-amber-200">1. GSTR-2B vs Purchase Books</td>
                    <td className="p-3 text-[#C5A880]">Supplier GSTIN, invoice value &amp; Section 16(2)(aa) ITC</td>
                    <td className="p-3 text-emerald-400 font-bold">Included in ₹499/mo GST Plan</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">2. E-Commerce TCS &amp; 194-O</td>
                    <td className="p-3 text-[#C5A880]">Amazon/Flipkart MTR vs GSTR-8 TCS (0.5%) &amp; 26AS 194-O (0.1%)</td>
                    <td className="p-3 text-emerald-400 font-bold">From ₹999/mo</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">3. Bank Reconciliation (BRS)</td>
                    <td className="p-3 text-[#C5A880]">Bank statements, Razorpay/Cashfree/UPI payouts vs Tally/Zoho</td>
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
                    <td className="p-3 text-emerald-400 font-bold">Included in Monthly Accounting</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 1: Worked E-Commerce TCS & 194-O Example */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              1. Worked Example: Recovering Stuck Money for an Amazon / Flipkart Seller
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Consider a D2C apparel or home-decor seller doing <strong>₹10,00,000/month</strong> in net taxable sales (excluding returns and GST) across Amazon and Flipkart. Every single month, marketplaces withhold two separate taxes before transferring payouts to your bank:
            </p>
            <div className="bg-[#1C140E] border border-[#3D2B1F] rounded-2xl p-5 sm:p-6 space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-bold text-emerald-300">
                <FileText className="w-4 h-4" />
                <span>Monthly Marketplace Tax Credits on ₹10,00,000 Net Taxable Sales</span>
              </div>
              <ul className="list-disc pl-5 space-y-2 text-[#FAF4EF]/90">
                <li><strong>Section 52 GST TCS (0.5%):</strong> ₹5,000/month = <strong>₹60,000/year</strong> deposited by Amazon/Flipkart under GSTR-8. You must open <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">gst.gov.in</a> → Returns → <em>TDS and TCS Credit Received</em> → Accept &amp; File with OTP so the ₹5,000 drops straight into your GST Cash Ledger to pay GSTR-3B.</li>
                <li><strong>Section 194-O Income Tax TDS (0.1%):</strong> ~₹1,000/month = <strong>₹12,000/year</strong> on gross sales, visible inside Form 26AS / AIS on <a href="https://www.incometax.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">incometax.gov.in</a>. Claim it in ITR-3/ITR-4 to cut income tax or take a refund.</li>
                <li><strong>Marketplace Commission &amp; Shipping GST Invoices:</strong> Marketplaces charge 18% GST on referral, closing, and Easy Ship/FBA fees. Matching those monthly tax invoices against GSTR-2B routinely saves another ₹18,000–₹35,000/month in Input Tax Credit.</li>
              </ul>
            </div>
          </section>

          {/* Section 2: Bank BRS & Section 43B(h) */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              2. Why Monthly Bank Reconciliation (BRS) &amp; Section 43B(h) Tracking Protect Your Profit
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Leaving bank reconciliation until March creates two painful problems. First, payment gateways (Razorpay, Cashfree, Paytm, Stripe) settle net payouts after deducting 2% MDR + 18% GST—if you record only the net bank credit as &quot;sales&quot;, your books understate both turnover and deductible gateway fee GST. Second, under <strong>Section 43B(h)</strong> of the Income Tax Act, any unpaid invoice owed to a Micro or Small supplier (with a valid Udyam registration) aged past <strong>45 days</strong> (or 15 days without a written contract) on 31 March is disallowed as a tax expense for that year. Monthly BRS + Creditors aging catches overdue MSME bills in February while you still have time to clear them.
            </p>
          </section>

          {/* Section 3: E-Way Bill State Limits Table */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              3. E-Way Bill Threshold Limits (Rajasthan ₹1L / ₹2L Rule vs Major Indian States)
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Before closing monthly sales reconciliation, always match <a href="https://ewaybillgst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">ewaybillgst.gov.in</a> dispatches against GSTR-1. Intra-state thresholds differ significantly by state:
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
                    <td className="p-3 font-bold text-amber-200">Delhi, Maharashtra &amp; Tamil Nadu (Intra-State)</td>
                    <td className="p-3 text-emerald-300 font-bold">₹1,00,000 (₹1 Lakh)</td>
                    <td className="p-3 text-[#C5A880]">Movement strictly within the same state/UT boundary</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">UP, Karnataka, Haryana, Telangana</td>
                    <td className="p-3 text-emerald-300 font-bold">₹50,000</td>
                    <td className="p-3 text-[#C5A880]">Follows standard ₹50,000 intra-state threshold</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-950/30 border border-amber-600/30 text-xs text-[#D4A373]">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p>
                Need full SKD/CKD split-shipment rules and state-wise thresholds? Read our dedicated <Link href="/blog/state-wise-eway-bill-limit-india-rajasthan-maharashtra-skd-ckd-rules" className="text-amber-300 underline">State-Wise E-Way Bill Limit &amp; SKD/CKD Guide</Link>.
              </p>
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
                <span>Claim 100% stuck Amazon/Flipkart Section 52 GST TCS credits</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Clean Tally / Zoho Books BRS + Section 43B(h) aging monthly</span>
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

          {/* Editorial Verification Box */}
          <section className="bg-[#18110C] border border-[#3D2B1F] rounded-2xl p-5 text-xs text-[#C5A880]">
            <div className="flex items-start gap-3">
              <BookOpenCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-[#FAF4EF]">Reviewed by Taxoras Compliance Research Desk (New Delhi)</p>
                <p>
                  TCS, Section 194-O, and E-Way Bill rules verified against{" "}
                  <a href="https://www.cbic.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">cbic.gov.in</a>,{" "}
                  <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">gst.gov.in</a>, and{" "}
                  <a href="https://ewaybillgst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">ewaybillgst.gov.in</a>. Read our{" "}
                  <Link href="/editorial-policy" className="text-amber-300 underline">Editorial Policy</Link>.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4 pt-4 border-t border-[#3D2B1F]">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-400" />
              Frequently Asked Questions (GST, TCS &amp; Accounts Reconciliation)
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
