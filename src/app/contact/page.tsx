import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { EnquiryForm } from "@/components/common/EnquiryForm";
import {
  MapPin,
  Phone,
  Mail,
  Clock
} from "lucide-react";

export const metadata: Metadata = {
  alternates: {
    canonical: `${siteConfig.canonicalUrl}/contact`,
  },
  title: "Contact Taxoras New Delhi — WhatsApp & GST/TDS Desk (+91 88103 81949)",
  description: "Contact Taxoras Advisory & Compliance (Barakhamba Road, Connaught Place, New Delhi). Instant WhatsApp tax desk (+91 88103 81949) for 2027 GST ₹499/mo, TDS ₹699/qtr & ITR ₹499.",
  openGraph: {
    title: "Contact Taxoras | New Delhi & Pan-India GST Support",
    description: "Office at Barakhamba Road, CP - Delhi. WhatsApp +91 88103 81949. Mon-Sat 9:30 AM - 6:30 PM.",
    url: `${siteConfig.canonicalUrl}/contact`,
    type: "website",
    locale: "en_IN",
    images: [{ url: `${siteConfig.canonicalUrl}/opengraph-image`, width: 1200, height: 630, alt: "Contact Taxoras Advisory" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Taxoras Advisory & Compliance",
    description: "Get GST & accounting support via WhatsApp or phone. Serving businesses across India.",
    images: [`${siteConfig.canonicalUrl}/opengraph-image`],
  },
};

export default function ContactPage() {
  const contactUrl = `${siteConfig.canonicalUrl}/contact`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${contactUrl}#contactpage`,
        "url": contactUrl,
        "name": "Contact Taxoras Advisory & Compliance — New Delhi & Pan-India Tax Desk",
        "description": "Direct WhatsApp, phone helpline, and New Delhi Connaught Place office details for GST return filing, TDS 24Q/26Q, ITR, and bookkeeping across India.",
        "mainEntity": { "@id": `${siteConfig.canonicalUrl}/#organization` }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${contactUrl}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": siteConfig.canonicalUrl },
          { "@type": "ListItem", "position": 2, "name": "Contact Compliance Desk", "item": contactUrl }
        ]
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-bg text-text-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <main className="flex-1 pb-16">
        {/* Header */}
        <section className="bg-white border-b border-surface-border py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs font-bold text-teal bg-teal-light px-3 py-1 rounded-full uppercase tracking-wider">
              Get In Touch
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight mt-3 mb-4">
              Contact Our Compliance Desk
            </h1>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-xl mx-auto">
              Have questions regarding GST registration, return deadlines, or daily accounting? We are here to assist your business.
            </p>
          </div>
        </section>

        {/* Contact Information & Form Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left 5 Columns: Contact Details & Office Card */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-white rounded-2xl border border-surface-border p-6 sm:p-8 shadow-xs space-y-6">
                <h2 className="text-xl font-bold text-navy pb-3 border-b border-surface-border">
                  Direct Office Contacts
                </h2>

                <div className="space-y-4 text-xs sm:text-sm">
                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-navy block text-xs uppercase tracking-wider">
                        Office Location
                      </span>
                      <p className="text-text-muted mt-0.5 leading-relaxed">
                        {siteConfig.location.address}, {siteConfig.location.city} {siteConfig.location.pincode}, {siteConfig.location.country}
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-teal-light text-teal flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-navy block text-xs uppercase tracking-wider">
                        Telephone Helpline
                      </span>
                      <a href={siteConfig.links.phoneUrl} className="text-brand-blue font-semibold mt-0.5 block hover:underline">
                        {siteConfig.contact.phoneFormatted}
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <WhatsAppIcon className="w-4 h-4 shrink-0 text-emerald-600" />
                    </div>
                    <div>
                      <span className="font-bold text-navy block text-xs uppercase tracking-wider">
                        WhatsApp Business
                      </span>
                      <a
                        href={siteConfig.links.whatsappUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 font-semibold mt-0.5 block hover:underline"
                      >
                        {siteConfig.contact.whatsappFormatted} (Instant Chat)
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 text-navy flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-navy block text-xs uppercase tracking-wider">
                        Email Correspondence
                      </span>
                      <a href={siteConfig.links.emailUrl} className="text-brand-blue font-semibold mt-0.5 block hover:underline">
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-navy block text-xs uppercase tracking-wider">
                        Business Hours
                      </span>
                      <p className="text-text-muted mt-0.5">
                        {siteConfig.contact.workingDays}: {siteConfig.contact.workingHours}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Digital Support Note */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs text-text-muted leading-relaxed">
                  <strong className="text-navy block mb-1">Serving Businesses Across India</strong>
                  We operate a completely digital documentation and filing model, serving clients in Delhi NCR, Mumbai, Bengaluru, Chennai, Kolkata, Hyderabad, Ahmedabad, and Tier-2/3 business hubs.
                </div>
              </div>

              {/* Direct Service Desks & Brand Identity Clarity */}
              <div className="bg-white rounded-2xl border border-surface-border p-6 space-y-4 text-xs">
                <h2 className="text-sm font-bold text-navy">
                  Direct Pan-India Service Desks (24–48h Digital Onboarding)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Link href="/services/gst-return-filing" className="p-2.5 rounded-lg border border-surface-border hover:border-brand-blue font-semibold text-navy">
                    GST Return Filing (₹499/mo) &rarr;
                  </Link>
                  <Link href="/services/gst-registration" className="p-2.5 rounded-lg border border-surface-border hover:border-brand-blue font-semibold text-navy">
                    GST Registration (₹699) &rarr;
                  </Link>
                  <Link href="/services/tds-return-filing" className="p-2.5 rounded-lg border border-surface-border hover:border-brand-blue font-semibold text-navy">
                    TDS 24Q &amp; 26Q (₹699/qtr) &rarr;
                  </Link>
                  <Link href="/services/balance-sheet" className="p-2.5 rounded-lg border border-surface-border hover:border-brand-blue font-semibold text-navy">
                    Balance Sheet &amp; P&amp;L &rarr;
                  </Link>
                  <Link href="/services/debtors-creditors-reconciliation" className="p-2.5 rounded-lg border border-surface-border hover:border-brand-blue font-semibold text-navy">
                    Debtors/Creditors Reconcile &rarr;
                  </Link>
                  <Link href="/locations/mumbai/gst-return-filing" className="p-2.5 rounded-lg border border-surface-border hover:border-brand-blue font-semibold text-navy">
                    Mumbai GST Desk &rarr;
                  </Link>
                  <Link href="/locations/bengaluru/gst-return-filing" className="p-2.5 rounded-lg border border-surface-border hover:border-brand-blue font-semibold text-navy">
                    Bengaluru GST Desk &rarr;
                  </Link>
                  <Link href="/locations/gurugram/daily-accounting" className="p-2.5 rounded-lg border border-surface-border hover:border-brand-blue font-semibold text-navy">
                    Gurugram Accounting Desk &rarr;
                  </Link>
                </div>
                <p className="text-[11px] text-text-muted leading-relaxed pt-2 border-t border-surface-border">
                  <strong>Official Identity Note:</strong> Taxoras Advisory &amp; Compliance (<code className="text-navy">www.taxoras.online</code>), Connaught Place, New Delhi 110001, is an independent online tax &amp; accounting consultancy and is unaffiliated with ORAS Delhi portals or similarly named entities in other states.
                </p>
              </div>

            </div>

            {/* Right 7 Columns: Interactive Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm
                title="Send an Enquiry Directly to Our Team"
                subtitle="Fill out the fields below. A compliance advisor will review your requirements and reach out on your preferred channel."
              />
            </div>

          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
