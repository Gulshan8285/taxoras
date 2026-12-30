import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { siteConfig } from "@/config/siteConfig";
import { CookieConsent } from "@/components/common/CookieConsent";
import "./globals.css";

const adsensePublisherId = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim() || "";
const hasValidAdsenseId = /^ca-pub-\d{10,20}$/.test(adsensePublisherId);

export const viewport: Viewport = {
  themeColor: "#D97706",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.businessName} | Accounting, GST & Tax Consultancy`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.canonicalUrl),
  alternates: {
    canonical: siteConfig.canonicalUrl,
  },
  authors: [{ name: siteConfig.businessName, url: siteConfig.canonicalUrl }],
  creator: siteConfig.businessName,
  publisher: siteConfig.businessName,
  category: "Finance",
  classification: "Business Accounting & Tax Compliance",
  keywords: [
    "GST Return Filing Services India",
    "Cheapest GST Filing Services",
    "Affordable GST Return Filing Online",
    "GST Return Filing Charges Per Month",
    "GSTR-1 Outward Return Filing",
    "GSTR-3B Filing Services",
    "TDS Return Filing Services",
    "Form 24Q Salary TDS Return",
    "Form 26Q Vendor TDS Return",
    "TDS Payment Assistance Challan 281",
    "Bookkeeping Services for Small Business",
    "Affordable Accounting Services India",
    "Bank Reconciliation Service BRS",
    "Income Tax Return ITR Filing Online",
    "Presumptive Taxation Section 44AD 44ADA",
    "MSME Udyam Registration Online Charges",
    "Balance Sheet Preparation for Bank Loan",
    "GST Registration Online ₹699",
    "Small Business Accountant India",
    "GST Filing Services in Delhi Noida Gurgaon Mumbai Bangalore"
  ],
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: `${siteConfig.businessName} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    siteName: siteConfig.businessName,
    type: "website",
    locale: "en_IN",
    url: siteConfig.canonicalUrl,
    images: [
      {
        url: `${siteConfig.canonicalUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${siteConfig.businessName} - ${siteConfig.positioning}`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.businessName,
    description: siteConfig.description,
    creator: "@taxoras",
    images: [`${siteConfig.canonicalUrl}/opengraph-image`],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
    ],
    shortcut: "/icon.svg",
    apple: [{ url: "/icon.svg", sizes: "180x180", type: "image/svg+xml" }],
  },
  manifest: "/manifest.webmanifest",
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION as string }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? {
          other: {
            "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION as string,
          },
        }
      : {}),
  },
  other: {
    "geo.region": "IN-DL",
    "geo.placename": "New Delhi",
    "geo.position": "28.6315;77.2167",
    ICBM: "28.6315, 77.2167",
    ...(hasValidAdsenseId ? { "google-adsense-account": adsensePublisherId } : {}),
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AccountingService",
        "@id": `${siteConfig.canonicalUrl}/#organization`,
        name: siteConfig.businessName,
        alternateName: siteConfig.shortName,
        url: siteConfig.canonicalUrl,
        logo: `${siteConfig.canonicalUrl}/icon.svg`,
        image: `${siteConfig.canonicalUrl}/opengraph-image`,
        description: siteConfig.description,
        telephone: siteConfig.contact.phone,
        email: siteConfig.contact.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.location.address,
          addressLocality: siteConfig.location.city,
          addressRegion: siteConfig.location.state,
          postalCode: siteConfig.location.pincode,
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "28.6315",
          longitude: "77.2167",
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:30",
          closes: "18:30",
        },
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        priceRange: "₹299 - ₹2499",
        disambiguatingDescription:
          "Taxoras Advisory & Compliance (taxoras.online), headquartered at Connaught Place, New Delhi — independent online GST, TDS, ITR, and cloud bookkeeping consultancy serving Indian MSMEs and NRIs (unrelated to ORAS Delhi or government portals).",
        knowsAbout: [
          "GST Registration India",
          "GST Return Filing GSTR-1 & GSTR-3B",
          "GSTR-2B Input Tax Credit Reconciliation",
          "GSTR-9, GSTR-9A, GSTR-9C & Annual GSTR-4 Compliance",
          "TDS Return Filing Form 24Q, 26Q & 27Q",
          "TDS Return Correction & TRACES Form 16/16A",
          "MSME Udyam Registration & Section 43B(h) 45-Day Rule",
          "Day to Day Bookkeeping on Tally Prime & Zoho Books",
          "Bank Reconciliation Statement (BRS) & E-Commerce GST TCS Reconciliation",
          "Balance Sheet Preparation for Bank Loan",
          "Income Tax Return ITR Filing for Salaried, MSMEs, Freelancers & NRIs",
          "Section 44AD and 44ADA Presumptive Taxation",
          "Free GST Late Fee & TDS Section 234E Calculators",
        ],
        slogan: "Affordable & Transparent Accounting, GST & Tax Compliance Across India",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Taxoras 2027 Fixed-Fee Tax & Accounting Retainers",
          itemListElement: [
            {
              "@type": "Offer",
              price: "499",
              priceCurrency: "INR",
              url: `${siteConfig.canonicalUrl}/services/gst-return-filing`,
              itemOffered: { "@type": "Service", name: "Monthly GST Return Filing (GSTR-1 + GSTR-3B + 100% GSTR-2B Matching)" },
            },
            {
              "@type": "Offer",
              price: "299",
              priceCurrency: "INR",
              url: `${siteConfig.canonicalUrl}/services/gst-nil-return-filing`,
              itemOffered: { "@type": "Service", name: "Monthly Nil GST Return Filing (Zero-Sale GSTR-1 & 3B)" },
            },
            {
              "@type": "Offer",
              price: "699",
              priceCurrency: "INR",
              url: `${siteConfig.canonicalUrl}/services/gst-registration`,
              itemOffered: { "@type": "Service", name: "Online GST Registration Assistance (Govt Fee ₹0)" },
            },
            {
              "@type": "Offer",
              price: "699",
              priceCurrency: "INR",
              url: `${siteConfig.canonicalUrl}/services/tds-return-filing`,
              itemOffered: { "@type": "Service", name: "Quarterly e-TDS Return Filing (Form 24Q & Form 26Q)" },
            },
            {
              "@type": "Offer",
              price: "999",
              priceCurrency: "INR",
              url: `${siteConfig.canonicalUrl}/services/bookkeeping-services`,
              itemOffered: { "@type": "Service", name: "Monthly Cloud Bookkeeping & Accounting (Tally / Zoho Books)" },
            },
            {
              "@type": "Offer",
              price: "499",
              priceCurrency: "INR",
              url: `${siteConfig.canonicalUrl}/services/income-tax-return`,
              itemOffered: { "@type": "Service", name: "Online Income Tax Return (ITR-1 to ITR-4 & NRI ITR-2, AY 2027-28)" },
            },
            {
              "@type": "Offer",
              price: "399",
              priceCurrency: "INR",
              url: `${siteConfig.canonicalUrl}/services/msme-udyam-registration`,
              itemOffered: { "@type": "Service", name: "MSME / Udyam Registration Assistance" },
            },
          ],
        },
        sameAs: [
          `https://wa.me/${siteConfig.contact.whatsappRaw}`,
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: siteConfig.contact.phone,
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.canonicalUrl}/#website`,
        url: siteConfig.canonicalUrl,
        name: siteConfig.businessName,
        alternateName: siteConfig.shortName,
        description: siteConfig.description,
        publisher: { "@id": `${siteConfig.canonicalUrl}/#organization` },
        inLanguage: "en-IN",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteConfig.canonicalUrl}/services/{search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html lang="en-IN" className="h-full scroll-smooth">
      <head>
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        {hasValidAdsenseId && (
          <>
            <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
            <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
          </>
        )}
      </head>
      <body className="min-h-full flex flex-col bg-surface-bg text-text-main antialiased font-sans">
        {hasValidAdsenseId && (
          <Script
            id="google-adsense-script"
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsensePublisherId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaMeasurementId}', { page_path: window.location.pathname });
              `}
            </Script>
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}

