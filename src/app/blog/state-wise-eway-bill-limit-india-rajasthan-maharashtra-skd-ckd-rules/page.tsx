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
  title: "State-Wise E-Way Bill Limit 2027: Maharashtra, Rajasthan & SKD/CKD",
  description:
    "2027 State-wise E-Way Bill threshold limit guide in India: Maharashtra ₹1 Lakh, Rajasthan ₹1L/₹2L, Delhi ₹1L, ₹50,000 interstate rule, validity calculation, Rule 55(5) SKD/CKD multi-vehicle dispatch & Section 129 penalty prevention.",
  keywords: [
    "e way bill limit in maharashtra",
    "eway bill limit in rajasthan",
    "skd ckd in eway bill",
    "waybill limit",
    "eway bill rules 2027",
    "state wise e way bill threshold limit india",
    "eway bill validity per km",
    "section 129 penalty eway bill",
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/state-wise-eway-bill-limit-india-rajasthan-maharashtra-skd-ckd-rules",
  },
  openGraph: {
    title: "State-Wise E-Way Bill Limit in India (2027): Maharashtra, Rajasthan, Validity & SKD/CKD Rules | Taxoras",
    description:
      "Check intrastate & interstate E-Way Bill threshold limits across Maharashtra (₹1L), Rajasthan (₹1L/₹2L), Delhi, Gujarat, Tamil Nadu, WB, plus Rule 55(5) SKD/CKD worked example.",
    url: "https://www.taxoras.online/blog/state-wise-eway-bill-limit-india-rajasthan-maharashtra-skd-ckd-rules",
    type: "article",
    publishedTime: "2026-12-19T09:00:00+05:30",
    modifiedTime: "2026-12-30T10:00:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "State-Wise E-Way Bill Threshold Limits India 2027" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "State-Wise E-Way Bill Limits 2027 & SKD/CKD Rules",
    description: "Maharashtra ₹1L, Rajasthan ₹1L/₹2L, interstate ₹50k, distance validity & SKD/CKD rules.",
    images: ["https://www.taxoras.online/opengraph-image"],
  },
};

export default function StateWiseEwayBillSkdCkdGuidePage() {
  const articleUrl = "https://www.taxoras.online/blog/state-wise-eway-bill-limit-india-rajasthan-maharashtra-skd-ckd-rules";

  const FAQS = [
    {
      "@type": "Question",
      "name": "What is the E-Way Bill limit in Maharashtra for intra-state and inter-state transport?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Within Maharashtra (intra-state movement such as Mumbai to Pune, Thane, Nashik, or Nagpur), an E-Way Bill is mandatory when the consignment value exceeds ₹1,00,000 (₹1 Lakh). Whenever goods cross Maharashtra's border into another state (inter-state), the uniform national threshold of ₹50,000 applies immediately."
      }
    },
    {
      "@type": "Question",
      "name": "What is the E-Way Bill limit in Rajasthan for inter-city vs intra-city dispatches?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Rajasthan operates a two-tier intra-state threshold: ₹1,00,000 (₹1 Lakh) for movement between two different cities or districts inside Rajasthan, and ₹2,00,000 (₹2 Lakhs) for intra-city movement within the same municipal limit—except specified sensitive goods such as tobacco, pan masala, wood, and iron/steel where stricter rules apply. Inter-state dispatches remain at ₹50,000."
      }
    },
    {
      "@type": "Question",
      "name": "Does the ₹50,000 or ₹1,00,000 consignment value include GST?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Under Explanation 2 to CGST Rule 138(1), 'consignment value' means the invoice value declared under Section 15 inclusive of CGST, SGST, IGST, and Cess charged on the invoice, while excluding the value of exempt goods if the same invoice contains both taxable and exempt items."
      }
    },
    {
      "@type": "Question",
      "name": "What does SKD / CKD mean in E-Way Bill generation under CGST Rule 55(5)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "SKD (Semi-Knocked Down) and CKD (Completely Knocked Down) cover oversized machinery, solar plants, boilers, cranes, or industrial structures shipped disassembled across multiple trucks against a single main tax invoice. Under Rule 55(5), the supplier issues the full tax invoice before the first truck moves, issues separate Delivery Challans for each truck load, generates separate E-Way Bills under Sub-Supply Type 'SKD/CKD/Lots', sends certified invoice copies with each load, and sends the original invoice with the final truck."
      }
    },
    {
      "@type": "Question",
      "name": "How is E-Way Bill validity calculated based on distance in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For regular cargo, an E-Way Bill is valid for 1 day for up to 200 km, plus 1 additional day for every extra 200 km (or part thereof). For Over-Dimensional Cargo (ODC) or multimodal shipments involving at least one leg by ship, validity is 1 day for up to 20 km plus 1 day for every extra 20 km. Validity always expires at midnight of the relevant day."
      }
    },
    {
      "@type": "Question",
      "name": "Can an expired E-Way Bill be extended if a truck breaks down on the highway?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, but strictly within the permitted window: you can extend validity on ewaybillgst.gov.in either up to 8 hours BEFORE expiry or within 8 hours AFTER expiry by updating the current location, remaining distance, and reason (such as vehicle breakdown or transshipment). Once 8 hours pass after expiry, the portal locks extension."
      }
    },
    {
      "@type": "Question",
      "name": "Why is my E-Way Bill generation blocked on ewaybillgst.gov.in?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Under CGST Rule 138E, GSTN automatically blocks outward E-Way Bill generation if a regular taxpayer fails to file GSTR-3B or GSTR-1 for two consecutive tax periods (or two consecutive quarters for Composition CMP-08 filers). Filing the pending returns immediately unlocks E-Way Bill generation—or you can manually click 'Update Block Status' on the E-Way Bill portal."
      }
    },
    {
      "@type": "Question",
      "name": "What is the penalty under Section 129 if a vehicle is caught without a valid E-Way Bill?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Following Finance Act amendments to Section 129 of the CGST Act, if goods are detained in transit without a valid E-Way Bill or tax invoice and the owner comes forward, the penalty is 200% of the tax payable on the goods (or 2% of value for exempt goods, capped at ₹25,000). If the owner does not come forward, penalty jumps to 50% of the value of goods or 200% of tax payable, whichever is higher."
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
        "headline": "State-Wise E-Way Bill Threshold Limits in India (2027): Maharashtra, Rajasthan, Validity & SKD/CKD Rules",
        "description":
          "Complete state-wise intrastate and interstate E-Way Bill threshold table, worked consignment-value and distance-validity examples, Rule 55(5) SKD/CKD workflow, and Section 129 penalty rules.",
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
          { "@type": "ListItem", "position": 3, "name": "State-Wise E-Way Bill Limits & SKD/CKD", "item": articleUrl }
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
    "Hello Taxoras, I need help with monthly GST return filing (₹499/mo), E-Way Bill vs GSTR-1 reconciliation, or unblocking E-Way Bill generation."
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
              <span className="text-[#FAF4EF] font-medium">State-Wise E-Way Bill Limits &amp; SKD/CKD</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-600/40 text-amber-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                CGST Rule 138 &amp; Rule 55(5) Logistics Guide
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2A1E15] border border-[#3D2B1F] text-xs text-[#C5A880]">
                <Clock className="w-3 h-3" />
                9 min read • Updated Dec 2026
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              State-Wise E-Way Bill Threshold Limits in India (2027): Maharashtra, Rajasthan, Validity &amp; SKD/CKD Rules
            </h1>
            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              One missing E-Way Bill or one expired Part-B vehicle update on a highway checkpoint can trigger a 200% tax penalty under Section 129. Use this updated state-by-state threshold chart, consignment-value check, and SKD/CKD dispatch checklist before any truck leaves your warehouse.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          {/* State-Wise Table */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              1. State-Wise Intra-State vs Inter-State E-Way Bill Limit Table (2027)
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              While inter-state dispatches across every state in India follow the uniform <strong>₹50,000</strong> CGST Rule 138 threshold, individual state governments notify higher intra-state limits for local movement inside their borders:
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#3D2B1F]">
              <table className="w-full text-left text-xs sm:text-sm text-[#FAF4EF]">
                <thead className="bg-[#241912] text-amber-300 uppercase text-[11px] font-bold border-b border-[#3D2B1F]">
                  <tr>
                    <th className="p-3 sm:p-4">State / Union Territory</th>
                    <th className="p-3 sm:p-4">Intra-State Limit</th>
                    <th className="p-3 sm:p-4">Inter-State Limit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E1F16] bg-[#18110C]">
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Maharashtra (Mumbai, Pune, Thane, Nagpur)</td>
                    <td className="p-3 sm:p-4 text-emerald-300 font-bold">₹1,00,000 (₹1 Lakh)</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">₹50,000</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Rajasthan (Jaipur, Jodhpur, Udaipur, Kota)</td>
                    <td className="p-3 sm:p-4 text-emerald-300 font-bold">₹1,00,000 (Inter-City) / ₹2,00,000 (Intra-City*)</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">₹50,000</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Delhi NCT, Bihar, Tamil Nadu, Madhya Pradesh</td>
                    <td className="p-3 sm:p-4 text-emerald-300 font-bold">₹1,00,000 (₹1 Lakh)</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">₹50,000</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">West Bengal (Kolkata, Howrah, Siliguri)</td>
                    <td className="p-3 sm:p-4 text-emerald-300 font-bold">₹1,00,000 (Intra-State, except specified goods)</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">₹50,000</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Gujarat (Ahmedabad, Surat, Rajkot, Vadodara)</td>
                    <td className="p-3 sm:p-4 text-emerald-300 font-bold">₹50,000 (Intra-city exempt; inter-city taxable goods ₹50k)</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">₹50,000</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Karnataka, UP, Haryana, Telangana, Punjab, Kerala</td>
                    <td className="p-3 sm:p-4 text-emerald-300 font-bold">₹50,000</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">₹50,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#C5A880]">
              *Note: Always confirm commodity-specific exclusions on <a href="https://ewaybillgst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">ewaybillgst.gov.in</a>—for example, Rajasthan&apos;s ₹2 Lakh intra-city relaxation does not cover tobacco, pan masala, wood, or iron &amp; steel, and inter-state job-work or handicraft shipments require an E-Way Bill even below ₹50,000.
            </p>
          </section>

          {/* Section 2: Consignment Value Trap & Validity Math */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              2. Two Mistakes That Get Trucks Detained: Consignment Value &amp; Validity Clock
            </h2>
            <div className="bg-[#1C140E] border border-[#3D2B1F] rounded-2xl p-5 sm:p-6 space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-bold text-emerald-300">
                <FileText className="w-4 h-4" />
                <span>Worked Example: Why a ₹45,000 Invoice Still Needs an E-Way Bill</span>
              </div>
              <p className="text-[#FAF4EF]/90 leading-relaxed">
                Suppose a Noida distributor sends electrical switchgear worth <strong>₹45,000 taxable value</strong> to a buyer in Gurugram (inter-state) at <strong>18% IGST</strong>. Many dispatch clerks look at ₹45,000 and skip the E-Way Bill. However, under CGST Rule 138(1), consignment value <em>includes GST</em>: ₹45,000 + ₹8,100 IGST = <strong>₹53,100</strong>, which exceeds ₹50,000! If intercepted on the expressway, the penalty under Section 129 is 200% of ₹8,100 = <strong>₹16,200</strong>.
              </p>
              <p className="text-[#C5A880] leading-relaxed">
                <strong>Distance Validity Check:</strong> An E-Way Bill generated at 2:00 PM on 10 March for a 520 km trip (e.g., Delhi to Lucknow) gets <strong>3 full days</strong> (200 km + 200 km + 120 km part) counted from midnight of 10 March—meaning it stays valid until <strong>11:59 PM on 13 March</strong>. If the truck breaks down on 13 March evening, update the vehicle/extend validity within 8 hours before or after midnight on <code className="text-amber-300">ewaybillgst.gov.in</code>.
              </p>
            </div>
          </section>

          {/* Section 3: SKD / CKD Rule 55(5) */}
          <section className="bg-[#1C140E] border border-amber-500/40 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-amber-300 font-bold text-base sm:text-lg">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <h2>3. SKD / CKD in E-Way Bill Explained (CGST Rule 55(5) Multi-Truck Dispatch)</h2>
            </div>
            <p className="text-xs sm:text-sm text-[#FAF4EF]/90 leading-relaxed">
              When engineering firms or factories dispatch heavy machinery, solar mounting structures, boilers, or industrial cranes in <strong>Semi-Knocked Down (SKD)</strong> or <strong>Completely Knocked Down (CKD)</strong> condition across 3 or 4 trucks against a single purchase order:
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-[#D4A373]">
              <li><strong>Issue the Full Tax Invoice First:</strong> Raise one complete Tax Invoice for the entire machine (say ₹24,00,000 + 18% GST) <em>before</em> the first truck leaves the factory gate.</li>
              <li><strong>Issue Separate Delivery Challans per Vehicle:</strong> Prepare Delivery Challan #1, #2, and #3 under Rule 55 listing the exact sub-assemblies loaded on each truck and cross-referencing the main Tax Invoice number.</li>
              <li><strong>Select &quot;SKD/CKD/Lots&quot; on the Portal:</strong> On <a href="https://ewaybillgst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">ewaybillgst.gov.in</a>, choose Supply Type <em>Outward</em> and Sub-Supply Type <strong>&quot;SKD/CKD/Lots&quot;</strong>, then generate one E-Way Bill per truck matching its Delivery Challan value.</li>
              <li><strong>Carry Certified Copies + Final Original:</strong> Send a duly certified copy of the main Tax Invoice + Delivery Challan + E-Way Bill with Trucks #1 and #2, and send the <strong>original Tax Invoice</strong> with the final Truck #3.</li>
            </ol>
            <div className="flex items-start gap-2 pt-2 text-xs text-[#C5A880]">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span><strong>2026–27 Compliance Check:</strong> E-Way Bills for B2B taxable invoices above the e-invoicing turnover limit (₹5 Crore) must be generated using the IRN from the Invoice Registration Portal, and you should reconcile monthly E-Way Bill registers against GSTR-1 Table 4A so automated DRC-01B notices never trigger.</span>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-[#201610] via-[#2A1D15] to-[#201610] border border-amber-600/40 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              Keep E-Way Bills &amp; Monthly GSTR-1 100% Reconciled (From ₹499/Month)
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Never let two missed returns trigger a Rule 138E E-Way Bill block that halts your trucks. Our monthly GST compliance desk (₹499/mo active | ₹299/mo Nil) keeps GSTR-1, GSTR-3B, GSTR-2B, and E-Way Bill totals aligned every single month.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Monthly E-Way Bill vs GSTR-1 outward sales check</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Prevents Rule 138E E-Way Bill blocking &amp; late fees</span>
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
              <Link href="/services/gst-return-filing" className="inline-flex items-center justify-center gap-2 bg-[#18110C] hover:bg-[#241912] text-amber-300 font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-[#3D2B1F]">
                <span>GST Filing Service</span>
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
                  E-Way Bill thresholds, Rule 55(5), and Section 129 provisions verified against{" "}
                  <a href="https://ewaybillgst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">ewaybillgst.gov.in</a> and{" "}
                  <a href="https://www.cbic.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">cbic.gov.in</a>. Read our{" "}
                  <Link href="/editorial-policy" className="text-amber-300 underline">Editorial Policy</Link>.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4 pt-4 border-t border-[#3D2B1F]">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-400" />
              Frequently Asked Questions (State E-Way Bill Limits &amp; SKD/CKD)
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
