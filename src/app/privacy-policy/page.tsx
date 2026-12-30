import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";

export const metadata: Metadata = {
  alternates: {
    canonical: `${siteConfig.canonicalUrl}/privacy-policy`,
  },
  title: "Privacy & Cookie Policy (Google AdSense, DPDP Act & Data Security)",
  description:
    "Official Privacy & Cookie Policy for Taxoras Advisory & Compliance (taxoras.online): Google AdSense third-party advertising cookies, GA4 analytics, opt-out controls, and Indian DPDP Act 2023 compliance.",
};

export default function PrivacyPolicyPage() {
  const pageUrl = `${siteConfig.canonicalUrl}/privacy-policy`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Privacy & Cookie Policy — Taxoras Advisory & Compliance",
        dateModified: "2026-12-30T18:00:00+05:30",
        publisher: { "@id": `${siteConfig.canonicalUrl}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.canonicalUrl },
          { "@type": "ListItem", position: 2, name: "Privacy Policy", item: pageUrl },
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
        <section className="bg-white border-b border-surface-border py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs font-bold text-amber-300 bg-amber-950/60 border border-amber-500/40 px-3 py-1 rounded-full uppercase tracking-wider">
              Privacy, Cookies &amp; Advertising Disclosure
            </span>
            <h1 className="text-3xl font-extrabold text-navy tracking-tight mt-3">
              Privacy &amp; Cookie Policy
            </h1>
            <p className="text-xs sm:text-sm text-text-muted mt-2">
              Effective &amp; Last Updated: December 30, 2026 (2027 Compliance Edition) • Indian IT Act, DPDP Act 2023 &amp; Google AdSense Policy Compliant
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <div className="bg-white rounded-2xl border border-surface-border p-6 sm:p-10 shadow-xs space-y-7 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <div>
              <h2 className="text-base font-bold text-navy mb-2">1. Scope &amp; Data Controller</h2>
              <p>
                {siteConfig.businessName} (&quot;Taxoras&quot;, &quot;we&quot;, &quot;our&quot;, &quot;us&quot;), operating{" "}
                <strong className="text-navy">https://www.taxoras.online</strong> from {siteConfig.location.address},{" "}
                {siteConfig.location.city} {siteConfig.location.pincode}, India, respects the privacy of every website visitor, reader, and business client. This Privacy Policy explains what information we collect, how cookies and third-party advertising networks (including Google AdSense) work on this site, and how you can control or delete your data.
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-navy mb-2">2. Information We Collect</h2>
              <ul className="list-disc pl-5 mt-2 space-y-1.5">
                <li>
                  <strong className="text-navy">Voluntary Enquiry Information:</strong> When you fill out our callback or quote form, we collect your name, mobile/WhatsApp number, selected service, and optional business name, city, or email address strictly to respond to your request.
                </li>
                <li>
                  <strong className="text-navy">Client Compliance Records:</strong> Invoices, purchase statements, and tax filings shared after onboarding are stored exclusively in restricted engagement folders and never published or shared with advertisers.
                </li>
                <li>
                  <strong className="text-navy">Automated Technical &amp; Log Data:</strong> Like most websites, our servers (AWS CloudFront / Amplify) and analytics tools automatically log non-personally-identifying technical metrics such as IP region, browser type, device category, pages visited, referring URLs, and timestamps to maintain security and improve page speed.
                </li>
              </ul>
              <p className="mt-2.5 font-semibold text-amber-400">
                Security Rule: We never collect net-banking passwords, UPI PINs, card CVVs, or Aadhaar OTPs through public website forms.
              </p>
            </div>

            <div id="advertising-cookies" className="p-5 rounded-xl bg-slate-50 border border-surface-border space-y-3">
              <h2 className="text-base font-bold text-navy">
                3. Google AdSense, DoubleClick / DART Cookies &amp; Third-Party Advertising
              </h2>
              <p>
                To keep our tax guides, statutory explainers, and interactive calculators (<Link href="/tools" className="text-brand-blue underline">/tools</Link>) free for Indian taxpayers and small businesses,{" "}
                <strong className="text-navy">taxoras.online</strong> may display advertisements served by{" "}
                <strong className="text-navy">Google AdSense</strong> and other Google-certified third-party ad networks.
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  Third-party vendors, including <strong className="text-navy">Google</strong>, use cookies (including Google advertising / DoubleClick DART cookies) to serve ads based on a user&apos;s prior visits to <strong className="text-navy">taxoras.online</strong> or other websites on the internet.
                </li>
                <li>
                  Google&apos;s use of advertising cookies enables it and its partners to serve ads to our visitors based on their browsing activity across this site and/or other sites on the Internet.
                </li>
                <li>
                  <strong className="text-navy">How to Opt Out of Personalized Advertising:</strong> Users may opt out of personalized advertising at any time by visiting{" "}
                  <a
                    href="https://adssettings.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-blue underline font-semibold"
                  >
                    Google Ads Settings (adssettings.google.com)
                  </a>{" "}
                  or by visiting{" "}
                  <a
                    href="https://www.aboutads.info/choices/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-blue underline font-semibold"
                  >
                    www.aboutads.info/choices
                  </a>{" "}
                  to opt out of a third-party vendor&apos;s use of cookies for personalized advertising.
                </li>
                <li>
                  To learn how Google uses data when you visit partner sites, please review{" "}
                  <a
                    href="https://policies.google.com/technologies/partner-sites"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-blue underline font-semibold"
                  >
                    How Google uses information from sites or apps that use our services
                  </a>.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-base font-bold text-navy mb-2">4. Cookies, Consent Controls &amp; Google Analytics</h2>
              <p>
                We use three categories of cookies and local browser storage:
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1.5">
                <li>
                  <strong className="text-navy">Essential Cookies:</strong> Required for core site navigation, form state, and remembering your cookie consent preference.
                </li>
                <li>
                  <strong className="text-navy">Analytics Cookies (Google Analytics 4):</strong> Help us measure aggregate traffic, popular tax articles, and page performance so we can improve guides. You can disable GA4 tracking via the{" "}
                  <a
                    href="https://tools.google.com/dlpage/gaoptout"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-blue underline"
                  >
                    Google Analytics Opt-Out Browser Add-on
                  </a>.
                </li>
                <li>
                  <strong className="text-navy">Advertising Cookies:</strong> Used by Google AdSense to display relevant ads and limit repetitive ad impressions, subject to your consent choices and regional privacy laws (including EEA/UK/Switzerland user consent rules).
                </li>
              </ul>
              <p className="mt-2">
                You may also block or clear cookies at any time through your browser settings (Chrome, Safari, Firefox, Edge).
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-navy mb-2">5. How We Use &amp; Protect Enquiry Data</h2>
              <p>
                Enquiry contact data is used solely to deliver requested quotes, filing checklists, and compliance support. We <strong className="text-navy">never sell, rent, or broker</strong> your phone number, email, or business financial records to telemarketers or third-party data brokers. All financial files shared during client engagements are kept strictly confidential.
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-navy mb-2">6. Your Rights Under India&apos;s DPDP Act 2023, GDPR &amp; CCPA</h2>
              <p>
                Whether you visit from India, the European Economic Area (EEA), the UK, or the United States, you have the right to:
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Request access to any personal contact information you submitted through our forms.</li>
                <li>Request correction or permanent deletion (erasure) of your enquiry records.</li>
                <li>Withdraw consent for non-essential analytics or advertising cookies at any time.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-base font-bold text-navy mb-2">7. Children&apos;s Privacy (18+ Audience)</h2>
              <p>
                Taxoras provides Indian business taxation, GST, TDS, and accounting resources intended strictly for adults and business owners aged 18 and above. We do not knowingly collect personal data from children under 18.
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-navy mb-2">8. Grievance Officer &amp; Privacy Contact</h2>
              <p>
                For privacy inquiries, cookie consent questions, or data deletion requests, contact our Privacy &amp; Compliance Desk:
              </p>
              <div className="mt-3 p-4 rounded-xl bg-slate-50 border border-surface-border space-y-1 text-xs">
                <p><strong className="text-navy">Entity:</strong> {siteConfig.businessName}</p>
                <p><strong className="text-navy">Address:</strong> {siteConfig.location.address}, {siteConfig.location.city} {siteConfig.location.pincode}, {siteConfig.location.country}</p>
                <p>
                  <strong className="text-navy">Email:</strong>{" "}
                  <a href={siteConfig.links.emailUrl} className="text-brand-blue font-semibold hover:underline">
                    {siteConfig.contact.email}
                  </a>
                </p>
                <p>
                  <strong className="text-navy">Phone / WhatsApp:</strong>{" "}
                  <a href={siteConfig.links.phoneUrl} className="text-brand-blue font-semibold hover:underline">
                    {siteConfig.contact.phoneFormatted}
                  </a>
                </p>
              </div>
              <p className="mt-3 text-xs text-text-muted">
                Also review our{" "}
                <Link href="/editorial-policy" className="text-brand-blue underline">Editorial &amp; Fact-Checking Policy</Link>,{" "}
                <Link href="/disclaimer" className="text-brand-blue underline">Regulatory Disclaimer</Link>, and{" "}
                <Link href="/terms" className="text-brand-blue underline">Terms of Service</Link>.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
