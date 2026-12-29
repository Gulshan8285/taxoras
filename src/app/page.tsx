import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { HeroSection } from "@/components/home/HeroSection";
import { QuickServiceFinder } from "@/components/home/QuickServiceFinder";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { PricingEstimator } from "@/components/home/PricingEstimator";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { EnquiryForm } from "@/components/common/EnquiryForm";
import { ResourcesPreviewSection } from "@/components/home/ResourcesPreviewSection";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { PopularKeywordsSection } from "@/components/home/PopularKeywordsSection";
import { mainFaqs } from "@/data/faqsData";

export const metadata: Metadata = {
  title: {
    absolute: "Online GST, TDS & ITR Filing India 2027 (From ₹499/mo) | Taxoras",
  },
  description:
    "2027 Easy-Start Tax & Accounting India: GST return filing from ₹499/mo (Nil ₹299/mo, 100% 2B match), GST registration ₹699, TDS 24Q/26Q ₹699/qtr, ITR ₹499 & accounting ₹999/mo. ₹0 free WhatsApp check.",
  keywords: [
    "GST Return Filing Services",
    "GST Return Filing Online India",
    "Cheapest GST Filing Services",
    "Affordable GST Return Filing",
    "GST Return Filing Charges Per Month",
    "GSTR-1 Filing Online",
    "GSTR-3B Return Filing Services",
    "Monthly GST Filing Retainers",
    "GST Registration Online ₹999",
    "TDS Return Filing Services",
    "Form 24Q Salary TDS Return",
    "Form 26Q Vendor TDS Return",
    "TDS Payment Assistance Challan 281",
    "Affordable Accounting Services India",
    "Bookkeeping Services for Small Business",
    "Tally Prime Accounting Services Online",
    "Zoho Books Accounting Services",
    "Bank Reconciliation Service BRS",
    "Debtors Creditors Reconciliation",
    "Balance Sheet Preparation for Bank Loan",
    "Online Income Tax Return Filing",
    "ITR Filing for Freelancers Section 44ADA",
    "MSME Udyam Registration Online Charges",
    "Section 43B(h) 45 Days MSME Payment Rule",
    "GST Filing Services in Delhi Noida Gurgaon Mumbai Bangalore",
    "Small Business Accountant India"
  ],
  alternates: {
    canonical: siteConfig.canonicalUrl,
  },
  openGraph: {
    title: `${siteConfig.businessName} - ${siteConfig.positioning}`,
    description: siteConfig.description,
    url: siteConfig.canonicalUrl,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${siteConfig.canonicalUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: siteConfig.businessName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.businessName} - Affordable GST & Accounting`,
    description: siteConfig.description,
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.canonicalUrl}/#website`,
        "url": siteConfig.canonicalUrl,
        "name": siteConfig.businessName,
        "description": siteConfig.description,
        "inLanguage": "en-IN"
      },
      {
        "@type": "AccountingService",
        "@id": `${siteConfig.canonicalUrl}/#organization`,
        "name": siteConfig.businessName,
        "url": siteConfig.canonicalUrl,
        "logo": `${siteConfig.canonicalUrl}/icon.svg`,
        "image": `${siteConfig.canonicalUrl}/icon.svg`,
        "description": siteConfig.description,
        "telephone": siteConfig.contact.phone,
        "email": siteConfig.contact.email,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": siteConfig.location.address,
          "addressLocality": siteConfig.location.city,
          "addressRegion": siteConfig.location.state,
          "postalCode": siteConfig.location.pincode,
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "28.6289",
          "longitude": "77.2219"
        },
        "openingHours": "Mo-Sa 09:30-18:30",
        "priceRange": "₹₹",
        "areaServed": {
          "@type": "Country",
          "name": "India"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": siteConfig.contact.phone,
          "contactType": "customer service",
          "areaServed": "IN",
          "availableLanguage": ["English", "Hindi"]
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Taxoras 2027 Accounting & GST Compliance Services",
          "itemListElement": [
            { "@type": "Offer", "price": "699", "priceCurrency": "INR", "url": `${siteConfig.canonicalUrl}/services/gst-registration`, "itemOffered": { "@type": "Service", "name": "GST Registration" } },
            { "@type": "Offer", "price": "499", "priceCurrency": "INR", "url": `${siteConfig.canonicalUrl}/services/gst-return-filing`, "itemOffered": { "@type": "Service", "name": "GST Return Filing (GSTR-1, GSTR-3B & 100% 2B Match)" } },
            { "@type": "Offer", "price": "299", "priceCurrency": "INR", "url": `${siteConfig.canonicalUrl}/services/gst-nil-return-filing`, "itemOffered": { "@type": "Service", "name": "GST Nil Return Filing (Zero-Sale GSTR-1 & 3B)" } },
            { "@type": "Offer", "price": "1499", "priceCurrency": "INR", "url": `${siteConfig.canonicalUrl}/services/gst-annual-return-gstr-9`, "itemOffered": { "@type": "Service", "name": "GSTR-9 & GSTR-9C Annual Return Reconciliation" } },
            { "@type": "Offer", "price": "699", "priceCurrency": "INR", "url": `${siteConfig.canonicalUrl}/services/tds-return-filing`, "itemOffered": { "@type": "Service", "name": "Quarterly TDS Return Filing (Form 24Q & 26Q)" } },
            { "@type": "Offer", "price": "999", "priceCurrency": "INR", "url": `${siteConfig.canonicalUrl}/services/daily-accounting`, "itemOffered": { "@type": "Service", "name": "Day-to-Day Bookkeeping & Accounting" } },
            { "@type": "Offer", "price": "699", "priceCurrency": "INR", "url": `${siteConfig.canonicalUrl}/services/bank-reconciliation`, "itemOffered": { "@type": "Service", "name": "Bank & E-Commerce TCS Reconciliation (BRS)" } },
            { "@type": "Offer", "price": "399", "priceCurrency": "INR", "url": `${siteConfig.canonicalUrl}/services/msme-udyam-registration`, "itemOffered": { "@type": "Service", "name": "MSME Udyam Registration" } },
            { "@type": "Offer", "price": "1999", "priceCurrency": "INR", "url": `${siteConfig.canonicalUrl}/services/balance-sheet`, "itemOffered": { "@type": "Service", "name": "Balance Sheet & P&L Preparation" } },
            { "@type": "Offer", "price": "499", "priceCurrency": "INR", "url": `${siteConfig.canonicalUrl}/services/income-tax-return`, "itemOffered": { "@type": "Service", "name": "Income Tax Return Filing (ITR-1 to ITR-4 & NRI, AY 2027-28)" } }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.canonicalUrl}/#faq`,
        "mainEntity": mainFaqs.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-bg text-text-main selection:bg-brand-blue selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* A. Announcement Bar is in Navbar */}
        {/* B. Main Navigation is in Navbar */}

        {/* C. Hero Section */}
        <HeroSection />

        {/* C2. Upcoming Statutory Compliance Deadlines & Free Interactive Calculators Strip */}
        <section className="bg-[#1A130E] border-b border-surface-border py-5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold uppercase tracking-wider text-black bg-amber-400 px-2.5 py-1 rounded-full">
                  Upcoming Deadlines
                </span>
                <Link href="/services/tds-payment" className="px-3 py-1.5 rounded-lg bg-[#241A13] border border-[#3A291E] text-[#FAF4EF] hover:border-amber-500">
                  <strong>7th Monthly:</strong> TDS Challan 281
                </Link>
                <Link href="/services/gstr-1-filing" className="px-3 py-1.5 rounded-lg bg-[#241A13] border border-[#3A291E] text-[#FAF4EF] hover:border-amber-500">
                  <strong>11th Monthly:</strong> GSTR-1 Sales
                </Link>
                <Link href="/services/gstr-3b-filing" className="px-3 py-1.5 rounded-lg bg-[#241A13] border border-[#3A291E] text-[#FAF4EF] hover:border-amber-500">
                  <strong>20th Monthly:</strong> GSTR-3B + 2B Match
                </Link>
                <Link href="/services/gst-annual-return-gstr-9" className="px-3 py-1.5 rounded-lg bg-[#241A13] border border-amber-500/40 text-amber-300 hover:border-amber-400">
                  <strong>31st Dec:</strong> GSTR-9 &amp; GSTR-9C Annual Return
                </Link>
              </div>
              <Link
                href="/tools"
                className="inline-flex items-center justify-center gap-2 bg-amber-500/15 hover:bg-amber-500 hover:text-black text-amber-300 border border-amber-500/40 font-bold text-xs px-4 py-2 rounded-xl transition-all shrink-0"
              >
                <span>Open Free GST, 9A &amp; TDS Calculators &rarr;</span>
              </Link>
            </div>
          </div>
        </section>

        {/* D. Interactive Quick Service Finder */}
        <QuickServiceFinder />

        {/* E. Core Service Grid (All 10 Core Services) */}
        <ServicesGrid />

        {/* F. Affordable Pricing Proposition & Scope */}
        <PricingEstimator />

        {/* G. How It Works (4-Step Timeline) */}
        <HowItWorksSection />

        {/* I. Trust & Process Section */}
        <WhyChooseUsSection />

        {/* Working Customer Enquiry Form Section */}
        <section className="py-12 sm:py-20 bg-surface-bg border-b border-surface-border scroll-mt-24" id="enquire">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <span className="text-xs font-bold text-teal bg-teal-light px-3 py-1 rounded-full uppercase tracking-wider">
                Direct WhatsApp Consultation
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy tracking-tight mt-3">
                Get an Instant Quote & Scope on WhatsApp
              </h2>
              <p className="text-xs sm:text-sm text-text-muted mt-2 max-w-xl mx-auto">
                Share your business details below. A dedicated Taxoras compliance coordinator will review your requirements and reply directly on WhatsApp with itemized pricing.
              </p>
            </div>

            <EnquiryForm />
          </div>
        </section>

        {/* J. Educational Content Preview */}
        <ResourcesPreviewSection />

        {/* K. FAQ Section */}
        <HomeFaqSection />

        {/* L. High-Intent Commercial Keywords & Query Directory */}
        <PopularKeywordsSection />

      </main>

      {/* M. Footer */}
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
