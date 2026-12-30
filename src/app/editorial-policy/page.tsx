import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { ShieldCheck, CheckCircle2, BookOpen, ExternalLink, Scale } from "lucide-react";

export const metadata: Metadata = {
  alternates: {
    canonical: `${siteConfig.canonicalUrl}/editorial-policy`,
  },
  title: "Editorial, Fact-Checking & Advertising Independence Policy",
  description:
    "How Taxoras Advisory & Compliance researches, fact-checks, updates, and maintains editorial independence across all Indian GST, TDS, ITR, and accounting guides.",
};

export default function EditorialPolicyPage() {
  const pageUrl = `${siteConfig.canonicalUrl}/editorial-policy`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Editorial & Fact-Checking Policy — Taxoras Advisory & Compliance",
        dateModified: "2026-12-30T18:00:00+05:30",
        publisher: { "@id": `${siteConfig.canonicalUrl}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.canonicalUrl },
          { "@type": "ListItem", position: 2, name: "Editorial Policy", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-bg text-text-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="flex-1 pb-16">
        <section className="bg-white border-b border-surface-border py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 bg-amber-950/60 border border-amber-500/40 px-3 py-1 rounded-full uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              Editorial Standards &amp; YMYL Accuracy
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight mt-3 mb-3">
              Editorial, Fact-Checking &amp; Advertising Policy
            </h1>
            <p className="text-xs sm:text-sm text-text-muted max-w-2xl mx-auto leading-relaxed">
              Tax and statutory compliance directly impact business cash flow and legal standing. Here is how our desk researches, verifies, updates, and separates editorial education from advertising.
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
          <section className="bg-white rounded-2xl border border-surface-border p-6 sm:p-10 shadow-xs space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-navy mb-2 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-500" />
                <span>1. Primary Statutory Sources Only</span>
              </h2>
              <p>
                Every GST, TDS, Income Tax, E-Way Bill, and MSME guide published on{" "}
                <strong className="text-navy">taxoras.online</strong> is cross-verified against official Government of India statutes, notifications, and live portal workflows rather than unverified blogs:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3 text-xs">
                {[
                  { name: "CBIC (Central Board of Indirect Taxes & Customs)", url: "https://www.cbic.gov.in/" },
                  { name: "Official GST Portal (GSTN)", url: "https://www.gst.gov.in/" },
                  { name: "Income Tax e-Filing Portal (CBDT)", url: "https://www.incometax.gov.in/" },
                  { name: "TRACES TDS CPC Portal", url: "https://www.tdscpc.gov.in/" },
                  { name: "NIC GST E-Way Bill System", url: "https://ewaybillgst.gov.in/" },
                  { name: "Ministry of MSME Udyam Portal", url: "https://udyamregistration.gov.in/" },
                ].map((src) => (
                  <a
                    key={src.url}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-50 border border-surface-border hover:border-brand-blue flex items-center justify-between gap-2 text-navy font-medium transition-colors"
                  >
                    <span>{src.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-base sm:text-lg font-bold text-navy mb-2">
                2. Human Compliance Desk Review &amp; Real-World Grounding
              </h2>
              <p>
                Articles published by the <strong className="text-navy">Taxoras Compliance Research Desk</strong> are written and edited by practitioners who handle real monthly GSTR-1/3B filings, GSTR-2B purchase reconciliations, quarterly Form 24Q/26Q FVU validations, and annual ITR filings for Indian MSMEs and salaried individuals. We include practical numerical examples, real portal error troubleshooting (such as <code className="text-amber-300">RET00009</code>, <code className="text-amber-300">DRC-01B</code>, and <code className="text-amber-300">DRC-01C</code>), and step-by-step checklists that help taxpayers act safely—even if they choose to self-file on government portals for ₹0.
              </p>
              <ul className="mt-3 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong className="text-navy">No Fabricated Metrics:</strong> We never publish invented client counts, fake testimonials, guaranteed zero-tax claims, or misrepresented CA-firm credentials.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong className="text-navy">Scheduled Statutory Reviews:</strong> Articles are reviewed after every GST Council meeting, Finance Act / Union Budget update, and CBIC/CBDT due-date notification, with visible last-updated dates.</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-base sm:text-lg font-bold text-navy mb-2 flex items-center gap-2">
                <Scale className="w-5 h-5 text-amber-500" />
                <span>3. Advertising &amp; Editorial Independence Disclosure</span>
              </h2>
              <p>
                To keep our educational articles and free interactive tax calculators (<Link href="/tools" className="text-brand-blue underline">/tools</Link>) accessible at zero cost, this site may display automated display advertisements served via <strong className="text-navy">Google AdSense</strong>.
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1.5">
                <li>Display advertisers have <strong className="text-navy">zero control or influence</strong> over our compliance explanations, statutory rate tables, penalty calculators, or product comparisons.</li>
                <li>Sponsored or paid third-party placements are never disguised as unbiased statutory guidance.</li>
                <li>Our own optional paid compliance services (<Link href="/pricing" className="text-brand-blue underline">/pricing</Link>) are clearly labeled as Taxoras Advisory services and always disclose when free official government self-filing (<code className="text-amber-300">₹0</code>) is available.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-base sm:text-lg font-bold text-navy mb-2">
                4. Corrections, Reader Feedback &amp; Contact
              </h2>
              <p>
                Tax rules, thresholds, and portal UIs evolve frequently. If you spot an outdated notification number, state threshold change, or typographical error anywhere on{" "}
                <strong className="text-navy">taxoras.online</strong>, please email our Editorial Desk at{" "}
                <a href={siteConfig.links.emailUrl} className="text-brand-blue font-semibold hover:underline">
                  {siteConfig.contact.email}
                </a>{" "}
                or call{" "}
                <a href={siteConfig.links.phoneUrl} className="text-brand-blue font-semibold hover:underline">
                  {siteConfig.contact.phoneFormatted}
                </a>. Verified corrections are applied promptly within 48 business hours.
              </p>
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
