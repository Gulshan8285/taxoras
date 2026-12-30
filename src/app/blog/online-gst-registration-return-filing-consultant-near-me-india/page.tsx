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
  MapPin,
  BookOpenCheck,
  AlertTriangle,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Online GST Registration & Filing Consultant Near You (₹499+ | 2027)",
  description:
    "Searching for a GST registration office or GST return filing consultant near me? Complete 2027 guide to online Form REG-01 registration (₹699, govt fee ₹0), biometric GSK rules, documents & ₹499/mo filing across India.",
  keywords: [
    "gst return filing services near me",
    "gst filing near me",
    "gst return filing near me",
    "gst consultant near me",
    "gst registration near me",
    "gst apply near me",
    "gst registration office near me",
    "gst filing office near me",
    "gst registration documents india",
    "gst registration consultant",
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/online-gst-registration-return-filing-consultant-near-me-india",
  },
  openGraph: {
    title: "Online GST Registration & Return Filing Consultant Near You in India (₹699 Reg | ₹499/mo Filing) | Taxoras",
    description:
      "Skip physical office visits: get new GST registration at ₹699 (govt fee ₹0) and monthly GSTR-1, GSTR-3B & 100% 2B matching from ₹499/mo anywhere in India.",
    url: "https://www.taxoras.online/blog/online-gst-registration-return-filing-consultant-near-me-india",
    type: "article",
    publishedTime: "2026-12-19T09:00:00+05:30",
    modifiedTime: "2026-12-30T10:00:00+05:30",
    authors: ["Taxoras Compliance Research Desk"],
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "Online GST Registration and Filing Consultant India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online GST Registration (₹699) & Monthly Filing (₹499/mo) India",
    description: "Documents, biometric GSK rules, REG-03 clarification tips & transparent online fees across every PIN code.",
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
        "text": "For 90%+ of routine applications and all monthly returns, no physical visit is required—everything happens digitally on gst.gov.in via PAN and Aadhaar OTP. The only exception is if GSTN's risk engine flags a new registration application for biometric Aadhaar authentication at a notified GST Suvidha Kendra (GSK) in your state, in which case you book a quick 10-minute slot using the TRN link."
      }
    },
    {
      "@type": "Question",
      "name": "What is the official government fee vs consultant fee for GST registration in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The statutory Government of India portal fee on gst.gov.in for Form GST REG-01 is ₹0. Local offline offices typically charge ₹2,000–₹4,500 for documentation and filing. Taxoras charges a flat ₹699 for Sole Proprietorship GST Registration (including address proof/NOC check and REG-03 clarification support) and ₹499/month for active GSTR-1 + GSTR-3B + 100% GSTR-2B matching."
      }
    },
    {
      "@type": "Question",
      "name": "What documents are mandatory to get a GST number approved without REG-03 rejection?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For a Sole Proprietorship, prepare: (1) Proprietor PAN & Aadhaar linked to an active mobile number, (2) Clear passport-size photograph, (3) Principal place of business proof—latest electricity bill or municipal property tax receipt (under 2 months old) plus a stamped Rent Agreement (if rented) or signed Owner NOC (if family-owned), and (4) Cancelled cheque or bank passbook/statement copy (can also be added within 30 days post-approval under Rule 10A)."
      }
    },
    {
      "@type": "Question",
      "name": "Can I register for GST using my residential home address as a freelancer or online seller?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Freelancers, consultants, and e-commerce sellers can legally register using a residential property as their Principal Place of Business, provided you upload the latest utility bill in the property owner's name along with a properly drafted Consent Letter (NOC) or Rent Agreement matching the exact PIN code and electricity meter address."
      }
    },
    {
      "@type": "Question",
      "name": "How many days does it take to receive a GSTIN after filing Form REG-01?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "When Aadhaar authentication succeeds smoothly and address documents have zero discrepancies, GST officers typically approve applications within 7 working days. If the jurisdictional officer raises a Form GST REG-03 clarification notice or schedules physical premises verification (Rule 25), approval can take up to 30 days."
      }
    },
    {
      "@type": "Question",
      "name": "Why do so many DIY GST applications get rejected with Form GST REG-03 notices?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The top four rejection triggers we see are: (1) blurry or outdated electricity bills (>60 days old), (2) mismatch between the landlord's name on the electricity bill and the person who signed the NOC/Rent Agreement, (3) missing latitude/longitude map pin or incomplete floor/flat number, and (4) selecting wrong HSN/SAC business activity codes."
      }
    },
    {
      "@type": "Question",
      "name": "Is a local consultant in my same city better than an online GST consultant?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Because GSTN is a single unified national portal (gst.gov.in) across all 28 States and 8 Union Territories, filings, notices, and GSTR-2B reconciliations are identical whether your specialist sits 2 km away or in New Delhi. An online desk saves travel time, offers written WhatsApp/email audit trails, and usually cuts monthly fees by 50%–70%."
      }
    },
    {
      "@type": "Question",
      "name": "What must I do immediately after my new GST number (REG-06) is approved?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Complete three steps immediately: (1) Add your business bank account under Rule 10A within 30 days (or before your first GSTR-1, whichever is earlier—otherwise your GSTIN gets auto-suspended), (2) display your GSTIN on your shop signboard and invoice header, and (3) file your monthly or QRMP returns on time—even if sales are zero (Nil return)."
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
        "headline": "Searching for a GST Registration or Return Filing Consultant Near You? Online Process, Documents & Fees (2027)",
        "description":
          "Compare local offline GST offices vs 100% online GST registration (₹699) and monthly GSTR-1, GSTR-3B & GSTR-2B filing (₹499/mo), plus Rule 10A & REG-03 checklists.",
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
    "Hello Taxoras, I want to apply for GST Registration (₹699) / Monthly GST Return Filing (₹499/mo). Please share the document checklist."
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
                9 min read • Updated Dec 2026
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-4">
              Searching for a &quot;GST Registration or Filing Consultant Near Me&quot;? Online Process, Documents &amp; Fees (2027)
            </h1>
            <p className="text-sm sm:text-base text-[#D4A373] leading-relaxed">
              Most small shopkeepers, Amazon/Flipkart sellers, and new freelancers type &quot;GST office near me&quot; assuming they must visit a local tax counter with photocopies. In reality, GSTN is 100% digital across India—and knowing the exact document rules prevents 90% of Form REG-03 rejections.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          {/* Quick Direct Answer */}
          <section className="bg-[#1C140E] border-2 border-amber-600/40 rounded-2xl p-6 sm:p-7 shadow-lg space-y-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <h2 className="text-base sm:text-lg font-bold text-amber-300">
                Quick Answer: Offline Local Office vs Online Dedicated GST Desk
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#FAF4EF]/90 leading-relaxed">
              Every GSTIN registration (<strong>Form GST REG-01</strong>) and monthly return (<strong>GSTR-1 &amp; GSTR-3B</strong>) in India is submitted on the unified national portal <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">gst.gov.in</a> via Aadhaar/mobile OTP. Working with an online desk like <strong>Taxoras Advisory &amp; Compliance</strong> gives you fixed transparent pricing—<strong>₹699 for new GST Registration</strong> (govt fee ₹0), <strong>₹499/month for active GSTR-1 + 3B + 2B matching</strong>, and <strong>₹299/month for Nil GST returns</strong>—from any city or town in India.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={whatsappRegUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg">
                <span>Start on WhatsApp (+91 88103 81949)</span>
              </a>
              <Link href="/services/gst-return-filing" className="inline-flex items-center justify-center gap-2 bg-[#140F0B] hover:bg-[#241912] text-amber-300 font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl border border-amber-500/40">
                <span>GST Return Filing (₹499/mo)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/services/gst-registration" className="inline-flex items-center justify-center gap-2 bg-[#140F0B] hover:bg-[#241912] text-[#FAF4EF] font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl border border-[#3D2B1F]">
                <span>New GST Registration (₹699)</span>
              </Link>
            </div>
          </section>

          {/* Section 1: Fee Comparison */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              1. Honest Cost Comparison: Local Offline Agent vs Taxoras Online Desk (2027)
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#3D2B1F]">
              <table className="w-full text-left text-xs sm:text-sm text-[#FAF4EF]">
                <thead className="bg-[#241912] text-amber-300 uppercase text-[11px] font-bold border-b border-[#3D2B1F]">
                  <tr>
                    <th className="p-3 sm:p-4">Service / Requirement</th>
                    <th className="p-3 sm:p-4">Typical Local Offline Office</th>
                    <th className="p-3 sm:p-4">Taxoras 2027 Online Desk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E1F16] bg-[#18110C]">
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">New GST Registration (Proprietor)</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">₹2,000 – ₹4,500 + physical visits</td>
                    <td className="p-3 sm:p-4 text-emerald-400 font-bold">₹699 Fixed (Govt Fee ₹0)</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Monthly GSTR-1 + 3B + 2B Matching</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">₹1,500 – ₹3,500 / month</td>
                    <td className="p-3 sm:p-4 text-emerald-400 font-bold">From ₹499 / month (All-Inclusive)</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Nil GST Return Filing</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">₹500 – ₹1,000 / month</td>
                    <td className="p-3 sm:p-4 text-emerald-400 font-bold">₹299 / month</td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-amber-200">Invoice Sharing &amp; ARN Proof</td>
                    <td className="p-3 sm:p-4 text-[#C5A880]">Carry physical bill files every month</td>
                    <td className="p-3 sm:p-4 text-emerald-300 font-semibold">Share PDF/Excel online • Same-Day ARN</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 2: Step-by-Step REG-01 Approval Checklist */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF]">
              2. How Online GST Registration Actually Works (Step-by-Step Without REG-03 Delays)
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Over the past two years, state GST officers have tightened address scrutiny sharply to curb bogus registrations. A clean file gets approved in ~7 working days; a sloppy scan triggers a Form GST REG-03 query or outright rejection. Follow this exact checklist:
            </p>
            <div className="bg-[#1C140E] border border-[#3D2B1F] rounded-2xl p-5 sm:p-6 space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-bold text-emerald-300">
                <FileText className="w-4 h-4" />
                <span>5-Step Online GST Registration Checklist (Form GST REG-01)</span>
              </div>
              <ol className="list-decimal pl-5 space-y-2 text-[#FAF4EF]/90">
                <li><strong>TRN Generation (Part A):</strong> Validate legal name (exact PAN match), mobile number, and email OTP on <code className="text-amber-300">gst.gov.in</code> to generate your 15-digit Temporary Reference Number (TRN).</li>
                <li><strong>Address Proof Alignment (Most Important Step):</strong> Upload a crisp utility bill (electricity/water/property tax under 60 days old). If rented, ensure the landlord&apos;s name on the Rent Agreement matches the electricity bill letter-for-letter. If operating from a parent&apos;s or spouse&apos;s property, attach a signed Consent Letter (NOC) plus their ID proof.</li>
                <li><strong>Correct HSN/SAC &amp; State Ward Mapping:</strong> Pick up to 5 primary HSN/SAC codes accurately and confirm the exact State Jurisdiction / Circle / Range based on your PIN code.</li>
                <li><strong>Aadhaar Authentication (or Biometric GSK Slot):</strong> Complete the Aadhaar OTP authentication link sent to your email immediately after ARN generation. If GSTN&apos;s risk engine selects your application for biometric verification at a nearby GST Suvidha Kendra (GSK), carry original PAN, Aadhaar, and address proof to your scheduled 10-minute appointment.</li>
                <li><strong>Post-Approval Rule 10A Bank Update:</strong> Within 30 days of receiving Form GST REG-06 (or before filing your first GSTR-1), update your current/business bank account details on the portal so your GSTIN is never auto-suspended.</li>
              </ol>
            </div>
            <div className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-950/30 border border-amber-600/30 text-xs text-[#D4A373]">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p>
                <strong>Warning on Cheap &quot;Instant GST&quot; Agents:</strong> Never let an unregistered local broker register your GSTIN using <em>their</em> mobile number or email ID. If you later switch accountants, you will be locked out of OTPs and portal notices. At Taxoras, your own mobile and email stay registered on <code className="text-amber-300">gst.gov.in</code> from Day 1.
              </p>
            </div>
          </section>

          {/* Section 3: City Desks Directory */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF] flex items-center gap-2">
              <MapPin className="w-5 h-5 text-amber-400" />
              3. Select Your City&apos;s Dedicated Online GST Desk
            </h2>
            <p className="text-xs sm:text-sm text-[#D4A373]">
              Explore our state-aligned online GST compliance hubs covering jurisdiction-specific E-Way Bill limits, state commercial tax rules, and local registration checklists:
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
              Get Your GST Registration (₹699) or Monthly Return (₹499) Started Today
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Premises NOC &amp; Rent Agreement pre-check before upload</span>
              </div>
              <div className="flex items-center gap-2 bg-[#160F0A] p-3 rounded-xl border border-[#3D2B1F]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% GSTR-2B matching to prevent DRC-01C mismatch notices</span>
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

          {/* Editorial Verification Box */}
          <section className="bg-[#18110C] border border-[#3D2B1F] rounded-2xl p-5 text-xs text-[#C5A880]">
            <div className="flex items-start gap-3">
              <BookOpenCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-[#FAF4EF]">Reviewed by Taxoras Compliance Research Desk (New Delhi)</p>
                <p>
                  Registration rules, Rule 10A timelines, and biometric verification workflows verified against{" "}
                  <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">gst.gov.in</a> and{" "}
                  <a href="https://www.cbic.gov.in/" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">cbic.gov.in</a>. Read our{" "}
                  <Link href="/editorial-policy" className="text-amber-300 underline">Editorial Policy</Link>.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4 pt-4 border-t border-[#3D2B1F]">
            <h2 className="text-xl sm:text-2xl font-bold text-[#FAF4EF] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-400" />
              Frequently Asked Questions (Online GST Consultant &amp; Registration)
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
