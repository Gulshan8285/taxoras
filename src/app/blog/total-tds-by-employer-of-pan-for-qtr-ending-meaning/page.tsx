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
  CheckCircle2,
  BookOpenCheck,
  AlertTriangle,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Total TDS by Employer of PAN Meaning (₹0, 26AS Check & हिंदी | 2027)",
  description:
    "Got 'Total TDS by Employer of PAN... view Form 26AS/AIS for details. ITD Team' SMS? Read exact word-by-word meaning in English & हिंदी, worked mismatch fix, and how to claim your ITR TDS refund.",
  keywords: [
    "total tds by employer of pan for qtr ending meaning",
    "total tds by employer of pan for qtr ending meaning in hindi",
    "total tds of employer of pan message",
    "total tds by employer of pan",
    "tds by employer of pan means",
    "view form 26as ais for details itd team",
    "when tds is applicable",
    "cumulative tds for fy meaning",
    "form 26as tds mismatch",
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/total-tds-by-employer-of-pan-for-qtr-ending-meaning",
  },
  openGraph: {
    title: "Total TDS by Employer of PAN for Qtr Ending: Exact Meaning, Hindi Guide & Form 26AS Fix (2027) | Taxoras",
    description:
      "Clear guide explaining the Income Tax CPC quarterly TDS SMS alert, why it sometimes shows ₹0, how to fix salary slip vs 26AS mismatches, and how to claim excess TDS refunds.",
    url: "https://www.taxoras.online/blog/total-tds-by-employer-of-pan-for-qtr-ending-meaning",
    type: "article",
    publishedTime: "2026-12-05T09:00:00+05:30",
    modifiedTime: "2026-12-30T10:00:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "Total TDS by Employer of PAN for Qtr Ending Meaning" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Total TDS by Employer of PAN for Qtr Ending Meaning (2027)",
    description: "Decode the Income Tax CPC TDS SMS in English & Hindi + verify Form 26AS/AIS.",
    images: ["https://www.taxoras.online/opengraph-image"],
  },
};

export default function TotalTdsEmployerPanGuidePage() {
  const articleUrl = "https://www.taxoras.online/blog/total-tds-by-employer-of-pan-for-qtr-ending-meaning";

  const FAQS = [
    {
      "@type": "Question",
      "name": "What does 'Total TDS by Employer of PAN for Qtr ending' mean?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It is an automated transparency SMS sent by CPC-TDS / TRACES (Income Tax Department) confirming the exact Tax Deducted at Source (TDS) your employer reported against your PAN in Form 24Q for that 3-month quarter, plus your running cumulative TDS total for the financial year so far."
      }
    },
    {
      "@type": "Question",
      "name": "Is the 'Total TDS by Employer of PAN' SMS a tax demand notice or penalty?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. It is neither a penalty nor a tax notice. You do not need to pay anything because of this SMS—it is simply an official receipt alert confirming your employer deposited salary tax against your PAN."
      }
    },
    {
      "@type": "Question",
      "name": "Why does the SMS show ₹0 even though I receive a monthly salary?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If your estimated annual taxable salary falls under the zero-tax rebate limit (under the New Tax Regime rebate or after HRA/80C deductions in the Old Regime), your employer deducts ₹0 monthly TDS—so when they still list your PAN in Form 24Q, the quarterly CPC alert shows Rs 0."
      }
    },
    {
      "@type": "Question",
      "name": "Why did I receive this SMS in November, February, or June—weeks after the quarter ended?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Employers file quarterly Form 24Q returns up to 31 July (Q1), 31 October (Q2), 31 January (Q3), and 31 May (Q4). CPC-TDS processes those returns over the next 7–15 days and then blasts the confirmation SMS—which is why a 'Qtr ending Sep 30' SMS normally arrives in early November."
      }
    },
    {
      "@type": "Question",
      "name": "What if my payslips show ₹18,000 TDS deducted, but the SMS and Form 26AS show ₹0 or a lower figure?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "First wait until 15 days after the quarterly Form 24Q deadline. If Form 26AS and AIS on incometax.gov.in still show a shortfall, email your HR/Payroll team with copies of your payslips. The two usual causes are: (1) a typo in your 10-digit PAN inside Form 24Q, or (2) delayed Challan 281 deposit. Your employer must file a Form 24Q Correction Statement on TRACES to fix it."
      }
    },
    {
      "@type": "Question",
      "name": "What if I switched jobs mid-year—will I receive two separate SMS alerts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Both your previous employer and your new employer file separate Form 24Q returns under their own TANs, so you may receive two separate SMS messages for the overlapping quarter. Make sure both employers' figures appear cleanly in Form 26AS before filing your annual ITR."
      }
    },
    {
      "@type": "Question",
      "name": "When is TDS applicable on salary vs vendor or rent payments?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "On salary (Section 192), TDS applies when annual taxable income exceeds the basic exemption / rebate threshold. On business payouts, TDS applies under Section 194C (contractors above ₹30,000 single or ₹1,00,000/yr), Section 194J (professional fees above ₹30,000), and Section 194I (commercial rent above ₹2,40,000/yr)."
      }
    },
    {
      "@type": "Question",
      "name": "How can I claim a refund if my employer deducted more TDS than my actual tax liability?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If you forgot to submit rent receipts, 80C/80D proofs, or home-loan interest to HR before March—or switched jobs mid-year—you can claim every rupee of excess TDS back by filing your Income Tax Return (ITR-1/ITR-2) on incometax.gov.in after May/June. Taxoras files verified salaried ITRs starting at ₹499."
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
        "headline": "Total TDS by Employer of PAN for Qtr Ending Meaning: CPC SMS Alert, Hindi Guide & Form 26AS Fix (2027)",
        "description":
          "Word-by-word explanation of the Income Tax SMS 'Total TDS by Employer of PAN for Qtr ending', Hindi guide, worked mismatch steps, and how to claim excess TDS refunds in ITR.",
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
          { "@type": "ListItem", "position": 3, "name": "Total TDS by Employer of PAN Meaning", "item": articleUrl }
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
    "Hello Taxoras, I need help with Form 24Q/26Q TDS return filing, Form 26AS mismatch check, or salaried ITR refund filing (₹499). Please assist."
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
              <span className="text-[#FAF4EF] font-medium">Total TDS by Employer of PAN Meaning</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                Income Tax CPC SMS Explainer (English + हिंदी)
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2A1E15] border border-[#3D2B1F] text-xs text-[#C5A880]">
                <Clock className="w-3 h-3" />
                9 min read • Updated Dec 2026
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              Total TDS by Employer of PAN for Qtr Ending: Exact Meaning, Hindi Guide &amp; What to Do (2027)
            </h1>

            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              Getting an unexpected SMS signed &quot;ITD Team&quot; about TDS makes almost every salaried employee pause and wonder if they owe tax. Relax—this alert is actually good news. Here is what every phrase in the message means, why it sometimes shows ₹0, and how to check Form 26AS in two minutes.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          {/* Direct Answer Box */}
          <section className="bg-[#1C140E] border-2 border-emerald-600/40 rounded-2xl p-6 sm:p-7 shadow-lg space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-600/20 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="text-base sm:text-lg font-bold text-emerald-300">
                Quick Answer: Not a Tax Notice — Exact &quot;ITD Team&quot; SMS Decoded
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#FAF4EF]/90 leading-relaxed">
              If your phone received: <em>&quot;Total TDS by Employer of PAN XXXXX1234X for Qtr ending Sep 30 / Dec 31 is Rs 12,450 and cumulative TDS for FY 26-27 is Rs 24,900. View Form 26AS/AIS for details. ITD Team&quot;</em> — this is a <strong>routine confirmation alert</strong> sent automatically by CPC-TDS (<a href="https://www.tdscpc.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">TRACES</a>) right after your company files its quarterly Form 24Q return. You do <strong>not</strong> owe any penalty or extra tax because of this SMS.
            </p>
            <div className="bg-[#140F0B] border border-amber-500/40 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs space-y-0.5">
                <strong className="text-amber-300 block text-sm">Want to Claim Your TDS Refund or Check a 26AS Mismatch?</strong>
                <span className="text-[#C5A880]">Verified Form 26AS / AIS check &amp; Salaried ITR filing starting at ₹499.</span>
              </div>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
                  "Hello Taxoras, I received the 'Total TDS by Employer of PAN' SMS and want help checking my Form 26AS / claiming my ITR TDS refund (₹499). Please assist."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs px-4 py-2.5 rounded-xl shrink-0 shadow-md"
              >
                <span>Check My Refund on WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </section>

          {/* Word-by-Word Breakdown */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              1. Word-by-Word Breakdown of the TDS SMS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-4 rounded-xl bg-[#1C140E] border border-[#3D2B1F]">
                <strong className="text-amber-300 block mb-1">Employer of PAN XXXXX1234X</strong>
                <p className="text-[#C5A880]">Refers to your masked 10-character PAN against which your employer filed Section 192 salary TDS on TRACES.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#1C140E] border border-[#3D2B1F]">
                <strong className="text-amber-300 block mb-1">Qtr Ending (Quarter Ending)</strong>
                <p className="text-[#C5A880]">The 3-month Indian financial quarter: June 30 (Q1), Sept 30 (Q2), Dec 31 (Q3), or March 31 (Q4).</p>
              </div>
              <div className="p-4 rounded-xl bg-[#1C140E] border border-[#3D2B1F]">
                <strong className="text-amber-300 block mb-1">TDS for the Quarter</strong>
                <p className="text-[#C5A880]">Total tax deducted from your three monthly payslips in that specific quarter and credited to the government.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#1C140E] border border-[#3D2B1F]">
                <strong className="text-amber-300 block mb-1">Cumulative TDS for FY</strong>
                <p className="text-[#C5A880]">Running year-to-date total from 1 April through the end of that quarter. At Q4 (March 31), this number must match your Form 16 Part A.</p>
              </div>
            </div>
          </section>

          {/* Worked Real-Life Reconciliation Example */}
          <section className="bg-[#1C140E] border border-[#3D2B1F] rounded-2xl p-5 sm:p-6 space-y-3 text-xs sm:text-sm">
            <h2 className="text-base sm:text-lg font-bold text-emerald-300 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              2. Worked Example: How to Cross-Check the SMS Against Your 3 Payslips
            </h2>
            <p className="text-[#FAF4EF]/90 leading-relaxed">
              Suppose your payslips show TDS deducted as: <strong>July ₹4,150</strong> + <strong>August ₹4,150</strong> + <strong>September ₹4,150</strong> = <strong>₹12,450</strong> for Q2 (Qtr ending Sep 30). If Q1 (Apr–Jun) also had ₹12,450 deducted, your early-November SMS should read: <em>&quot;...for Qtr ending Sep 30 is Rs 12,450 and cumulative TDS for FY is Rs 24,900.&quot;</em>
            </p>
            <p className="text-[#C5A880] leading-relaxed">
              <strong>What if the SMS shows only ₹8,300 instead of ₹12,450?</strong> That immediately tells you one month&apos;s salary TDS (₹4,150) wasn&apos;t linked to your PAN in Q2 Form 24Q—giving you plenty of time to notify HR/Payroll in November rather than discovering a missing ₹4,150 tax credit next July when filing ITR!
            </p>
          </section>

          {/* When TDS is applicable */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              3. When Is TDS Applicable? (Quick Statutory Threshold Table)
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#3D2B1F]">
              <table className="w-full text-left text-xs sm:text-sm text-[#FAF4EF]">
                <thead className="bg-[#241912] text-amber-300 uppercase text-[11px] font-bold border-b border-[#3D2B1F]">
                  <tr>
                    <th className="p-3 sm:p-4">Section</th>
                    <th className="p-3 sm:p-4">Nature of Payment</th>
                    <th className="p-3 sm:p-4">Return Form</th>
                    <th className="p-3 sm:p-4">Standard Rate / Trigger</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E1F16] bg-[#18110C]">
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Sec 192</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Salary to Employees</td>
                    <td className="p-3 sm:p-4 text-[#FAF4EF]">Form 24Q</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Average slab rate when taxable salary crosses exemption/rebate</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Sec 194C</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Contractors / Sub-contractors</td>
                    <td className="p-3 sm:p-4 text-[#FAF4EF]">Form 26Q</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">1% (Ind/HUF) / 2% (Others) above ₹30k single or ₹1L/yr</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Sec 194J</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Professional / Technical Fees</td>
                    <td className="p-3 sm:p-4 text-[#FAF4EF]">Form 26Q</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">10% (Prof) / 2% (Tech) above ₹30,000/yr</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Sec 194I</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Rent (Office, Plant, Machinery)</td>
                    <td className="p-3 sm:p-4 text-[#FAF4EF]">Form 26Q</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">2% (Machinery) / 10% (Building) above ₹2,40,000/yr</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* How to Verify */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              4. How to Verify Your TDS Credit in 2 Minutes on incometax.gov.in
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-[#D4A373]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Log in to <a href="https://www.incometax.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">incometax.gov.in</a> with your PAN &amp; password, then open <strong>e-File &rarr; Income Tax Returns &rarr; View Form 26AS</strong> (redirects safely to TRACES) and also check <strong>AIS</strong> under the top menu.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Compare the &quot;Total Tax Deposited&quot; column under Part I of Form 26AS against the cumulative TDS figure in your payslips.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>If tax was deducted from your salary but is missing in Form 26AS, share your payslips with HR so they can file a{" "}
                  <Link href="/services/tds-correction-filing" className="text-amber-300 underline">
                    Form 24Q TDS Correction Statement
                  </Link>{" "}
                  on TRACES.
                </span>
              </li>
            </ul>
            <div className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-950/30 border border-amber-600/30 text-xs text-[#D4A373]">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p>
                <strong>Phishing Safety Reminder:</strong> Official CPC-TDS alerts come only from official ITD sender headers (like <em>JD-ITDCPC / AX-ITDEFL</em>) and <strong>never</strong> contain clickable payment links or ask for OTPs. Always type <code className="text-amber-300">incometax.gov.in</code> directly in your browser.
              </p>
            </div>
          </section>

          {/* 3-Scenario Action Matrix + Hindi Guide */}
          <section className="bg-[#1C140E] border border-amber-500/40 rounded-2xl p-6 sm:p-7 space-y-5">
            <h2 className="text-xl sm:text-2xl font-bold text-amber-300">
              5. हिंदी में मतलब (Meaning in Hindi) — अगर ₹0 या Mismatch दिखे तो क्या करें?
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF4EF]/90 leading-relaxed">
              <strong>आसान शब्दों में:</strong> यह इनकम टैक्स विभाग (CPC-TDS) का कोई नोटिस या जुर्माना <strong>नहीं</strong> है। आपकी कंपनी (Employer) हर 3 महीने में <strong>Form 24Q</strong> भरकर सरकार को बताती है कि आपकी सैलरी से कितना TDS काटा और जमा किया गया है। जैसे ही कंपनी रिटर्न फाइल करती है, इनकम टैक्स विभाग आपके PAN से जुड़े मोबाइल नंबर पर यह कन्फर्मेशन SMS भेजता है:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-4 rounded-xl bg-[#140F0B] border border-[#3D2B1F] space-y-1.5">
                <strong className="text-emerald-400 block">Case 1: SMS में Rs 0 दिख रहा है</strong>
                <p className="text-[#C5A880] leading-relaxed">
                  घबराएं नहीं — अगर आपकी सालाना टैक्सेबल सैलरी छूट सीमा (New Regime rebate या Old Regime deductions) से कम है, तो कंपनी ₹0 TDS रिपोर्ट करती है।
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#140F0B] border border-rose-500/40 space-y-1.5">
                <strong className="text-rose-300 block">Case 2: सैलरी स्लिप से कम अमाउंट है</strong>
                <p className="text-[#C5A880] leading-relaxed">
                  अगर सैलरी से टैक्स कटा है पर SMS या <strong>Form 26AS / AIS</strong> में कम या ₹0 दिख रहा है, तो तुरंत अपने HR/Payroll से कहें कि वे गलत PAN या चालान को <strong>Form 24Q Correction</strong> से ठीक करें।
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#140F0B] border border-amber-500/40 space-y-1.5">
                <strong className="text-amber-300 block">Case 3: ज्यादा TDS कट गया है</strong>
                <p className="text-[#C5A880] leading-relaxed">
                  अगर सैलरी से ज्यादा TDS जमा हो गया है, तो साल के अंत में{" "}
                  <Link href="/services/income-tax-return" className="text-amber-300 underline">
                    ITR फाइल करके 100% रिफंड
                  </Link>{" "}
                  सीधे अपने बैंक खाते में वापस पा सकते हैं (Taxoras ITR सहायता ₹499 से शुरू)।
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-[#201610] via-[#2A1D15] to-[#201610] border border-amber-600/40 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              Business Employer or Salaried Employee? Get Verified TDS &amp; ITR Filing
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Taxoras assists employers with quarterly <strong>Form 24Q &amp; 26Q TDS filing from ₹699/quarter</strong> (including Challan 281 CSI verification &amp; TRACES Form 16 generation) and salaried individuals with <strong>ITR refund filing from ₹499</strong>.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#FAF4EF]">
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Quarterly Form 24Q / 26Q from ₹699/qtr</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Salaried ITR-1 / ITR-2 refund filing from ₹499</span>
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
                href="/services/tds-return-filing"
                className="inline-flex items-center justify-center gap-2 bg-[#18110C] hover:bg-[#241912] text-amber-300 font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-[#3D2B1F]"
              >
                <span>TDS Filing Service</span>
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
                  CPC-TDS alert formats, Form 24Q timelines, and Form 26AS/AIS verification steps verified against{" "}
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
              Frequently Asked Questions (Total TDS by Employer of PAN SMS)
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
