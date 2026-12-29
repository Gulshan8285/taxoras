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
  Sparkles
} from "lucide-react";

export const metadata: Metadata = {
  title: "State-Wise E-Way Bill Limit 2027: Maharashtra, Rajasthan & SKD/CKD",
  description:
    "2026 State-wise E-Way Bill threshold limit table in India: Maharashtra ₹1 Lakh, Rajasthan ₹1L/₹2L, Delhi ₹1L, ₹50,000 interstate rule & SKD/CKD multi-vehicle rules.",
  keywords: [
    "e way bill limit in maharashtra",
    "eway bill limit in rajasthan",
    "skd ckd in eway bill",
    "waybill limit",
    "eway bill rules",
    "state wise e way bill threshold limit 2026"
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/state-wise-eway-bill-limit-india-rajasthan-maharashtra-skd-ckd-rules",
  },
  openGraph: {
    title: "State-Wise E-Way Bill Limit in India (2027): Maharashtra, Rajasthan & SKD/CKD Rules | Taxoras",
    description:
      "Check intrastate & interstate E-Way Bill threshold limits across Maharashtra (₹1L), Rajasthan (₹1L/₹2L), Delhi, Gujarat, Tamil Nadu, WB & SKD/CKD Rule 55(5) movement.",
    url: "https://www.taxoras.online/blog/state-wise-eway-bill-limit-india-rajasthan-maharashtra-skd-ckd-rules",
    type: "article",
    publishedTime: "2026-12-19T09:00:00+05:30",
    modifiedTime: "2026-12-29T11:30:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "State-Wise E-Way Bill Threshold Limits India 2027" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "State-Wise E-Way Bill Limits 2027 & SKD/CKD Rules",
    description: "Maharashtra ₹1L, Rajasthan ₹1L/₹2L, interstate ₹50k & SKD/CKD delivery challan rules.",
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
        "text": "In Maharashtra, an E-Way Bill is mandatory for intra-state movement of goods (within Maharashtra, e.g., Mumbai to Pune or Nagpur) when the consignment value exceeds ₹1,00,000 (₹1 Lakh). For inter-state movement crossing Maharashtra's border, the standard national threshold of ₹50,000 applies."
      }
    },
    {
      "@type": "Question",
      "name": "What is the E-Way Bill limit in Rajasthan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Rajasthan applies a two-tier intra-state threshold: ₹1,00,000 (₹1 Lakh) for inter-city movement between different districts/cities inside Rajasthan, and ₹2,00,000 (₹2 Lakhs) for intra-city movement within the same municipal limit (excluding tobacco, pan masala, wood, and iron/steel). Inter-state dispatches follow the ₹50,000 limit."
      }
    },
    {
      "@type": "Question",
      "name": "What does SKD / CKD mean in E-Way Bill generation under Rule 55(5)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "SKD (Semi-Knocked Down) and CKD (Completely Knocked Down) refer to large machinery, wind turbines, cranes, or industrial plants transported in multiple disassembled vehicle loads against a single invoice. Under CGST Rule 55(5), the supplier must issue the complete tax invoice BEFORE dispatching the first consignment, issue separate Delivery Challans for each vehicle load referencing the main invoice, and generate a separate E-Way Bill (selecting Sub-Supply Type 'SKD/CKD/Lots') for every vehicle accompanied by a certified copy of the original invoice."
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
        "headline": "State-Wise E-Way Bill Limit in India (2026 Table): Maharashtra ₹1L, Rajasthan ₹1L/₹2L & SKD/CKD Rules",
        "description":
          "Complete state-wise intrastate and interstate E-Way Bill threshold table plus Rule 55(5) SKD/CKD multi-vehicle E-Way Bill procedure.",
        "image": "https://www.taxoras.online/opengraph-image",
        "datePublished": "2026-12-19T09:00:00+05:30",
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
    "Hello Taxoras, I need help with monthly GST return filing, E-Way Bill vs GSTR-1 reconciliation, or Section 129 notice support."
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
                Rule 138 &amp; Rule 55(5) Logistics Compliance
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2A1E15] border border-[#3D2B1F] text-xs text-[#C5A880]">
                <Clock className="w-3 h-3" />
                7 min read
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              State-Wise E-Way Bill Threshold Limits in India (2027): Maharashtra, Rajasthan &amp; SKD/CKD Rules
            </h1>
            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              Avoid 200% Section 129 transit penalties: check exact intra-state E-Way Bill limits across Maharashtra (₹1 Lakh), Rajasthan (₹1L / ₹2L), Delhi, Tamil Nadu, West Bengal, Gujarat, and how to ship SKD/CKD machinery in multiple trucks.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          {/* State-Wise Table */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              1. State-Wise Intra-State vs Inter-State E-Way Bill Limit Table (2027)
            </h2>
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
                    <td className="p-3 sm:p-4 font-bold text-amber-200">West Bengal (Kolkata, Howrah, Barrackpore)</td>
                    <td className="p-3 sm:p-4 text-emerald-300 font-bold">₹50,000 (Standard intra-state rule)</td>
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
          </section>

          {/* SKD / CKD Rule 55(5) */}
          <section className="bg-[#1C140E] border border-amber-500/40 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-amber-300 font-bold text-base sm:text-lg">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <h2>2. SKD / CKD in E-Way Bill Explained (CGST Rule 55(5))</h2>
            </div>
            <p className="text-xs sm:text-sm text-[#FAF4EF]/90 leading-relaxed">
              When transporting heavy machinery, solar plants, boilers, or cranes in <strong>Semi-Knocked Down (SKD)</strong> or <strong>Completely Knocked Down (CKD)</strong> condition across multiple trucks under one contract:
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#D4A373]">
              <li>&bull; <strong>Step 1:</strong> Issue the complete Tax Invoice for the entire equipment <em>before</em> the first truck leaves.</li>
              <li>&bull; <strong>Step 2:</strong> Generate a separate <strong>Delivery Challan</strong> (under Rule 55) for each truck&apos;s parts referencing the main Tax Invoice number.</li>
              <li>&bull; <strong>Step 3:</strong> On <code className="text-amber-300">ewaybillgst.gov.in</code>, select Sub-Supply Type <strong>&quot;SKD/CKD/Lots&quot;</strong> and generate a separate E-Way Bill for each truck based on its Delivery Challan value.</li>
              <li>&bull; <strong>Step 4:</strong> Send a certified copy of the original Tax Invoice + Delivery Challan + E-Way Bill with every vehicle, and send the original Tax Invoice with the final consignment.</li>
            </ul>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-[#201610] via-[#2A1D15] to-[#201610] border border-amber-600/40 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              Keep E-Way Bills &amp; Monthly GSTR-1 100% Reconciled (From ₹799/Month)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Monthly E-Way Bill vs GSTR-1 outward sales reconciliation</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Prevents GSTR-1/E-Way Bill blocking after 2 missed periods</span>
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
