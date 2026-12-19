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
  MapPin
} from "lucide-react";

export const metadata: Metadata = {
  title: "Online GST Registration & Filing Consultant Near You (₹799+)",
  description:
    "Searching for a GST registration office, GST maker, or GST return filing consultant near me? Get 100% online GSTIN registration (₹999) & monthly GSTR-1/3B/2B filing (₹799/mo) across India.",
  keywords: [
    "gst return filing services near me",
    "gst filing near me",
    "gst return filing near me",
    "gst consultant near me",
    "gst registration near me",
    "gst apply near me",
    "gst registration office near me",
    "gst filing office near me",
    "gst maker near me",
    "gst registration consultant"
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/online-gst-registration-return-filing-consultant-near-me-india",
  },
  openGraph: {
    title: "Online GST Registration & Return Filing Consultant Near You in India (₹799/mo) | Taxoras",
    description:
      "Skip physical office visits: get new GST registration at ₹999 (govt fee ₹0) and monthly GSTR-1, GSTR-3B & 100% 2B matching from ₹799/mo on WhatsApp anywhere in India.",
    url: "https://www.taxoras.online/blog/online-gst-registration-return-filing-consultant-near-me-india",
    type: "article",
    publishedTime: "2026-12-19T09:00:00+05:30",
    modifiedTime: "2026-12-19T10:00:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "Online GST Registration and Filing Consultant India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online GST Registration & Filing Consultant India (₹799/mo)",
    description: "New GSTIN ₹999 & monthly GST filing ₹799/mo — 100% digital across every PIN code in India.",
    images: ["https://www.taxoras.online/opengraph-image"],
  },
};

export default function OnlineGstConsultantNearMeGuidePage() {
  const articleUrl = "https://www.taxoras.online/blog/online-gst-registration-return-filing-consultant-near-me-india";

  const FAQS = [
    {
      "@type": "Question",
      "name": "Do I need to visit a physical GST office near me to apply for GST registration or file returns?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. GST registration (Form GST REG-01) and monthly/quarterly return filings (GSTR-1, GSTR-3B, CMP-08) are 100% online across all 28 States and 8 Union Territories on gst.gov.in. Unless your state ward specifically flags an application for biometric Aadhaar verification at a notified GSK center, the entire process is completed from your phone or laptop via OTP."
      }
    },
    {
      "@type": "Question",
      "name": "What are the charges of a GST registration and return filing consultant in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "While statutory government portal fees on gst.gov.in are ₹0, local offline offices typically charge ₹2,000–₹5,000 for registration and ₹1,500–₹3,500/month for filing. Taxoras offers fixed assisted GST Registration at ₹999 (Sole Proprietorship) and monthly GSTR-1 + GSTR-3B + 100% GSTR-2B matching from ₹799/month."
      }
    },
    {
      "@type": "Question",
      "name": "What documents are needed to apply for a new GST number online today?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For a Sole Proprietorship, you need: (1) Proprietor PAN & Aadhaar linked to mobile, (2) Passport photo, (3) Business address proof (latest electricity bill/property tax receipt + Rent Agreement or Owner NOC), and (4) Bank proof (cancelled cheque or first page of statement)."
      }
    },
    {
      "@type": "Question",
      "name": "How fast does Taxoras initiate GST registration or monthly return filing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Document verification and TRN / draft preparation start within 24 to 48 hours via WhatsApp (+91 88103 81949), serving traders, e-commerce sellers, freelancers, and startups in every city and town across India."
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
        "headline": "Looking for a GST Registration or Return Filing Consultant Near You? Online Process & Fees (2026)",
        "description":
          "Compare local offline GST offices vs 100% online GST registration (₹999) and monthly GSTR-1, GSTR-3B & GSTR-2B filing (₹799/mo) across all Indian cities.",
        "image": "https://www.taxoras.online/opengraph-image",
        "datePublished": "2026-12-19T09:00:00+05:30",
        "dateModified": "2026-12-19T10:00:00+05:30",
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
          { "@type": "ListItem", "position": 3, "name": "Online GST Consultant Near You", "item": articleUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${articleUrl}#faq`,
        "mainEntity": FAQS
      }
    ]
  };

  const whatsappRegUrl = `https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
    "Hello Taxoras, I want to apply for GST Registration (₹999) / Monthly GST Return Filing (₹799/mo). Please share the document checklist."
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
              <span className="text-[#FAF4EF] font-medium">Online GST Consultant Across India</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                24–48h Digital Onboarding • Every PIN Code in India
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2A1E15] border border-[#3D2B1F] text-xs text-[#C5A880]">
                <Clock className="w-3 h-3" />
                7 min read
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              Searching for a &quot;GST Registration or Filing Consultant Near Me&quot;? Why 100% Online Filing Saves 50%+ Fees (2026)
            </h1>
            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              Whether you operate a shop, startup, agency, or Amazon/Flipkart store in any Indian city, you no longer need to carry paper files to a local GST office. Compare exact fees, documents, and 24–48h online WhatsApp onboarding.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          {/* AI Direct Answer */}
          <section className="bg-[#1C140E] border-2 border-amber-600/40 rounded-2xl p-6 sm:p-7 shadow-lg space-y-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <h2 className="text-base sm:text-lg font-bold text-amber-300">
                Quick Answer: Offline Local Office vs Online Dedicated GST Desk
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#FAF4EF]/90 leading-relaxed">
              Every GSTIN application (<strong>REG-01</strong>) and monthly return (<strong>GSTR-1 &amp; GSTR-3B</strong>) in India is processed digitally on <code className="text-amber-300">gst.gov.in</code> via Aadhaar/mobile OTP. Hiring an online compliance desk like <strong>Taxoras Advisory &amp; Compliance</strong> gives you a dedicated specialist on WhatsApp (+91 88103 81949) at <strong>₹999 fixed for new GST Registration</strong> (govt fee ₹0) and <strong>₹799/month for GSTR-1 + GSTR-3B + 100% GSTR-2B matching</strong> — without commuting or hidden add-ons.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={whatsappRegUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg">
                <span>Start on WhatsApp (+91 88103 81949)</span>
              </a>
              <Link href="/services/gst-return-filing" className="inline-flex items-center justify-center gap-2 bg-[#140F0B] hover:bg-[#241912] text-amber-300 font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl border border-amber-500/40">
                <span>GST Return Filing (₹799/mo)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/services/gst-registration" className="inline-flex items-center justify-center gap-2 bg-[#140F0B] hover:bg-[#241912] text-[#FAF4EF] font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl border border-[#3D2B1F]">
                <span>New GST Registration (₹999)</span>
              </Link>
            </div>
          </section>

          {/* Comparison Table */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              1. Fee &amp; Speed Comparison: Local Offline Agent vs Taxoras Online Desk
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#3D2B1F]">
              <table className="w-full text-left text-xs sm:text-sm text-[#FAF4EF]">
                <thead className="bg-[#241912] text-amber-300 uppercase text-[11px] font-bold border-b border-[#3D2B1F]">
                  <tr>
                    <th className="p-3 sm:p-4">Service / Requirement</th>
                    <th className="p-3 sm:p-4">Typical Local Offline Office</th>
                    <th className="p-3 sm:p-4">Taxoras Online Desk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E1F16] bg-[#18110C]">
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">New GST Registration (Proprietor)</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">₹2,000 – ₹4,500 + physical visits</td>
                    <td className="p-3 sm:p-4 text-emerald-400 font-bold">₹999 Fixed (Govt Fee ₹0)</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Monthly GSTR-1 + 3B + 2B Matching</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">₹1,500 – ₹3,500 / month</td>
                    <td className="p-3 sm:p-4 text-emerald-400 font-bold">From ₹799 / month (All-Inclusive)</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Nil GST Return Filing</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">₹500 – ₹1,000 / month</td>
                    <td className="p-3 sm:p-4 text-emerald-400 font-bold">₹499 / month</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Invoice Sharing &amp; ARN Proof</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Drop physical folders every month</td>
                    <td className="p-3 sm:p-4 text-emerald-300 font-semibold">Share PDF/Excel on WhatsApp • Same-Day ARN</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* City Desks Directory */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF] flex items-center gap-2">
              <MapPin className="w-5 h-5 text-amber-400" />
              2. Select Your City&apos;s Dedicated Online GST Desk
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373]">
              Direct regional compliance desks aligned with your state commercial tax jurisdiction (including Delhi NCR, Mumbai, Bengaluru, Kolkata &amp; Barrackpore, Lucknow, Jaipur, Ahmedabad, Chennai, Gurgaon, Noida, Pune &amp; Hyderabad):
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 text-xs">
              {[
                { name: "Delhi NCR GST Desk", href: "/locations/delhi/gst-return-filing" },
                { name: "Mumbai GST Desk", href: "/locations/mumbai/gst-return-filing" },
                { name: "Bengaluru GST Desk", href: "/locations/bengaluru/gst-return-filing" },
                { name: "Gurugram GST Desk", href: "/locations/gurugram/gst-return-filing" },
                { name: "Noida GST Desk", href: "/locations/noida/gst-return-filing" },
                { name: "Kolkata & WB Desk", href: "/locations/kolkata/gst-return-filing" },
                { name: "Lucknow GST Desk", href: "/locations/lucknow/gst-return-filing" },
                { name: "Jaipur GST Desk", href: "/locations/jaipur/gst-return-filing" },
                { name: "Ahmedabad GST Desk", href: "/locations/ahmedabad/gst-return-filing" },
                { name: "Chennai GST Desk", href: "/locations/chennai/gst-return-filing" },
                { name: "Pune GST Desk", href: "/locations/pune/gst-return-filing" },
                { name: "Hyderabad GST Desk", href: "/locations/hyderabad/gst-return-filing" },
              ].map((city) => (
                <Link key={city.href} href={city.href} className="p-3 rounded-xl bg-[#1C140E] border border-[#3D2B1F] hover:border-amber-500 text-[#FAF4EF] hover:text-amber-300 font-semibold flex items-center justify-between">
                  <span>{city.name}</span>
                  <ArrowRight className="w-3 h-3 shrink-0 text-amber-400" />
                </Link>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-[#201610] via-[#2A1D15] to-[#201610] border border-amber-600/40 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              Get Your GST Registration or Monthly Return Started Today
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Premises NOC &amp; Rent Agreement format check included</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% GSTR-2B purchase matching to prevent DRC-01C notices</span>
              </div>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a href={whatsappRegUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg">
                <span>Chat on WhatsApp (+91 88103 81949)</span>
              </a>
              <a href={siteConfig.links.phoneUrl} className="inline-flex items-center justify-center gap-2 bg-[#18110C] hover:bg-[#241912] text-[#FAF4EF] font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-[#3D2B1F]">
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call Helpline</span>
              </a>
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
