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
  title: "Form 24Q vs Form 26Q Difference: Sections, Due Dates & Filing (2027)",
  description:
    "Clear 2027 guide to Form 24Q vs Form 26Q TDS returns: salary vs vendor/rent sections (192 vs 194C/194I/194J), Q4 Annexure II rules, Form 16 vs 16A, Section 234E late fees & ₹699/qtr assisted e-TDS.",
  keywords: [
    "24q and 26q difference",
    "tds 24q means",
    "form 24q",
    "24q tds",
    "24q tds return",
    "form 26q tds",
    "annexure 2 in 24q",
    "form 16 vs form 16a",
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/form-24q-vs-26q-difference-due-dates-tds-filing-guide",
  },
  openGraph: {
    title: "Form 24Q vs Form 26Q Difference: Meaning, Sections, Due Dates & Online Filing (2027) | Taxoras",
    description:
      "Side-by-side comparison of Form 24Q (Employee Salary TDS) and Form 26Q (Contractor, Professional & Rent TDS), Q4 Annexure II rules, Challan 281 CSI checks & ₹699/qtr filing.",
    url: "https://www.taxoras.online/blog/form-24q-vs-26q-difference-due-dates-tds-filing-guide",
    type: "article",
    publishedTime: "2026-12-19T09:00:00+05:30",
    modifiedTime: "2026-12-30T10:00:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "Form 24Q vs Form 26Q Difference Guide" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Form 24Q vs Form 26Q Difference & Due Dates (2027)",
    description: "Salary Form 24Q vs Non-Salary Form 26Q explained with worked examples & ₹699/qtr online filing.",
    images: ["https://www.taxoras.online/opengraph-image"],
  },
};

export default function Form24qVs26qDifferencePage() {
  const articleUrl = "https://www.taxoras.online/blog/form-24q-vs-26q-difference-due-dates-tds-filing-guide";

  const FAQS = [
    {
      "@type": "Question",
      "name": "What is the main difference between Form 24Q and Form 26Q?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Form 24Q is the quarterly TDS return filed exclusively for tax deducted on employee salary payments under Section 192 (which generates annual Form 16 on TRACES). Form 26Q covers all domestic non-salary payments to Indian residents—such as contractors (194C), professionals (194J), office rent (194I), commission (194H), interest (194A), and purchase of goods (194Q)—generating quarterly Form 16A certificates."
      }
    },
    {
      "@type": "Question",
      "name": "What does TDS 24Q mean and how do Annexure I and Annexure II work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Form 24Q reports employee salary TDS every quarter. Annexure I is submitted in all four quarters (Q1 to Q4) and lists each Challan 281 deposit mapped to employee PANs. Annexure II is filed only in Q4 (Jan–Mar, due 31st May) and breaks down each employee's full-year gross salary, exemptions (HRA/LTA), tax regime choice (New vs Old), Chapter VI-A deductions, and net tax payable so TRACES can build Form 16 Part B."
      }
    },
    {
      "@type": "Question",
      "name": "Can an employer combine Form 24Q and Form 26Q into a single quarterly return?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Even when a business has one TAN and pays both staff salaries and vendor bills in the same quarter, you must deposit separate Section 192 and 194-series Challan 281 payments and upload two distinct quarterly FVU files—one Form 24Q and one Form 26Q."
      }
    },
    {
      "@type": "Question",
      "name": "What are the quarterly due dates and Section 234E late fees for Form 24Q and Form 26Q?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Both returns follow the same quarterly calendar: Q1 (Apr–Jun) by 31 July, Q2 (Jul–Sep) by 31 October, Q3 (Oct–Dec) by 31 January, and Q4 (Jan–Mar) by 31 May. Filing late triggers a mandatory ₹200 per day fee under Section 234E (capped at the total TDS amount of that return) plus potential penalty under Section 271H if delayed beyond one year."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need to file a Nil Form 24Q or 26Q if no TDS was deducted during a quarter?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "There is no statutory requirement to upload a Nil FVU return when zero TDS was deducted or deposited in a quarter. However, to prevent automated TRACES non-filing warning emails, deductors should log in to tdscpc.gov.in and submit a 'Declaration for Non-Filing of Statement' for that specific quarter and form type."
      }
    },
    {
      "@type": "Question",
      "name": "What happens if a vendor or employee PAN is inoperative (not linked to Aadhaar) during 24Q/26Q filing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Under Section 206AA read with Rule 114AAA, if a resident deductee's PAN is inoperative on the date of deduction, TDS must be deducted at a flat 20% instead of the regular 1%, 2%, or 10% rate. If you deduct at the lower rate, TRACES automatically raises a Short Deduction demand notice against your TAN after processing the return."
      }
    },
    {
      "@type": "Question",
      "name": "Should director remuneration or freelance retainers go into Form 24Q or Form 26Q?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If an executive director draws a regular monthly salary under an employer-employee contract, TDS is deducted under Section 192 and reported in Form 24Q. Non-executive director sitting fees (Section 194J(1)(ba) at 10% with no threshold) and independent freelance consultants (Section 194J) must always be reported in Form 26Q."
      }
    },
    {
      "@type": "Question",
      "name": "How do I fix a wrong PAN or challan mismatch after filing Form 24Q or 26Q?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Download the Consolidated (.conso) file from TRACES (tdscpc.gov.in), load it into the Return Preparation Utility (RPU) or TDS software, correct the deductee PAN (C3 correction) or challan mapping (C2 correction), validate with the latest FVU, and upload the correction statement on incometax.gov.in."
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
        "headline": "Form 24Q vs Form 26Q Difference: Meaning, Sections, Q4 Annexure II, Due Dates & Online Filing (2027)",
        "description":
          "Practical comparison of TDS Form 24Q (Salary) vs Form 26Q (Vendor/Rent/Professional), worked monthly compliance example, Challan 281 rules, and ₹699/qtr assisted e-TDS filing.",
        "image": "https://www.taxoras.online/opengraph-image",
        "datePublished": "2026-12-19T09:00:00+05:30",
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
          { "@type": "ListItem", "position": 3, "name": "Form 24Q vs Form 26Q Difference", "item": articleUrl }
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
    "Hello Taxoras, I need quarterly Form 24Q / Form 26Q TDS return filing assistance (From ₹699/qtr). Please share the Excel template and process."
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
              <span className="text-[#FAF4EF] font-medium">Form 24Q vs Form 26Q Difference</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-600/40 text-amber-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                Quarterly Employer &amp; Business TDS Guide
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2A1E15] border border-[#3D2B1F] text-xs text-[#C5A880]">
                <Clock className="w-3 h-3" />
                9 min read • Updated Dec 2026
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              Form 24Q vs Form 26Q Difference: Meaning, Sections, Q4 Annexure II &amp; Due Dates (2027)
            </h1>
            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              Almost every newly incorporated private limited company or growing SME gets tripped up during its first quarter of TDS compliance: mixing employee salaries with freelance retainers, paying the wrong Challan 281 section code, or forgetting Q4 Annexure II. Here is the clean, practical distinction between Form 24Q and Form 26Q.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          {/* Quick Rule */}
          <section className="bg-[#1C140E] border-2 border-amber-600/40 rounded-2xl p-6 sm:p-7 shadow-lg space-y-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <h2 className="text-base sm:text-lg font-bold text-amber-300">
                10-Second Rule: Form 24Q = Employees | Form 26Q = Vendors &amp; Rent
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#FAF4EF]/90 leading-relaxed">
              <strong>Form 24Q</strong> is filed strictly for <strong>employee salaries (Section 192)</strong> and powers annual <strong>Form 16</strong>. <strong>Form 26Q</strong> covers all <strong>resident non-salary payments</strong>—contractors (194C), freelancers/consultants (194J), office rent (194I), commission (194H), and high-value goods purchases (194Q)—and powers quarterly <strong>Form 16A</strong>. Whenever you pay a non-resident or foreign vendor under Section 195, neither applies: you file <strong>Form 27Q</strong>.
            </p>
            <div className="pt-1">
              <Link href="/tools#tds-calculator" className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs px-4 py-2.5 rounded-xl">
                <span>Open Free TDS Rate &amp; Section 234E Late Fee Calculator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>

          {/* Side-by-Side Comparison Table */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              1. Side-by-Side Comparison: Form 24Q vs Form 26Q
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#3D2B1F]">
              <table className="w-full text-left text-xs sm:text-sm text-[#FAF4EF]">
                <thead className="bg-[#241912] text-amber-300 uppercase text-[11px] font-bold border-b border-[#3D2B1F]">
                  <tr>
                    <th className="p-3 sm:p-4">Parameter</th>
                    <th className="p-3 sm:p-4">Form 24Q (Salary TDS)</th>
                    <th className="p-3 sm:p-4">Form 26Q (Non-Salary TDS)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E1F16] bg-[#18110C]">
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Nature of Payment</td>
                    <td className="p-3 sm:p-4 text-[#FAF4EF]">Employee salaries, bonuses, incentives, perquisites</td>
                    <td className="p-3 sm:p-4 text-[#FAF4EF]">Contractors, agencies, CA/lawyers, office rent, brokerage, goods</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Income Tax Sections</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Section 192 only</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Sections 194A, 194C, 194H, 194I, 194J, 194Q, 194-O</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Challan 281 Tax Code</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">92B (Non-Govt Employees) / 92A (Govt)</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">94C, 94J, 94I, 94H, 94A, 94Q (separate challan per section)</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Annexures Required</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Annexure I (Q1–Q4) + Annexure II (Mandatory in Q4)</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Single Deductee &amp; Challan Annexure (Q1–Q4)</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">TRACES Certificate</td>
                    <td className="p-3 sm:p-4 text-emerald-300 font-semibold">Form 16 (Annual — by 15 June)</td>
                    <td className="p-3 sm:p-4 text-emerald-300 font-semibold">Form 16A (Quarterly — within 15 days of due date)</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Quarterly Due Dates</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">31 Jul (Q1), 31 Oct (Q2), 31 Jan (Q3), 31 May (Q4)</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">31 Jul (Q1), 31 Oct (Q2), 31 Jan (Q3), 31 May (Q4)</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Taxoras 2027 Assisted Fee</td>
                    <td className="p-3 sm:p-4 text-emerald-400 font-bold">From ₹699 / quarter</td>
                    <td className="p-3 sm:p-4 text-emerald-400 font-bold">From ₹699 / quarter</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 2: Real Worked Business Scenario */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              2. Worked Example: How a 12-Person Indian Startup Splits Q2 TDS Between 24Q &amp; 26Q
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Suppose a Bengaluru or Delhi software agency makes three types of monthly payouts during July–September (Q2). Here is exactly how the finance desk must segregate them so TRACES processes zero defaults:
            </p>
            <div className="bg-[#1C140E] border border-[#3D2B1F] rounded-2xl p-5 sm:p-6 space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-bold text-emerald-300">
                <FileText className="w-4 h-4" />
                <span>Sample Q2 Payout Breakdown (Deposit by 7th of Next Month → File by 31 October)</span>
              </div>
              <ul className="list-disc pl-5 space-y-2 text-[#FAF4EF]/90">
                <li><strong>Full-Time Developers (Payroll):</strong> Monthly TDS deducted under Section 192 = ₹42,000/month. Paid via <strong>Challan 281 (Code 92B)</strong> by the 7th of Aug, Sep, and Oct → Reported in <strong>Form 24Q (Annexure I)</strong>.</li>
                <li><strong>Office Rent (₹45,000/month to Resident Landlord):</strong> Annual rent ₹5,40,000 exceeds the ₹2,40,000 annual limit under Section 194I(b) (10%). Monthly TDS = ₹4,500 paid via <strong>Challan 281 (Code 94I)</strong> → Reported in <strong>Form 26Q</strong>.</li>
                <li><strong>Freelance UI Designer (₹1,20,000 invoice):</strong> Exceeds ₹30,000 threshold under Section 194J(b) (10% professional services). TDS = ₹12,000 paid via <strong>Challan 281 (Code 94J)</strong> → Reported in the same <strong>Form 26Q</strong> alongside rent, tagged with section code 94J.</li>
              </ul>
              <p className="text-xs text-[#C5A880] pt-1">
                Notice what happens if the accountant accidentally puts the freelance designer&apos;s ₹12,000 inside Challan 92B: Form 26Q will fail FVU validation because a Section 192 challan cannot be consumed in Form 26Q without first doing an online Challan Correction on <a href="https://www.incometax.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">incometax.gov.in</a> or <a href="https://www.tdscpc.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">tdscpc.gov.in</a>.
              </p>
            </div>
          </section>

          {/* Section 3: Q4 Annexure II & Common TRACES Notices */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              3. Why Q4 Form 24Q (Annexure II) Takes 3x Longer—and 4 Mistakes That Trigger TRACES Notices
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              During Q1, Q2, and Q3, Form 24Q only requires Annexure I (challan details plus employee PAN and tax deducted). In <strong>Q4 (due 31 May)</strong>, you must additionally populate <strong>Annexure II</strong> for every employee who worked with you during the financial year—including staff who resigned in June or August! Even if an employee&apos;s tax deducted was ₹0, if their salary crossed the taxable threshold or had deductions claimed, missing them in Annexure II prevents TRACES from generating accurate Form 16 Part B.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="bg-[#18110C] border border-[#3D2B1F] rounded-xl p-4 space-y-1.5">
                <strong className="text-rose-300 block">1. Inoperative PAN (20% Short Deduction)</strong>
                <p className="text-[#C5A880]">Always verify every vendor and employee PAN status before paying invoices. Deducting 2% or 10% on an Aadhaar-unlinked PAN triggers an instant 20% Section 206AA demand on TRACES.</p>
              </div>
              <div className="bg-[#18110C] border border-[#3D2B1F] rounded-xl p-4 space-y-1.5">
                <strong className="text-rose-300 block">2. Missing 1.5%/Month Late Deposit Interest</strong>
                <p className="text-[#C5A880]">Deducting TDS on 25 March and depositing on 10 May (past the 30 April Q4 deadline) attracts 1.5% interest per month or part of a month under Section 201(1A)—meaning 2 full months (3%) interest.</p>
              </div>
              <div className="bg-[#18110C] border border-[#3D2B1F] rounded-xl p-4 space-y-1.5">
                <strong className="text-rose-300 block">3. Wrong 194J Rate (2% vs 10%)</strong>
                <p className="text-[#C5A880]">Technical services and call-center fees attract 2% under Section 194J(a), whereas legal, accounting, architectural, medical, and management consulting attract 10% under Section 194J(b).</p>
              </div>
              <div className="bg-[#18110C] border border-[#3D2B1F] rounded-xl p-4 space-y-1.5">
                <strong className="text-rose-300 block">4. Skipping CSI File Verification</strong>
                <p className="text-[#C5A880]">Always download the Challan Status Inquiry (.csi) file from the Income Tax e-filing portal before running the Protean/NSDL FVU validator so BSR codes and challan serial numbers match 100%.</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-950/30 border border-amber-600/30 text-xs text-[#D4A373]">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p>
                <strong>Section 234E Late Fee Reminder:</strong> If you file both Form 24Q and Form 26Q ten days late, Section 234E applies <em>separately to each return</em>—₹2,000 for 24Q plus ₹2,000 for 26Q = ₹4,000 mandatory non-waivable fee before the return is accepted.
              </p>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-[#201610] via-[#2A1D15] to-[#201610] border border-amber-600/40 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              File Form 24Q &amp; Form 26Q Online Without FVU Errors — From ₹699/Quarter
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Send your salary/vendor Excel register and Challan 281 receipts. Taxoras validates every deductee PAN, matches the CSI file, runs the latest FVU, uploads the return on incometax.gov.in, and delivers your Form 27A receipt plus TRACES Form 16/16A support.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Bulk PAN validation &amp; Challan 281 CSI verification included</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>TRACES Form 16 / Form 16A &amp; Conso correction assistance</span>
              </div>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg">
                <span>Chat on WhatsApp (+91 88103 81949)</span>
              </a>
              <Link href="/services/form-24q-filing" className="inline-flex items-center justify-center gap-2 bg-[#18110C] hover:bg-[#241912] text-amber-300 font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-[#3D2B1F]">
                <span>Form 24Q Service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/services/form-26q-filing" className="inline-flex items-center justify-center gap-2 bg-[#18110C] hover:bg-[#241912] text-[#FAF4EF] font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-[#3D2B1F]">
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Form 26Q Service</span>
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
                  TDS section rates, FVU formats, and due dates cross-checked against{" "}
                  <a href="https://www.incometax.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">incometax.gov.in</a> and{" "}
                  <a href="https://www.tdscpc.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">TRACES (tdscpc.gov.in)</a>. Read our{" "}
                  <Link href="/editorial-policy" className="text-amber-300 underline">Editorial Policy</Link>.
                </p>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="space-y-4 pt-4 border-t border-[#3D2B1F]">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-400" />
              Frequently Asked Questions (Form 24Q vs Form 26Q)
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
