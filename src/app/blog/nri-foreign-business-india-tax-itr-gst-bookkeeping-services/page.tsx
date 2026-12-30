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
  Globe2,
  BookOpenCheck,
  AlertTriangle,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "NRI & Foreign Startup India Tax, ITR-2, GST LUT & Bookkeeping (2027)",
  description:
    "Practical 2027 guide to Indian ITR-2/ITR-3 filing for NRIs (USA, UAE, Canada, UK, Singapore, Australia), Section 195 TDS refunds, Form GST RFD-11 Export LUT, Form 27Q & remote cloud bookkeeping.",
  keywords: [
    "nri itr filing india online",
    "nri section 195 tds refund",
    "affordable bookkeeping india remote",
    "outsourced bookkeeping india small business",
    "gst export of services lut rfd 11",
    "indian subsidiary gst tds accounting",
    "form 27q nri tds return filing",
    "dtaa form 10f trc india nri",
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/nri-foreign-business-india-tax-itr-gst-bookkeeping-services",
  },
  openGraph: {
    title: "NRI & Global Founders: Practical India ITR-2, GST LUT, Form 27Q & Cloud Bookkeeping Guide (2027) | Taxoras",
    description:
      "Step-by-step Indian tax rules for NRIs in the US, UAE, Canada, UK, Singapore & Australia, plus Indian SaaS/service exporters managing GST LUT and remote Zoho/Tally books.",
    url: "https://www.taxoras.online/blog/nri-foreign-business-india-tax-itr-gst-bookkeeping-services",
    type: "article",
    publishedTime: "2026-12-10T09:00:00+05:30",
    modifiedTime: "2026-12-30T10:00:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "NRI and Global Business India Tax and Bookkeeping" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NRI & Global Business India Tax, GST LUT & Bookkeeping (2027)",
    description: "Worked Section 195 refund math, DTAA Form 10F, GST RFD-11 LUT & remote India bookkeeping.",
    images: ["https://www.taxoras.online/opengraph-image"],
  },
};

export default function NriGlobalBookkeepingTaxGuidePage() {
  const articleUrl = "https://www.taxoras.online/blog/nri-foreign-business-india-tax-itr-gst-bookkeeping-services";

  const FAQS = [
    {
      "@type": "Question",
      "name": "Which ITR form must an NRI living in the USA, UAE, Canada, UK, Singapore, or Australia file in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Non-Resident Indians cannot use Form ITR-1 (Sahaj), even if their total Indian income is under ₹50 lakh. NRIs with NRO bank interest, Indian house rent, dividends, or capital gains from Indian shares, mutual funds, or property must file Form ITR-2. If an NRI also earns income from an Indian business or profession (such as consulting billed from an Indian proprietorship), Form ITR-3 is mandatory."
      }
    },
    {
      "@type": "Question",
      "name": "Do NRIs have to pay tax on NRE fixed deposit interest in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Under Section 10(4)(ii) of the Income Tax Act, interest earned on an NRE (Non-Resident External) savings or fixed deposit account is exempt from Indian income tax as long as the account holder qualifies as a person resident outside India under FEMA. However, NRO (Non-Resident Ordinary) account interest is fully taxable in India and banks deduct 30% plus surcharge and 4% cess (effectively 31.2%) under Section 195."
      }
    },
    {
      "@type": "Question",
      "name": "How can an NRI claim a refund of the 31.2% TDS deducted on NRO bank interest?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Because banks deduct 31.2% TDS on NRO interest regardless of your slab rate, filing Form ITR-2 on incometax.gov.in allows you to compute actual tax at Indian slab rates (or lower DTAA rates of 10%–15% with a Tax Residency Certificate and e-filed Form 10F) and claim the excess TDS back directly into your pre-validated Indian NRO bank account."
      }
    },
    {
      "@type": "Question",
      "name": "How do Indian freelancers and SaaS agencies invoice US, UK, UAE, or Singapore clients with 0% GST?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Services supplied to a client outside India with payment received in convertible foreign exchange (or permitted INR via Vostro account) backed by FIRC/e-BRC qualify as Export of Services under Section 2(6) of the IGST Act. Once you file an annual Letter of Undertaking (Form GST RFD-11 LUT) on gst.gov.in before raising invoices, you can legally bill at 0% IGST without locking up cash."
      }
    },
    {
      "@type": "Question",
      "name": "When does an Indian company need to file Form 27Q instead of Form 26Q?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Form 26Q covers domestic non-salary TDS paid to Indian residents, whereas Form 27Q is mandatory whenever an Indian business makes a taxable payment (such as technical fees, royalty, commission, rent, or interest) to an NRI or foreign company under Section 195. Form 27Q is filed quarterly on the same due dates (31 Jul, 31 Oct, 31 Jan, 31 May) and often requires Form 15CA/15CB before bank remittance."
      }
    },
    {
      "@type": "Question",
      "name": "What happens if an Indian resident moves abroad mid-year—how is residential status decided?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Residential status under Section 6 of the Income Tax Act is calculated strictly per Indian Financial Year (1 April to 31 March) based on physical days in India—not citizenship or passport. If you leave India for employment abroad and stay in India for fewer than 182 days during that financial year, you qualify as a Non-Resident (NRI) for that year and only your Indian-sourced income is taxed in India."
      }
    },
    {
      "@type": "Question",
      "name": "Can overseas founders manage an Indian subsidiary's GST, TDS, and bookkeeping 100% remotely?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Once bank statements, sales invoices, and vendor bills are shared into a private encrypted folder, Taxoras handles monthly Zoho Books or Tally Prime bookkeeping (from ₹999/mo), GSTR-1/3B/2B returns (from ₹499/mo), and quarterly Form 24Q/26Q/27Q TDS filings (from ₹699/qtr) asynchronously across US, UK, UAE, Singapore, and Australian time zones."
      }
    },
    {
      "@type": "Question",
      "name": "Is Aadhaar mandatory for NRIs to e-verify their Indian Income Tax Return?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. NRIs who do not hold an Aadhaar card are exempt from PAN-Aadhaar linking under CBDT Notification 37/2017 (provided their residential status is updated as Non-Resident with the Income Tax Department). They can e-verify ITR-2 online through Indian Net Banking, an Electronic Verification Code (EVC) generated via a pre-validated Indian NRO/NRE bank account, or a Demat account."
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
        "headline": "NRI & Overseas Founders Guide: India ITR-2, Section 195 Refunds, GST Export LUT & Remote Bookkeeping (2027)",
        "description":
          "Detailed practical guide to Indian ITR-2 filing for NRIs, DTAA Form 10F, Section 195 TDS refund calculations, GST RFD-11 LUT for service exporters, and remote bookkeeping.",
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
    "Hello Taxoras, I am reaching out regarding NRI ITR-2 / Indian entity GST LUT, TDS 27Q & remote cloud bookkeeping. Please share checklist and fee details."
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
                10 min read • Updated Dec 2026
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              NRI &amp; Overseas Founders Guide: India ITR-2, Section 195 Refunds, GST Export LUT &amp; Cloud Bookkeeping (2027)
            </h1>
            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              Living abroad while earning NRO interest, Indian rental income, or running an Indian tech/export team creates tricky cross-border compliance traps. Here is how Indian tax law actually works on the ground—with worked refund numbers, portal steps, and realistic fixed fees.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          {/* Quick Practical Answer */}
          <section className="bg-[#1C140E] border-2 border-amber-600/40 rounded-2xl p-6 sm:p-7 shadow-lg space-y-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <h2 className="text-base sm:text-lg font-bold text-amber-300">
                What Most NRIs &amp; Overseas Founders Actually Get Wrong
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#FAF4EF]/90 leading-relaxed">
              Every filing season, we see the same three costly mistakes: NRIs leaving 31.2% NRO bank TDS unclaimed because they assume Indian returns are optional; overseas tenants forgetting to deduct Section 195 TDS on Indian rent; and Indian SaaS/consulting exporters forgetting to renew <strong>Form GST RFD-11 (LUT)</strong> every April—forcing them to pay 18% IGST upfront and wait months for a refund.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-1">
              <div className="p-4 rounded-xl bg-[#140F0B] border border-[#3D2B1F] space-y-1">
                <strong className="text-amber-300 block">1. NRIs (US, UAE, UK, CA, SG, AU)</strong>
                <p className="text-[#C5A880]">File ITR-2 (never ITR-1), reconcile AIS &amp; Form 26AS, apply DTAA relief via Form 10F, and recover excess Section 195 bank TDS.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#140F0B] border border-[#3D2B1F] space-y-1">
                <strong className="text-emerald-300 block">2. Overseas Founders with India Ops</strong>
                <p className="text-[#C5A880]">Keep clean monthly Zoho Books / Tally books (from ₹999/mo), GSTR-1/3B/2B returns (₹499/mo), and quarterly Form 24Q/26Q/27Q (₹699/qtr).</p>
              </div>
              <div className="p-4 rounded-xl bg-[#140F0B] border border-[#3D2B1F] space-y-1">
                <strong className="text-amber-300 block">3. Indian SaaS &amp; Service Exporters</strong>
                <p className="text-[#C5A880]">File Form GST RFD-11 LUT before raising 0% IGST foreign invoices, save every FIRC/e-BRC, and report zero-rated supplies in Table 6A of GSTR-1.</p>
              </div>
            </div>
          </section>

          {/* Section 1: NRI Residential Status & ITR-2 Worked Example */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              1. NRI Income Tax in India: Why Banks Deduct 31.2% &amp; How You Claim It Back
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Under Section 6 of the Income Tax Act, 1961, your tax residency depends strictly on the number of days you spend physically inside India between 1 April and 31 March—not on your visa or citizenship. If you qualify as a Non-Resident (NRI), your foreign salary earned in Dubai, London, Toronto, or San Jose is <strong>not taxed in India</strong>. Only income earned, accrued, or received directly in India is taxable here.
            </p>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Where NRIs lose money is <strong>Section 195 withholding tax</strong>. Unlike resident Indians (where banks deduct 10% TDS on FD interest above ₹40,000), banks must deduct <strong>30% + 4% Health &amp; Education Cess = 31.2%</strong> on every single rupee of NRO savings or fixed-deposit interest—even if your total Indian income is below the basic exemption limit!
            </p>

            {/* Real Worked Example */}
            <div className="bg-[#1C140E] border border-[#3D2B1F] rounded-2xl p-5 sm:p-6 space-y-3">
              <h3 className="text-sm sm:text-base font-bold text-emerald-300 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Worked Example: NRI in Dubai Earning ₹2,40,000 NRO Interest
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#FAF4EF]/90 list-disc pl-5">
                <li><strong>Total Indian Income:</strong> ₹2,40,000 (NRO FD interest; NRE interest of ₹1,80,000 is exempt under Section 10(4)(ii)).</li>
                <li><strong>TDS Deducted by Bank (Section 195 @ 31.2%):</strong> ₹74,880 automatically cut and visible in your Form 26AS / AIS on <a href="https://www.incometax.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">incometax.gov.in</a>.</li>
                <li><strong>Actual Tax Liability under New Tax Regime (Basic Exemption ₹3,00,000):</strong> <strong>₹0</strong> (Note: Section 87A rebate is not available to NRIs, so only the basic exemption slab applies).</li>
                <li><strong>Direct Refund Received by Filing Form ITR-2:</strong> <strong>₹74,880</strong> credited straight to your pre-validated Indian bank account—plus Section 244A interest if refund processing takes time.</li>
              </ul>
              <p className="text-xs text-[#C5A880] pt-1">
                <strong>DTAA Tip:</strong> If your Indian NRO interest exceeds the basic exemption limit, you can also submit a <strong>Tax Residency Certificate (TRC)</strong> from your country of residence along with electronically filed <strong>Form 10F</strong> on the Income Tax portal to reduce TDS under the India–UAE (12.5%), India–USA (15%), India–UK (15%), or India–Singapore (15%) DTAA treaties.
              </p>
            </div>
          </section>

          {/* Section 2: Indian Property Sale & Rental TDS */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              2. Selling Property or Earning Rent in India as an NRI
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Two other transactions frequently trigger heavy cash-flow blockage for NRIs: renting out an apartment in cities like Mumbai, Delhi NCR, Bengaluru, or Pune, and selling inherited or purchased real estate.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="bg-[#18110C] border border-[#3D2B1F] rounded-xl p-5 space-y-2">
                <h3 className="font-bold text-amber-300">Rental Income from Indian Property</h3>
                <p className="text-[#C5A880] leading-relaxed">
                  Under Section 195, a resident tenant paying rent to an NRI landlord is legally required to obtain a TAN, deduct <strong>31.2% TDS</strong> (even if rent is ₹25,000/month), deposit it via Challan 281, and file quarterly <strong>Form 27Q</strong>. The NRI landlord then claims the 30% standard deduction under Section 24(a), municipal taxes, and home-loan interest in ITR-2 to recover the excess TDS.
                </p>
              </div>
              <div className="bg-[#18110C] border border-[#3D2B1F] rounded-xl p-5 space-y-2">
                <h3 className="font-bold text-amber-300">Selling Real Estate in India</h3>
                <p className="text-[#C5A880] leading-relaxed">
                  Unlike resident sellers (where buyers deduct 1% TDS under Section 194-IA), buyers purchasing property from an NRI must deduct TDS on the <em>entire sale value</em> (12.5% + surcharge &amp; cess on long-term capital gains post-Finance Act 2024 changes, or slab rates for short-term) unless the NRI obtains a <strong>Lower Deduction Certificate (Form 13)</strong> from the Assessing Officer in advance.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: GST Export of Services & Form RFD-11 LUT */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              3. Indian SaaS, Agencies &amp; Freelancers Billing Foreign Clients: The 0% GST LUT Checklist
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Many Indian developers, designers, and overseas-owned Indian private limited subsidiaries assume that because all their clients are in the US, Europe, or UAE, they never need GST registration. That is a costly myth. Once your aggregate annual turnover crosses <strong>₹20 lakh</strong> (₹10 lakh in specified special-category states), GST registration is mandatory even for 100% export of services—because exports are classified as <em>Zero-Rated Taxable Supplies</em> under Section 16 of the IGST Act, not exempt supplies.
            </p>
            <div className="bg-[#18110C] border border-[#3D2B1F] rounded-xl p-5 space-y-3 text-xs sm:text-sm text-[#C5A880]">
              <p className="font-bold text-[#FAF4EF]">5 Steps to Stay 100% Safe on Export of Services (verified against <a href="https://www.cbic.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">CBIC</a> &amp; <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">gst.gov.in</a>):</p>
              <ol className="list-decimal pl-5 space-y-2">
                <li><strong>File Form GST RFD-11 (LUT) every financial year:</strong> Log in to <code className="text-amber-300">gst.gov.in</code> → Services → User Services → Furnish Letter of Undertaking (LUT). Renew it in March/April every year before issuing new FY invoices.</li>
                <li><strong>Add the mandatory LUT declaration on every foreign invoice:</strong> Print <em>&quot;Supply Meant for Export Under Bond or Letter of Undertaking Without Payment of Integrated Tax&quot;</em> along with your LUT ARN number and SAC code (e.g., 998313 / 998314 for IT/consulting).</li>
                <li><strong>Preserve every FIRC / e-BRC:</strong> Whether you receive USD/EUR/GBP through HDFC/ICICI wire, Wise Business, Payoneer, or Stripe, download the Foreign Inward Remittance Certificate (FIRC) or Advice for every payout.</li>
                <li><strong>Report accurately in GSTR-1 Table 6A &amp; GSTR-3B Table 3.1(b):</strong> Never dump export turnover into B2C domestic tables—doing so breaks your ITC refund eligibility under Form RFD-01.</li>
                <li><strong>Claim unutilized ITC refunds within 2 years:</strong> If you pay 18% GST on Indian office rent, laptops, AWS India servers, or software subscriptions while exporting at 0% LUT, you can claim a cash refund of accumulated Input Tax Credit.</li>
              </ol>
            </div>
          </section>

          {/* Section 4: Outsourced Bookkeeping & Cross-Border TDS 27Q */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              4. Managing an Indian Subsidiary Remotely: Monthly Workflow &amp; Transparent INR Fees
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Founders based in Delaware, London, Dubai, or Singapore running an Indian engineering or operations hub often struggle with fragmented local vendors—one person for Tally, another for GST, and nobody tracking monthly TDS Challan 281 by the 7th. A unified monthly close keeps your books investor-ready and avoids ₹200/day Section 234E late fees on Form 24Q, 26Q, and 27Q.
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#3D2B1F]">
              <table className="w-full text-left text-xs sm:text-sm text-[#FAF4EF]">
                <thead className="bg-[#241912] text-amber-300 uppercase text-[11px] font-bold border-b border-[#3D2B1F]">
                  <tr>
                    <th className="p-3">Compliance Requirement</th>
                    <th className="p-3">Statutory Form / Portal</th>
                    <th className="p-3">Taxoras 2027 Fee (INR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E1F16] bg-[#18110C]">
                  <tr>
                    <td className="p-3 font-bold text-amber-200">Monthly Cloud Bookkeeping &amp; BRS</td>
                    <td className="p-3 text-[#C5A880]">Zoho Books / Tally Prime + Monthly P&amp;L &amp; Bank Match</td>
                    <td className="p-3 text-emerald-400 font-bold">From ₹999 / month</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">India Entity GST Return + Export Table 6A</td>
                    <td className="p-3 text-[#C5A880]">GSTR-1 + GSTR-3B + 100% GSTR-2B Reconciliation</td>
                    <td className="p-3 text-emerald-400 font-bold">From ₹499 / month</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">Quarterly India Payroll &amp; Vendor TDS</td>
                    <td className="p-3 text-[#C5A880]">Form 24Q / 26Q / 27Q + Challan 281 + TRACES 16/16A</td>
                    <td className="p-3 text-emerald-400 font-bold">From ₹699 / quarter</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-amber-200">NRI Income Tax Return (ITR-2 / ITR-3)</td>
                    <td className="p-3 text-[#C5A880]">AIS/26AS Match + Section 195 Refund + DTAA Check</td>
                    <td className="p-3 text-emerald-400 font-bold">From ₹1,499 (Resident ITR from ₹499)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-950/30 border border-amber-600/30 text-xs text-[#D4A373]">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p>
                <strong>Regulatory Note:</strong> Where an engagement requires statutory CA certification (such as Form 15CB for foreign outward remittances, Section 44AB tax audits, or Companies Act statutory audits), Taxoras coordinates those certifications through independent practicing Chartered Accountants in line with ICAI regulations.
              </p>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-[#201610] via-[#2A1D15] to-[#201610] border border-amber-600/40 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              Connect Directly on WhatsApp From Any Time Zone
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Share your NRO bank interest certificates, AIS PDF, or Indian entity invoice volume. We respond asynchronously across US, UK, UAE, Singapore, and Australian hours with a fixed INR quote—no overseas agency markup.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% digital document sharing via private encrypted folders</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Transparent INR pricing with client sign-off before every filing</span>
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

          {/* Editorial Verification Box */}
          <section className="bg-[#18110C] border border-[#3D2B1F] rounded-2xl p-5 text-xs text-[#C5A880] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <BookOpenCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-[#FAF4EF]">Reviewed by Taxoras Compliance Research Desk (New Delhi)</p>
                <p>
                  Statutory references verified against{" "}
                  <a href="https://www.incometax.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">incometax.gov.in</a>,{" "}
                  <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">gst.gov.in</a>, and{" "}
                  <a href="https://www.cbic.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">cbic.gov.in</a>. Educational guidance only—see our{" "}
                  <Link href="/editorial-policy" className="text-amber-300 underline">Editorial Policy</Link> and{" "}
                  <Link href="/disclaimer" className="text-amber-300 underline">Disclaimer</Link>.
                </p>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="space-y-4 pt-4 border-t border-[#3D2B1F]">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-400" />
              Frequently Asked Questions (NRI Tax, Export LUT &amp; Remote Books)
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
