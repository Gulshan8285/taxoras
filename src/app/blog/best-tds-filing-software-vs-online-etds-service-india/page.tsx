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
  Check,
  Phone,
  Sparkles,
  BookOpenCheck,
  AlertTriangle,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "TDS Software Price India 2027 vs ₹699/Qtr Managed e-TDS",
  description:
    "Honest 2027 comparison of TDS software prices in India (Protean RPU ₹0 vs Winman, Saral, CompuTax & ClearTDS ₹4,500–₹15,000/yr) vs Taxoras ₹699/qtr done-for-you Form 24Q/26Q e-TDS filing.",
  keywords: [
    "tds software",
    "tds software price",
    "tds software bangalore",
    "tds software in chennai",
    "tds software in delhi",
    "tds software in kolkata",
    "e tds filing in bangalore",
    "best tds filing software india",
    "24q tds return",
    "nsdl rpu alternative",
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/best-tds-filing-software-vs-online-etds-service-india",
  },
  openGraph: {
    title: "Best TDS Filing Software in India vs ₹699/Qtr Managed e-TDS (2027) | Taxoras",
    description:
      "Compare Protean/NSDL RPU, Winman, Saral, CompuTax, ClearTDS and Taxoras ₹699/quarter done-for-you Form 24Q/26Q e-TDS filing across Bengaluru, Chennai, Kolkata, Delhi & Mumbai.",
    url: "https://www.taxoras.online/blog/best-tds-filing-software-vs-online-etds-service-india",
    type: "article",
    publishedTime: "2026-12-10T09:00:00+05:30",
    modifiedTime: "2026-12-30T10:00:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "Best TDS Filing Software vs Managed e-TDS India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best TDS Software vs ₹699/qtr Managed e-TDS (2027)",
    description: "RPU vs Winman/Saral/ClearTDS vs ₹699/qtr done-for-you Form 24Q & 26Q filing.",
    images: ["https://www.taxoras.online/opengraph-image"],
  },
};

export default function TdsSoftwareVsManagedEtdsPage() {
  const articleUrl = "https://www.taxoras.online/blog/best-tds-filing-software-vs-online-etds-service-india";

  const FAQS = [
    {
      "@type": "Question",
      "name": "What are the best TDS filing software options in Bangalore, Chennai, Delhi, and Kolkata?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Widely used desktop and cloud e-TDS platforms across India include the free Protean/NSDL Return Preparation Utility (RPU + FVU), Saral TDS (Relyon), Winman TDS, CompuTax, TaxPro eTDS, and ClearTDS. Tax practices managing 20+ client TANs benefit from multi-TAN licenses, while single-TAN startups and SMEs generally save money with ₹699/quarter managed filing."
      }
    },
    {
      "@type": "Question",
      "name": "How much does commercial TDS filing software cost per year in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Entry-level single-TAN desktop TDS tools typically cost ₹3,500–₹6,000/year plus annual renewal/AMC charges, while cloud multi-user TDS suites range from ₹8,000 to ₹18,000+ per year. By comparison, outsourcing four quarterly Form 26Q returns to Taxoras at ₹699/quarter totals ₹2,796/year with zero software learning curve."
      }
    },
    {
      "@type": "Question",
      "name": "Why do so many DIY users get stuck using the free NSDL / Protean RPU Java utility?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The official Protean RPU requires an exact Java runtime version, manual download of the Challan Status Inquiry (.csi) file from incometax.gov.in, manual lookup of section codes and PAN formats, and zero built-in check for inoperative Aadhaar-unlinked PANs—often leading to frustrating FVU rejection codes right before the 31st deadline."
      }
    },
    {
      "@type": "Question",
      "name": "What are the quarterly due dates and Section 234E late fees for Form 24Q and Form 26Q?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Quarterly TDS return deadlines are 31 July (Q1), 31 October (Q2), 31 January (Q3), and 31 May (Q4). Late filing attracts a mandatory ₹200 per day fee under Section 234E (capped at the total TDS in that return) and can also trigger Section 271H penalties."
      }
    },
    {
      "@type": "Question",
      "name": "Does buying TDS software automatically generate digitally signed Form 16 and Form 16A?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Form 16 (Part A) and Form 16A can legally be downloaded only from the official TRACES portal (tdscpc.gov.in) after your quarterly return is processed with zero defaults. Software merely helps run the TRACES PDF converter utility after you manually download the zipped text files."
      }
    },
    {
      "@type": "Question",
      "name": "How does online e-TDS upload work on incometax.gov.in without visiting a TIN-FC counter?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Once your .fvu file is validated cleanly against the .csi challan file, zip the .fvu file, log in to your TAN account on incometax.gov.in, go to e-File > Income Tax Forms > File Income Tax Forms > Upload TDS Form, and verify using your DSC or Electronic Verification Code (EVC). No physical TIN-FC visit is needed."
      }
    },
    {
      "@type": "Question",
      "name": "Can Taxoras handle TRACES default notices and TDS correction statements (Conso files)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. If an earlier DIY filing created a Short Deduction, Late Payment Interest, or PAN mismatch default on TRACES, we download your Consolidated (.conso) file, fix the challan/PAN mapping, validate the correction FVU, and upload the revised statement to clear the demand."
      }
    },
    {
      "@type": "Question",
      "name": "What documents do I need to share to outsource Form 24Q or 26Q at ₹699/quarter?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Simply share your TAN, Challan 281 deposit receipts (BSR code, date, challan serial number, amount), and an Excel sheet listing deductee PANs, names, payment dates, section codes, and TDS deducted. We take care of PAN status verification, CSI download, FVU validation, upload, and Form 27A receipt delivery."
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
        "headline": "Best TDS Filing Software in India (2027) vs ₹699/Quarter Managed e-TDS Service",
        "description":
          "Compare Protean/NSDL RPU, Winman TDS, Saral TDS, CompuTax, ClearTDS, and Taxoras ₹699/quarter managed Form 24Q & 26Q e-TDS compliance.",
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
          { "@type": "ListItem", "position": 3, "name": "TDS Software vs Online e-TDS Service", "item": articleUrl }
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
    "Hello Taxoras, I need quarterly Form 24Q / 26Q e-TDS filing assistance (₹699/qtr). Please share the Excel template and onboarding steps."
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
              <span className="text-[#FAF4EF] font-medium">TDS Software vs Managed e-TDS</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-600/40 text-amber-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                2027 TDS Software &amp; e-TDS Cost Benchmark
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2A1E15] border border-[#3D2B1F] text-xs text-[#C5A880]">
                <Clock className="w-3 h-3" />
                9 min read • Updated Dec 2026
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              Best TDS Filing Software in India (2027) vs ₹699/Quarter Managed e-TDS Service
            </h1>
            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              Before paying ₹5,000–₹15,000/year for desktop or cloud TDS software in Bengaluru, Chennai, Kolkata, Delhi NCR, or Mumbai, compare what commercial e-TDS tools actually automate—and when outsourcing at ₹699/quarter is both cheaper and safer.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          {/* Quick Verdict */}
          <section className="bg-[#1C140E] border-2 border-amber-600/40 rounded-2xl p-6 sm:p-7 shadow-lg space-y-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <h2 className="text-base sm:text-lg font-bold text-amber-300">
                Quick Verdict: Buy TDS Software or Outsource at ₹699/Quarter?
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#FAF4EF]/90 leading-relaxed">
              <strong>Multi-client tax practices and 200+ employee corporates</strong> genuinely need dedicated multi-TAN suites like <strong>Saral TDS, Winman TDS, CompuTax, or ClearTDS</strong>. However, <strong>Startups, Agencies &amp; SMEs with a single TAN</strong> pay ₹4,500–₹15,000/year for software licenses <em>plus</em> staff hours fighting CSI/FVU errors—whereas outsourcing to <strong>Taxoras Managed e-TDS (₹699/quarter = ₹2,796/year per return type)</strong> eliminates both the license fee and TRACES short-deduction notices.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md"
              >
                <span>Outsource e-TDS @ ₹699/Qtr (WhatsApp)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#blog-enquiry"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs px-4 py-2.5 rounded-xl"
              >
                <span>Request Phone Callback</span>
              </a>
              <Link href="/tools#tds-calculator" className="inline-flex items-center gap-1.5 bg-[#2A1E15] hover:bg-[#38281C] text-amber-300 font-semibold text-xs px-3.5 py-2.5 rounded-xl border border-[#3D2B1F]">
                <span>Free TDS Calculator</span>
              </Link>
            </div>
          </section>

          <div id="blog-enquiry" className="scroll-mt-24">
            <EnquiryForm
              compact
              initialService="TDS Return Filing"
              sourceContext="blog_tds_software_vs_managed"
              title="Skip ₹8,000/yr TDS Software — File 24Q & 26Q @ ₹699/Quarter"
              subtitle="Share salary/vendor Excel + Challan 281. Our compliance desk validates PANs, CSI, generates FVU & readies Form 16/16A."
            />
          </div>

          {/* Software Comparison Table */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              1. 2027 Comparison: Top TDS Filing Software vs Managed e-TDS
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#3D2B1F]">
              <table className="w-full text-left text-xs sm:text-sm text-[#FAF4EF]">
                <thead className="bg-[#241912] text-amber-300 uppercase text-[11px] font-bold border-b border-[#3D2B1F]">
                  <tr>
                    <th className="p-3 sm:p-4">Platform / Option</th>
                    <th className="p-3 sm:p-4">Typical Annual Cost</th>
                    <th className="p-3 sm:p-4">Best Suited For</th>
                    <th className="p-3 sm:p-4">TRACES &amp; FVU Handling</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E1F16] bg-[#18110C]">
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Protean (NSDL) RPU + FVU</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">₹0 (Free Java utility)</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Tiny DIY filings (&lt;10 rows) with tax knowledge</td>
                    <td className="p-3 sm:p-4 text-rose-300">100% Manual CSI, Java &amp; .fvu debugging</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Saral TDS / Winman / CompuTax</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">₹4,500 – ₹12,000/yr + AMC</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Multi-client CA practices &amp; multi-TAN desks</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Automated FVU (requires Windows + operator)</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">ClearTDS / Cloud SaaS</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">₹7,500 – ₹18,000+/yr</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Mid-to-large enterprises &amp; remote finance teams</td>
                    <td className="p-3 sm:p-4 text-emerald-300">Browser cloud validation + bulk Excel import</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-emerald-300">Taxoras Managed e-TDS</td>
                    <td className="p-3 sm:p-4 text-emerald-400 font-bold">₹699/qtr (₹2,796/yr)</td>
                    <td className="p-3 sm:p-4 text-[#FAF4EF]">Startups, SMEs, IT agencies &amp; traders (1 TAN)</td>
                    <td className="p-3 sm:p-4 text-emerald-400 font-bold">100% Done-For-You (PAN + CSI + FVU + 16/16A)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 2: Worked Breakdown of the Real Filing Pipeline */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              2. What Actually Happens Behind a Clean e-TDS Return (Why Software Alone Isn&apos;t Enough)
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Many first-time founders buy a ₹6,000 software key thinking it files TDS automatically with one click. In practice, every quarterly return on <a href="https://www.incometax.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">incometax.gov.in</a> and <a href="https://www.tdscpc.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">tdscpc.gov.in</a> must pass five checkpoints:
            </p>
            <div className="bg-[#1C140E] border border-[#3D2B1F] rounded-2xl p-5 sm:p-6 space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-bold text-emerald-300">
                <FileText className="w-4 h-4" />
                <span>5 Mandatory Checkpoints Every Quarter (Q1–Q4)</span>
              </div>
              <ol className="list-decimal pl-5 space-y-2 text-[#FAF4EF]/90">
                <li><strong>PAN Operative Status Check:</strong> Confirm every employee and vendor PAN is active and Aadhaar-linked (else Section 206AA forces 20% TDS).</li>
                <li><strong>Challan 281 CSI Verification:</strong> Download the exact <code className="text-amber-300">.csi</code> file from the e-filing portal to confirm BSR Code, Tender Date, and Challan Serial Number match bank records.</li>
                <li><strong>Section &amp; Rate Audit:</strong> Catch common errors before upload—such as deducting 2% instead of 10% under Section 194J(b), or missing 1.5%/month late deposit interest under Section 201(1A).</li>
                <li><strong>FVU Generation &amp; Portal Upload:</strong> Run the latest Protean FVU version, zip the validated <code className="text-amber-300">.fvu</code> output, upload under TAN login on <code className="text-amber-300">incometax.gov.in</code>, and save the 15-digit Token / Form 27A receipt.</li>
                <li><strong>TRACES Certificate Extraction:</strong> Wait 3–5 days for CPC-TDS processing, verify zero defaults on the TRACES Justification Report, and issue signed Form 16A (quarterly) or Form 16 (annually by 15 June).</li>
              </ol>
            </div>
            <div className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-950/30 border border-amber-600/30 text-xs text-[#D4A373]">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p>
                <strong>Real Cost Example:</strong> A single missed deadline of 15 days on Form 26Q triggers ₹3,000 in Section 234E late fees—more than an entire year of Taxoras managed Form 26Q filing (4 × ₹699 = ₹2,796).
              </p>
            </div>
          </section>

          {/* Regional e-TDS Links */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              3. City-Specific Online e-TDS Desks (Form 24Q, 26Q &amp; TRACES Corrections)
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Skip software installations and annual AMC renewals. Explore our dedicated regional e-TDS compliance desks:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              {[
                { label: "e-TDS Filing Bengaluru", href: "/locations/bengaluru/tds-return-filing" },
                { label: "e-TDS Filing Chennai", href: "/locations/chennai/tds-return-filing" },
                { label: "e-TDS Filing Kolkata", href: "/locations/kolkata/tds-return-filing" },
                { label: "e-TDS Filing Delhi NCR", href: "/locations/delhi/tds-return-filing" },
                { label: "e-TDS Filing Mumbai", href: "/locations/mumbai/tds-return-filing" },
                { label: "Form 24Q Salary TDS", href: "/services/form-24q-filing" },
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
              File Form 24Q &amp; 26Q Without Buying Expensive Software — From ₹699/Quarter
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Bulk PAN check, Challan 281 CSI match &amp; FVU upload</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>TRACES Form 16 / 16A &amp; Conso correction support</span>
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

          {/* Editorial Verification Box */}
          <section className="bg-[#18110C] border border-[#3D2B1F] rounded-2xl p-5 text-xs text-[#C5A880]">
            <div className="flex items-start gap-3">
              <BookOpenCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-[#FAF4EF]">Reviewed by Taxoras Compliance Research Desk (New Delhi)</p>
                <p>
                  e-TDS utility steps and statutory provisions verified against{" "}
                  <a href="https://www.incometax.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">incometax.gov.in</a> and{" "}
                  <a href="https://www.tdscpc.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">tdscpc.gov.in</a>. Read our{" "}
                  <Link href="/editorial-policy" className="text-amber-300 underline">Editorial Policy</Link>.
                </p>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="space-y-4 pt-4 border-t border-[#3D2B1F]">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-400" />
              Frequently Asked Questions (TDS Software vs Managed e-TDS)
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
