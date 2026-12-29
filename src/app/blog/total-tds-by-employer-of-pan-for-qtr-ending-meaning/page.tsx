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
  CheckCircle2
} from "lucide-react";

export const metadata: Metadata = {
  title: "Total TDS by Employer of PAN Meaning (₹0, 26AS Check & हिंदी)",
  description:
    "Got 'Total TDS by Employer of PAN... view Form 26AS/AIS for details. ITD Team' SMS? Check exact meaning in English & हिंदी, fix ₹0/mismatch & claim ₹499 ITR refund.",
  keywords: [
    "total tds by employer of pan for qtr ending meaning",
    "total tds by employer of pan for qtr ending meaning in hindi",
    "total tds of employer of pan message",
    "total tds by employer of pan",
    "tds by employer of pan means",
    "tds employer of pan means",
    "what is tds by employer of pan",
    "what is total tds by employer of pan message",
    "view form 26as ais for details itd team",
    "when tds is applicable",
    "cumulative tds for fy meaning",
    "form 26as tds mismatch"
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/total-tds-by-employer-of-pan-for-qtr-ending-meaning",
  },
  openGraph: {
    title: "Total TDS by Employer of PAN for Qtr Ending: Exact Meaning & Steps (2027) | Taxoras",
    description:
      "Simple guide explaining the Income Tax CPC quarterly TDS SMS alert, what 'Employer of PAN' and 'Cumulative TDS' mean, and how to check Form 26AS & AIS.",
    url: "https://www.taxoras.online/blog/total-tds-by-employer-of-pan-for-qtr-ending-meaning",
    type: "article",
    publishedTime: "2026-12-05T09:00:00+05:30",
    modifiedTime: "2026-12-29T11:30:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "Total TDS by Employer of PAN for Qtr Ending Meaning" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Total TDS by Employer of PAN for Qtr Ending Meaning (2027)",
    description: "Understand the Income Tax CPC TDS SMS alert and how to verify Form 26AS / Form 16.",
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
        "text": "It is an automated informational SMS sent by the Income Tax Department (CPC-TDS / TRACES) confirming how much Tax Deducted at Source (TDS) your employer deposited against your PAN for a specific 3-month quarter, along with the cumulative TDS deposited for the full financial year so far."
      }
    },
    {
      "@type": "Question",
      "name": "Is 'Total TDS by Employer of PAN' SMS a tax notice or penalty?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. It is not a demand notice or penalty. It is a routine transparency alert sent by the Income Tax Department so salaried employees can verify that tax deducted from their monthly salary has actually been deposited with the government."
      }
    },
    {
      "@type": "Question",
      "name": "Why does the SMS show ₹0 even though I am employed?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If your estimated annual taxable salary falls below the basic tax exemption limit (or after Chapter VI-A deductions / Section 87A rebate under Old or New Tax Regime), your employer does not deduct TDS, so the quarterly TDS alert reports ₹0."
      }
    },
    {
      "@type": "Question",
      "name": "When is TDS applicable on salary and vendor payments?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "On salary (Section 192), TDS applies when estimated annual taxable income exceeds the exemption threshold. On business/professional payments, TDS applies under sections like 194C (contractors, ₹30,000 single / ₹1,00,000 aggregate), 194J (professional fees, ₹30,000), and 194I (rent, ₹2,40,000/year)."
      }
    },
    {
      "@type": "Question",
      "name": "What should I do if the TDS in my payslip doesn't match the SMS?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Check Form 26AS and AIS on incometax.gov.in. If your employer deducted TDS from salary but it does not show in the SMS or Form 26AS, contact your HR/Accounts team to verify whether they deposited Challan 281 and filed Form 24Q with your correct PAN."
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
        "headline": "Total TDS by Employer of PAN for Qtr Ending Meaning: CPC SMS Alert & Form 26AS Guide (2027)",
        "description":
          "Understand the exact meaning of the Income Tax SMS 'Total TDS by Employer of PAN for Qtr ending', why it is sent, how to verify cumulative TDS in Form 26AS/AIS, and when TDS applies.",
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
          { "@type": "ListItem", "position": 3, "name": "Total TDS by Employer of PAN Meaning", "item": articleUrl }
        ]
      },
      {
        "@type": "AccountingService",
        "@id": `${articleUrl}#service`,
        "name": "Taxoras Advisory & Compliance - TDS & ITR Desk",
        "url": articleUrl,
        "telephone": siteConfig.contact.phone,
        "priceRange": "₹699/quarter",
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
    "Hello Taxoras, I need help with Form 24Q/26Q TDS return filing, TDS mismatch correction, or ITR filing. Please share details."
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
              <span className="text-[#FAF4EF] font-medium">Total TDS by Employer of PAN Meaning</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                Income Tax CPC SMS Explainer
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2A1E15] border border-[#3D2B1F] text-xs text-[#C5A880]">
                <Clock className="w-3 h-3" />
                6 min read
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              Total TDS by Employer of PAN for Qtr Ending: Exact Meaning &amp; What to Do (2027)
            </h1>

            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              Received an SMS from Income Tax India saying &quot;Total TDS by Employer of PAN for Qtr ending...&quot;? Here is the exact word-by-word breakdown, how to verify Form 26AS / AIS, and when TDS applies.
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
              If you received an SMS like: <em>&quot;Total TDS by Employer of PAN XXXXX1234X for Qtr ending Sep 30 / Dec 31 is Rs 822 and cumulative TDS for FY 26-27 is Rs 822. View Form 26AS/AIS for details. ITD Team&quot;</em> — this is a <strong>routine confirmation alert</strong> from the Income Tax Department. It confirms your employer deposited that TDS against your PAN in Form 24Q. You do <strong>not</strong> owe any penalty.
            </p>
            <div className="bg-[#140F0B] border border-amber-500/40 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs space-y-0.5">
                <strong className="text-amber-300 block text-sm">Want to Claim Your TDS Refund or Fix a 26AS Mismatch?</strong>
                <span className="text-[#C5A880]">Get your Form 26AS / AIS verified &amp; Salaried ITR filed accurately (2027 Fee: Starts at ₹499 • Free 26AS Check).</span>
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
                <strong className="text-amber-300 block mb-1">Employer of PAN</strong>
                <p className="text-[#C5A880]">Shows your company/employer&apos;s PAN (or your own PAN reference) that reported the salary tax deduction to TRACES.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#1C140E] border border-[#3D2B1F]">
                <strong className="text-amber-300 block mb-1">Qtr Ending (Quarter Ending)</strong>
                <p className="text-[#C5A880]">The 3-month tax period: June 30 (Q1), Sept 30 (Q2), Dec 31 (Q3), or March 31 (Q4).</p>
              </div>
              <div className="p-4 rounded-xl bg-[#1C140E] border border-[#3D2B1F]">
                <strong className="text-amber-300 block mb-1">TDS for the Quarter</strong>
                <p className="text-[#C5A880]">Exact tax deducted and deposited only during that 3-month quarter.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#1C140E] border border-[#3D2B1F]">
                <strong className="text-amber-300 block mb-1">Cumulative TDS for FY</strong>
                <p className="text-[#C5A880]">Running total of TDS deposited from April 1 up to the end of that quarter. Match this with your Form 16 / Form 26AS.</p>
              </div>
            </div>
          </section>

          {/* When TDS is applicable */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              2. When is TDS Applicable? (Quick Threshold Summary)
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
                    <td className="p-3 sm:p-4 text-[#C5A880]">Average slab rate if taxable income exceeds basic exemption</td>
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
                    <td className="p-3 sm:p-4 text-[#C5A880]">10% / 2% (Technical) above threshold</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Sec 194I</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Rent (Land, Building, Equipment)</td>
                    <td className="p-3 sm:p-4 text-[#FAF4EF]">Form 26Q</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">2% / 10% above annual threshold</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* How to Verify */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              3. How to Verify Your TDS Credit in 2 Minutes
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-[#D4A373]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Log in to <code className="text-amber-300">incometax.gov.in</code> and open <strong>Services &rarr; Annual Information Statement (AIS)</strong> or <strong>View Form 26AS</strong>.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Compare the total TDS in your salary slips with the cumulative TDS shown in Form 26AS.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>If tax was deducted from your salary but is missing in Form 26AS, your employer may need to file a{" "}
                  <Link href="/services/tds-correction-filing" className="text-amber-300 underline">
                    TDS Correction Statement
                  </Link>{" "}
                  on TRACES.
                </span>
              </li>
            </ul>
          </section>

          {/* 3-Scenario Action Matrix + Hindi Guide */}
          <section className="bg-[#1C140E] border border-amber-500/40 rounded-2xl p-6 sm:p-7 space-y-5">
            <h2 className="text-xl sm:text-2xl font-bold text-amber-300">
              4. हिंदी में मतलब (Meaning in Hindi) — अगर ₹0 या Mismatch दिखे तो क्या करें?
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF4EF]/90 leading-relaxed">
              <strong>आसान शब्दों में:</strong> यह इनकम टैक्स विभाग (CPC-TDS) का कोई नोटिस या जुर्माना <strong>नहीं</strong> है। आपकी कंपनी (Employer) हर 3 महीने में <strong>Form 24Q</strong> भरकर सरकार को बताती है कि आपकी सैलरी से कितना TDS काटा और जमा किया गया है। जैसे ही कंपनी रिटर्न फाइल करती है, इनकम टैक्स विभाग आपके PAN से जुड़े मोबाइल नंबर पर यह कन्फर्मेशन SMS भेजता है:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-4 rounded-xl bg-[#140F0B] border border-[#3D2B1F] space-y-1.5">
                <strong className="text-emerald-400 block">Case 1: SMS में Rs 0 दिख रहा है</strong>
                <p className="text-[#C5A880] leading-relaxed">
                  घबराएं नहीं — अगर आपकी सालाना टैक्सेबल सैलरी छूट सीमा (New Regime ₹7L/₹12L rebate या Old Regime deductions) से कम है, तो कंपनी ₹0 TDS रिपोर्ट करती है।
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
                  सीधे अपने बैंक खाते में वापस पा सकते हैं (Taxoras ITR सहायता ₹699 से शुरू)।
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-[#201610] via-[#2A1D15] to-[#201610] border border-amber-600/40 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              Business Employer or Individual? Get Hassle-Free TDS &amp; ITR Filing
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Taxoras assists employers with quarterly <strong>Form 24Q &amp; 26Q TDS filing from ₹699/quarter</strong> (including Challan 281 &amp; TRACES Form 16 generation) and individuals/freelancers with ITR filing.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#FAF4EF]">
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Quarterly Form 24Q / 26Q from ₹699/qtr</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>TRACES Conso file &amp; default resolution</span>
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
