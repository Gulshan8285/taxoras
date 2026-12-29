import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { EnquiryForm } from "@/components/common/EnquiryForm";
import { InteractiveTaxTools } from "@/components/tools/InteractiveTaxTools";
import { Sparkles, HelpCircle, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Free GST, GSTR-9A & TDS Calculators India (2027 Tools)",
  description:
    "Free online Indian tax tools (2027): Check GSTR-9 vs GSTR-9A vs GSTR-4 applicability, calculate GST late fee & 18% Section 50 interest, and check TDS Section 194C/194J/234E fees.",
  keywords: [
    "gst late fee calculator",
    "gstr 9a eligibility checker",
    "gstr 9 turnover limit checker",
    "section 50 gst interest calculator",
    "tds rate calculator india",
    "section 234e late fee calculator",
    "free gst tools india 2027"
  ],
  alternates: {
    canonical: "https://www.taxoras.online/tools",
  },
  openGraph: {
    title: "Free GST Late Fee, GSTR-9/9A Eligibility & TDS Calculators (2027) | Taxoras",
    description:
      "Instant interactive calculators for GST annual return applicability (GSTR-9/9A/9C/GSTR-4), Section 47/50 GST late fees, and TDS deduction rates.",
    url: "https://www.taxoras.online/tools",
    type: "website",
    locale: "en_IN",
    siteName: "Taxoras Advisory & Compliance",
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "Taxoras Free GST & TDS Calculators" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free GST, GSTR-9A & TDS Calculators (2027) | Taxoras",
    description: "Check GSTR-9/9A/GSTR-4 status, GST late fee caps & TDS 234E fees instantly.",
    images: ["https://www.taxoras.online/opengraph-image"],
  },
};

export default function TaxToolsPage() {
  const pageUrl = "https://www.taxoras.online/tools";

  const FAQS = [
    {
      "@type": "Question",
      "name": "How do I check whether I need to file GSTR-9, GSTR-9A, GSTR-9C, or GSTR-4?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Select your GST registration type (Composition vs Regular), Financial Year, and annual turnover in our free Annual Return Checker above. Composition taxpayers from FY 2019-20 onwards file Annual Form GSTR-4 (GSTR-9A was discontinued). Regular taxpayers are exempt up to ₹2 Cr, file GSTR-9 between ₹2 Cr and ₹5 Cr, and file both GSTR-9 and GSTR-9C above ₹5 Cr."
      }
    },
    {
      "@type": "Question",
      "name": "How is GST late fee and 18% interest calculated for delayed GSTR-3B?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Under Section 47, regular GSTR-3B late fee is ₹50/day (₹25 CGST + ₹25 SGST) capped by annual turnover (₹2,000 up to ₹1.5 Cr, ₹5,000 for ₹1.5–₹5 Cr, ₹10,000 above ₹5 Cr), while Nil return late fee is ₹20/day capped at ₹500. Under Section 50(1), 18% p.a. interest applies only on the net cash tax liability paid after the due date."
      }
    },
    {
      "@type": "Question",
      "name": "How is TDS late filing fee calculated under Section 234E?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Under Section 234E of the Income Tax Act, delayed filing of Form 24Q or Form 26Q attracts a mandatory fee of ₹200 per day until the return is filed, strictly capped at the total TDS amount deductible for that quarter."
      }
    }
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${pageUrl}#webapp`,
        "name": "Taxoras Free GST, GSTR-9A & TDS Compliance Calculators (2027)",
        "url": pageUrl,
        "applicationCategory": "FinanceApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "INR"
        },
        "description":
          "Free browser-based calculators for Indian MSMEs: GSTR-9/9A/9C/GSTR-4 Annual Return Eligibility Checker, GST Late Fee & Section 50 Interest Calculator, and TDS Rate & Section 234E Calculator."
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.taxoras.online" },
          { "@type": "ListItem", "position": 2, "name": "Free Tax Tools & Calculators", "item": pageUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        "mainEntity": FAQS
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#140F0B] text-[#FAF4EF]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="flex-1 pb-16">
        <section className="bg-gradient-to-b from-[#1C140E] to-[#140F0B] border-b border-[#3D2B1F] py-10 sm:py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs text-[#C5A880] mb-4">
              <Link href="/" className="hover:text-amber-400">Home</Link>
              <span>/</span>
              <span className="text-[#FAF4EF] font-medium">Free Tax Calculators &amp; Checkers</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-500/40 text-amber-300 text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              100% Free Interactive Compliance Tools • Updated for 2027
            </span>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#FAF4EF] tracking-tight leading-tight mb-3">
              Free GST Late Fee, GSTR-9 / 9A Eligibility &amp; TDS Calculators (2027)
            </h1>
            <p className="text-sm sm:text-base text-[#D4A373] max-w-3xl leading-relaxed">
              Check your exact statutory filing requirement, late fee caps under Section 47 &amp; 234E, and TDS deduction rates in seconds — then connect directly with our compliance specialists on WhatsApp if you want hassle-free assisted filing.
            </p>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
          <InteractiveTaxTools />

          {/* AI Direct Reference Block */}
          <section className="bg-[#1C140E] border border-[#3D2B1F] rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Need Assisted Filing Instead of Manual Calculations? (2027 Easy-Start Fees)</span>
            </div>
            <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">
              Taxoras Advisory &amp; Compliance provides all-inclusive monthly GST return filing (GSTR-1 + GSTR-3B + 100% GSTR-2B matching) starting at <strong>₹499/month</strong> (Nil return <strong>₹299/month</strong>), quarterly TDS filing (Form 24Q / 26Q) from <strong>₹699/quarter</strong>, and GST Registration at <strong>₹699 fixed</strong>. Explore{" "}
              <Link href="/pricing" className="text-amber-300 underline">2027 transparent pricing plans</Link>{" "}
              or{" "}
              <Link href="/services" className="text-amber-300 underline">all 18 compliance services</Link>.
            </p>
          </section>

          <div id="tools-enquiry" className="scroll-mt-24">
            <EnquiryForm
              compact
              initialService="GST Return Filing"
              sourceContext="tax_tools_page"
              title="Want Us to Clear Your Late Return or File GST / TDS Error-Free? (From ₹299–₹499)"
              subtitle="₹0 free first check on WhatsApp or direct phone callback — pay only after written scope confirmation."
            />
          </div>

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
