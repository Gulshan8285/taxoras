import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { EnquiryForm } from "@/components/common/EnquiryForm";
import { siteConfig } from "@/config/siteConfig";
import {
  CheckCircle2,
  HelpCircle,
  Clock,
  Calendar,
  UserCheck,
  ShieldCheck,
  ExternalLink,
  ArrowRight,
  Info,
  Building,
  PhoneCall,
  Award,
  Zap,
  MapPin,
  Sparkles,
  AlertTriangle,
  Scale
} from "lucide-react";

export const metadata: Metadata = {
  title: "Best GST Consultants in Delhi NCR 2027 (From ₹499/mo | Nil ₹299)",
  description:
    "Compare the top 10 GST service providers across Delhi, Noida & Gurgaon (2027). Monthly GST retainers from ₹499/mo (Nil ₹299/mo), 100% GSTR-2B matching & direct WhatsApp support.",
  keywords: [
    "top 10 gst service providers in delhi",
    "best gst consultant in delhi ncr",
    "gst return filing delhi gurgaon noida",
    "gst registration delhi okhla cp",
    "affordable gst consultant delhi",
    "chartered accountant for gst in delhi",
    "gst return filing gurugram cyber city",
    "delhi trade and taxes dvat gst compliance"
  ],
  alternates: {
    canonical: "https://www.taxoras.online/blog/top-gst-service-providers-in-delhi-ncr",
  },
  openGraph: {
    title: "Top 10 Best GST Service Providers in Delhi NCR (2027 Review & Pricing)",
    description:
      "A complete guide comparing the top 10 GST consultants, CA firms, and filing platforms in Delhi NCR. Compare prices, cross-border NCR compliance, and assisted filing.",
    url: "https://www.taxoras.online/blog/top-gst-service-providers-in-delhi-ncr",
    type: "article",
    publishedTime: "2026-10-27T09:00:00+05:30",
    modifiedTime: "2026-12-29T11:30:00+05:30",
    authors: ["Taxoras Delhi NCR Research Desk"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Top 10 Best GST Service Providers in Delhi NCR (2027)",
    description: "Compare verified pricing, cross-border NCR compliance, and filing services for Delhi NCR businesses.",
    images: ["https://www.taxoras.online/opengraph-image"],
  },
};

interface DelhiProviderItem {
  rank: number;
  name: string;
  badge?: string;
  type: string;
  location: string;
  website: string;
  isInternal?: boolean;
  publishedPrice: string;
  turnaroundTime: string;
  inclusions: string[];
  limitations: string[];
  bestFit: string;
}

const DELHI_PROVIDERS: DelhiProviderItem[] = [
  {
    rank: 1,
    name: "Taxoras Advisory & Compliance",
    badge: "⭐ Editor's Value Pick — Best for Delhi NCR Traders, Startups & Manufacturers",
    type: "Dedicated Managed Accounting & GST Compliance Consultancy",
    location: "Headquartered in Connaught Place (Serving Delhi, Noida, Gurgaon, Faridabad)",
    website: "https://www.taxoras.online",
    isInternal: true,
    publishedPrice: "Nil Return: ₹299/mo | Active (<50 bills): ₹499/mo | Standard (<200 bills): ₹999/mo | Reg: ₹699",
    turnaroundTime: "24–48 hours onboarding; monthly filings completed 3–5 days before statutory deadlines",
    inclusions: [
      "Specialist compliance review on all inward and outward invoices (statutory audits coordinated via independent practicing CAs)",
      "Mandatory monthly GSTR-2B purchase & Input Tax Credit (ITC) reconciliation",
      "Tri-state NCR compliance handling (Delhi state code 07, UP code 09, Haryana code 06)",
      "Direct WhatsApp and phone access to a designated senior compliance manager",
      "Co-working space address proof validation for Connaught Place, South Delhi & Cyber City startups",
      "Assistance with department clarification notices (REG-03/04 & ASMT-10 scrutiny)"
    ],
    limitations: [
      "Filings undergo rigorous human verification rather than instant automated 1-click dump",
      "Requires sales invoices and purchase bills shared digitally by the 5th of each month"
    ],
    bestFit: "Delhi wholesale traders in Chandni Chowk/Okhla, Noida IT agencies, Gurugram corporate startups, and e-commerce sellers needing reliable indirect tax compliance without hourly billing surprises."
  },
  {
    rank: 2,
    name: "Clear (formerly ClearTax)",
    type: "Enterprise SaaS & Self-Service Filing Software",
    location: "National Cloud Platform (Offices in Delhi NCR & Bengaluru)",
    website: "https://cleartax.in",
    publishedPrice: "DIY Software from ₹4,999/yr; Assisted Specialist Filing from ₹1,200 to ₹3,500/month",
    turnaroundTime: "Instant software computation; 2 to 4 working days for assisted review",
    inclusions: [
      "Automated Tally, Busy, and ERP Excel integrations",
      "GSTR-1, GSTR-3B auto-population engine",
      "E-invoicing and E-way bill generation APIs",
      "Basic AI matching for vendor discrepancies"
    ],
    limitations: [
      "Assisted plan requires higher subscription tiers",
      "Communication routed via central helpdesk ticketing rather than direct WhatsApp accountant",
      "Add-on charges apply for notice replies and past return rectifications"
    ],
    bestFit: "Mid-sized to large enterprises with in-house accountants needing high-speed bulk ingestion software."
  },
  {
    rank: 3,
    name: "IndiaFilings (Delhi NCR Desk)",
    type: "Online Legal & Financial Services Aggregator",
    location: "Nehru Place & Connaught Place, New Delhi",
    website: "https://www.indiafilings.com",
    publishedPrice: "Registration from ₹1,499; Basic Monthly Retainers from ₹1,000 to ₹2,500/month",
    turnaroundTime: "3 to 7 working days depending on state officer processing",
    inclusions: [
      "GST registration application on gst.gov.in",
      "LEDGERS cloud accounting software access",
      "Monthly return preparation and submission",
      "Standard document checklist review"
    ],
    limitations: [
      "GSTR-2B reconciliation capped at low transaction thresholds in base plans",
      "Frequent relationship manager turnover on entry-level plans",
      "Government query responses often incur additional legal draft fees"
    ],
    bestFit: "Startups seeking unified company incorporation and initial statutory registration."
  },
  {
    rank: 4,
    name: "Traditional Connaught Place & Nehru Place CA Firms",
    type: "Boutique Chartered Accountancy Practices",
    location: "Connaught Place, Nehru Place, Pitampura, Laxmi Nagar",
    website: "Offline / Private Practices",
    publishedPrice: "Retainers typically range from ₹4,000 to ₹12,000/month",
    turnaroundTime: "Varies by practice capacity",
    inclusions: [
      "Comprehensive statutory audit and tax audit",
      "Direct partner-level strategic consultation",
      "Representation before Delhi Sales Tax & GST Appellate Tribunal"
    ],
    limitations: [
      "Prohibitively expensive for small retail shops, freelancers, and early-stage startups",
      "Requires physical paper handovers rather than modern WhatsApp cloud ingestion"
    ],
    bestFit: "Established businesses with turnover exceeding ₹5 Crores requiring formal statutory audit certification."
  },
  {
    rank: 5,
    name: "Vakilsearch (Zolvit)",
    type: "Legaltech & Compliance Aggregator",
    location: "Remote Digital Desk (Delhi Operations)",
    website: "https://vakilsearch.com",
    publishedPrice: "GST Registration from ₹999 + Govt Fees; Retainers from ₹1,199/month",
    turnaroundTime: "4 to 8 working days",
    inclusions: [
      "TRN generation and REG-01 preparation",
      "Monthly return filing assistance",
      "Basic ledger dashboard"
    ],
    limitations: [
      "Heavy sales cross-selling for trademark and secretarial retainers",
      "Delayed resolution during peak tax deadline weeks"
    ],
    bestFit: "Early-stage single-founder businesses needing basic legal filing packages."
  },
  {
    rank: 6,
    name: "TaxBuddy",
    type: "Fintech Tax Filing Platform",
    location: "Pan-NCR Digital Desk",
    website: "https://www.taxbuddy.com",
    publishedPrice: "Individual ITR from ₹799; GST Filing from ₹1,299/month",
    turnaroundTime: "48 to 72 hours",
    inclusions: [
      "Assisted return filing by tax experts",
      "Chatbot and mobile app document intake",
      "Income tax and GST notice assistance"
    ],
    limitations: [
      "Primary expertise centered on personal income tax rather than complex wholesale B2B GST reconciliations",
      "Limited inventory and supply chain e-invoicing support"
    ],
    bestFit: "Salaried individuals with freelance income and micro service providers."
  },
  {
    rank: 7,
    name: "MyOnlineCA",
    type: "Online Business Registration Portal",
    location: "Pan-India Digital Desk",
    website: "https://myonlineca.in",
    publishedPrice: "GST Registration from ₹1,499; Quarterly packages from ₹3,000",
    turnaroundTime: "5 to 7 working days",
    inclusions: [
      "Online document submission",
      "GST certificate delivery",
      "Email support"
    ],
    limitations: [
      "No dedicated monthly bookkeeping or bank reconciliation in base packages",
      "Limited support for GSTR-2B discrepancy follow-ups with suppliers"
    ],
    bestFit: "Businesses requiring a one-time GST number application."
  },
  {
    rank: 8,
    name: "Kanakkupillai",
    type: "Legal & Secretarial Services Provider",
    location: "Digital Delivery across Delhi NCR",
    website: "https://www.kanakkupillai.com",
    publishedPrice: "Filing packages from ₹1,200/month",
    turnaroundTime: "3 to 6 working days",
    inclusions: [
      "GSTR-1 & 3B return preparation",
      "Challan generation",
      "Basic compliance calendar"
    ],
    limitations: [
      "Slow response times around the 20th of the month",
      "Limited physical familiarity with Delhi-UP-Haryana inter-state warehouse movement"
    ],
    bestFit: "Micro businesses seeking standard compliance checklists."
  },
  {
    rank: 9,
    name: "Wazzeer",
    type: "Smart Legal & Accounting Platform for Startups",
    location: "Online / Gurugram Hub",
    website: "https://wazzeer.com",
    publishedPrice: "Custom quotes from ₹2,500/month",
    turnaroundTime: "2 to 4 working days",
    inclusions: [
      "Startup corporate governance",
      "GST and ROC filing coordination",
      "Dedicated legal counsel"
    ],
    limitations: [
      "Higher minimum pricing threshold compared to dedicated accounting boutiques",
      "Not suited for simple retail shopkeepers or small distributors"
    ],
    bestFit: "Venture-funded tech startups in Cyber City and Udyog Vihar."
  },
  {
    rank: 10,
    name: "CorpBiz Advisory",
    type: "Corporate Compliance Consultancy",
    location: "Noida Sector 63 & New Delhi",
    website: "https://corpbiz.io",
    publishedPrice: "Custom quotes from ₹3,000/month",
    turnaroundTime: "3 to 6 working days",
    inclusions: [
      "Industrial licensing and GST filing",
      "E-invoicing assistance for manufacturers",
      "Legal dispute management"
    ],
    limitations: [
      "Enterprise pricing focus not suited for small traders",
      "Formal engagement process with upfront retainer contracts"
    ],
    bestFit: "Factory operators and mid-sized manufacturing plants in Greater Noida and Faridabad."
  }
];

export default function TopGstServiceProvidersInDelhiNcrPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.taxoras.online/blog/top-gst-service-providers-in-delhi-ncr#article",
        "isPartOf": {
          "@type": "WebPage",
          "@id": "https://www.taxoras.online/blog/top-gst-service-providers-in-delhi-ncr"
        },
        "headline": "Top 10 Best GST Service Providers in Delhi NCR: 2026 Review & Pricing",
        "description": "Comprehensive comparative evaluation of Delhi NCR’s leading GST consultants, CA practices, and tech aggregators for small businesses, traders, and startups.",
        "author": {
          "@type": "Organization",
          "name": "Taxoras Delhi NCR Research Desk",
          "url": "https://www.taxoras.online"
        },
        "publisher": {
          "@type": "Organization",
          "name": siteConfig.businessName,
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.taxoras.online/icon.svg"
          }
        },
        "datePublished": "2026-10-27T09:00:00+05:30",
        "dateModified": "2026-12-29T11:30:00+05:30",
        "mainEntityOfPage": "https://www.taxoras.online/blog/top-gst-service-providers-in-delhi-ncr"
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.taxoras.online/blog/top-gst-service-providers-in-delhi-ncr#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.taxoras.online"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Blog",
            "item": "https://www.taxoras.online/blog"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Top GST Service Providers Delhi NCR",
            "item": "https://www.taxoras.online/blog/top-gst-service-providers-in-delhi-ncr"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.taxoras.online/blog/top-gst-service-providers-in-delhi-ncr#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How does cross-border Delhi NCR GST work between Delhi, Noida, and Gurgaon?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Delhi (07), Uttar Pradesh (09), and Haryana (06) are separate states under GST. Any physical dispatch or warehouse supply across state borders is treated as an inter-state transaction requiring IGST and mandatory E-Way bills if value exceeds ₹50,000."
            }
          },
          {
            "@type": "Question",
            "name": "Can Delhi traders get GST registration on co-working space addresses?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Delhi GST authorities accept co-working spaces provided an official Rent Agreement, NOC, electricity bill, and specific desk allotment letter are uploaded during application."
            }
          },
          {
            "@type": "Question",
            "name": "What are the monthly GST return filing charges for Delhi NCR businesses?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "At Taxoras, monthly GST retainers start from ₹499/month (Nil ₹299/mo) for businesses with up to 50 invoices, including both GSTR-1 and GSTR-3B filing plus full GSTR-2B purchase matching."
            }
          },
          {
            "@type": "Question",
            "name": "What is the intra-state E-Way Bill limit in Delhi vs Noida (UP) and Gurugram (Haryana)?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Within Delhi NCT, the intra-state E-Way Bill limit is ₹1,00,000. Inside Uttar Pradesh (Noida/Ghaziabad) and Haryana (Gurugram/Faridabad), the intra-state limit is ₹50,000. Any cross-border dispatch across Delhi–UP–Haryana requires an inter-state E-Way Bill above ₹50,000."
            }
          },
          {
            "@type": "Question",
            "name": "Can I file Delhi GST returns online without visiting a local GST ward office?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. 100% of routine GSTR-1, GSTR-3B, GSTR-9, and RFD-11 LUT filings happen digitally on gst.gov.in via OTP/EVC or DSC—no physical ward visit is needed."
            }
          },
          {
            "@type": "Question",
            "name": "How fast can Taxoras onboard a Delhi, Noida, or Gurugram business?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Onboarding takes 24 to 48 hours after sharing your GSTIN/documents into your private encrypted folder, with transparent upfront pricing and written draft sign-off before every submission."
            }
          }
        ]
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-bg text-text-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="flex-1 pb-16">
        {/* Article Breadcrumb */}
        <div className="bg-white border-b border-surface-border py-3">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs text-text-muted">
              <Link href="/" className="hover:text-navy transition-colors">Home</Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-navy transition-colors">Blog</Link>
              <span>/</span>
              <span className="font-semibold text-navy">Top GST Service Providers Delhi NCR</span>
            </nav>
          </div>
        </div>

        {/* Hero Header */}
        <header className="bg-white border-b border-surface-border py-10 sm:py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-600" />
                2026 Delhi NCR Commercial Market Review
              </span>
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> October 2026
              </span>
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> 11 min read
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-navy tracking-tight leading-tight">
              Top 10 Best GST Service Providers in Delhi NCR: 2026 Review & Pricing Comparison
            </h1>

            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-4xl">
              Delhi National Capital Region (NCR) accounts for nearly 19% of India’s indirect tax activity, spanning retail wholesale in Chandni Chowk, software export hubs in Gurgaon, and heavy manufacturing in Noida and Faridabad. Here is an honest, independent evaluation of the top 10 GST compliance providers in Delhi NCR.
            </p>
          </div>
        </header>

        {/* Article Body */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
          
          {/* Quick Summary Callout */}
          <section className="bg-blue-50/70 rounded-2xl border border-blue-200 p-6 sm:p-8 space-y-4">
            <h2 className="text-base font-bold text-navy flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-blue" />
              <span>2027 Delhi NCR GST Pricing &amp; Quick Summary</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Navigating tri-state taxation between Delhi (07), Uttar Pradesh (09), and Haryana (06) requires attentive compliance coordination. While traditional CA retainers in Connaught Place often range from ₹4,000 to ₹12,000/month, <strong>Taxoras Advisory &amp; Compliance</strong> (headquartered at Barakhamba Road, CP, New Delhi) gives MSMEs dedicated specialist review, GSTR-2B purchase matching, and direct WhatsApp support at transparent 2027 retainers starting at <strong>₹299/mo (Nil) and ₹499/month (Active)</strong> — plus a <strong>₹0 free first GSTIN check</strong>.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={siteConfig.links.whatsappUrl("GST Return Filing (2027 Plan ₹499/mo)", "Delhi NCR")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp Delhi NCR Desk (₹499/mo)</span>
              </a>
              <a
                href="#blog-enquiry"
                className="inline-flex items-center gap-1.5 bg-brand-blue hover:bg-brand-blue-hover text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm"
              >
                <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                <span>Request Phone Callback</span>
              </a>
              <a
                href={siteConfig.links.phoneUrl}
                className="inline-flex items-center gap-1.5 bg-[#241A14] text-amber-300 font-semibold text-xs px-3.5 py-2.5 rounded-xl border border-surface-border transition-colors"
              >
                <span>Call +91 88103 81949</span>
              </a>
            </div>
          </section>

          <div id="blog-enquiry" className="scroll-mt-24">
            <EnquiryForm
              compact
              initialService="GST Return Filing"
              sourceContext="blog_top_gst_delhi_ncr"
              title="Get Delhi, Noida & Gurugram GST Filing (2027 Plans: ₹499/mo | Nil ₹299)"
              subtitle="Headquartered at Connaught Place, New Delhi. Start on WhatsApp or request a phone callback in 10 seconds."
            />
          </div>

          {/* Detailed Provider List */}
          <div className="space-y-8">
            <h2 className="text-xl sm:text-2xl font-extrabold text-navy pb-3 border-b border-surface-border">
              Detailed Review of Delhi NCR’s Top 10 GST Providers
            </h2>

            {DELHI_PROVIDERS.map((prov) => (
              <article
                key={prov.rank}
                className={`rounded-2xl border p-6 sm:p-8 space-y-4 transition-all ${
                  prov.isInternal
                    ? "bg-white border-amber-400 shadow-md ring-1 ring-amber-400/30"
                    : "bg-white border-surface-border shadow-xs"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-navy text-white text-sm font-bold flex items-center justify-center shrink-0">
                      #{prov.rank}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-navy flex items-center gap-2">
                        <span>{prov.name}</span>
                      </h3>
                      <span className="text-xs text-text-muted">{prov.type} • {prov.location}</span>
                    </div>
                  </div>

                  {prov.badge && (
                    <span className="text-xs font-bold text-amber-300 bg-amber-950/70 border border-amber-500/40 px-3 py-1 rounded-full self-start sm:self-auto">
                      {prov.badge}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-xs">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="font-bold text-navy block mb-1">Pricing Structure:</span>
                    <span className="text-text-muted">{prov.publishedPrice}</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="font-bold text-navy block mb-1">Turnaround Time:</span>
                    <span className="text-text-muted">{prov.turnaroundTime}</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <strong className="text-navy block">Key Advantages & Inclusions:</strong>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-text-muted">
                    {prov.inclusions.map((inc, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 rounded-xl bg-amber-50/50 border border-amber-100 text-xs text-amber-900">
                  <strong>Best Suited For: </strong>{prov.bestFit}
                </div>

                {prov.isInternal && (
                  <div className="pt-3 border-t border-surface-border flex flex-wrap items-center gap-3">
                    <Link
                      href="/locations/delhi/gst-return-filing"
                      className="bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all inline-flex items-center gap-1.5"
                    >
                      <span>Explore Delhi NCR GST Filing Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={siteConfig.links.whatsappUrl("GST Return Filing", "Delhi NCR")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>WhatsApp Delhi Desk</span>
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Tri-State NCR Specific Compliance Section */}
          <section className="bg-white rounded-2xl border border-surface-border p-6 sm:p-8 space-y-4 shadow-xs">
            <h2 className="text-lg sm:text-xl font-bold text-navy flex items-center gap-2">
              <Building className="w-5 h-5 text-brand-blue" />
              <span>Navigating Tri-State GST in Delhi, Noida & Gurgaon</span>
            </h2>
            <div className="text-xs sm:text-sm text-text-muted space-y-3 leading-relaxed">
              <p>
                Many businesses in the NCR region operate across state lines (e.g., registered office in Delhi, warehouse in Greater Noida, and sales office in Gurgaon). Under GST law:
              </p>
              <ul className="space-y-2 list-disc pl-5">
                <li>Goods moved between Delhi and UP or Haryana require <strong>E-Way Bills</strong> generated on the NIC e-way bill portal for values over ₹50,000.</li>
                <li>Inward supplies from one NCR state to another must be declared as <strong>Integrated GST (IGST)</strong> and matched against GSTR-2B before filing GSTR-3B.</li>
                <li>Software startups in Gurgaon exporting services overseas must file annual <strong>Form GST RFD-11 (Letter of Undertaking / LUT)</strong> to bill foreign clients at 0% tax.</li>
              </ul>
            </div>
          </section>

          {/* FAQs */}
          <section className="bg-white rounded-2xl border border-surface-border p-6 sm:p-8 space-y-4 shadow-xs">
            <h2 className="text-lg sm:text-xl font-bold text-navy flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-brand-blue" />
              <span>Frequently Asked Questions for Delhi NCR Businesses</span>
            </h2>
            <div className="space-y-3 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <h4 className="font-bold text-navy">How does cross-border Delhi NCR GST work between Delhi, Noida, and Gurgaon?</h4>
                <p className="text-text-muted">Delhi (07), Uttar Pradesh (09), and Haryana (06) are distinct GST jurisdictions. Supplies moving across state borders attract IGST and require an inter-state E-Way Bill above ₹50,000.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <h4 className="font-bold text-navy">What is the intra-state E-Way Bill limit in Delhi vs Noida and Gurugram?</h4>
                <p className="text-text-muted">Inside Delhi NCT, the intra-state E-Way Bill limit is ₹1,00,000. Inside UP (Noida/Ghaziabad) and Haryana (Gurugram/Faridabad), the intra-state limit is ₹50,000.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <h4 className="font-bold text-navy">Can Delhi startups register GST on co-working space addresses?</h4>
                <p className="text-text-muted">Yes—provided you submit the operator&apos;s Rent Agreement, utility bill, signed NOC, and specific desk/cabin allotment letter so state ward officers approve Form REG-01 cleanly.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <h4 className="font-bold text-navy">What are the monthly GST return filing charges in Delhi NCR?</h4>
                <p className="text-text-muted">Taxoras monthly GST retainers start at ₹499/month (Nil ₹299/mo) covering GSTR-1, GSTR-3B, and 100% GSTR-2B purchase matching.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <h4 className="font-bold text-navy">Can I file Delhi GST returns online without visiting the department?</h4>
                <p className="text-text-muted">Yes, 100% of GST filings (GSTR-1, GSTR-3B, GSTR-9) and tax payments are conducted online via gst.gov.in. Taxoras manages the complete digital workflow remotely.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <h4 className="font-bold text-navy">How quickly can Taxoras onboard my Delhi NCR business?</h4>
                <p className="text-text-muted">Onboarding takes 24 to 48 hours after sharing your GSTIN and invoices into your private encrypted folder, with written draft sign-off before every submission.</p>
              </div>
            </div>
            <p className="text-[11px] text-text-muted pt-2 border-t border-slate-100">
              Verified by Taxoras Compliance Research Desk against <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline">gst.gov.in</a> and <a href="https://www.cbic.gov.in/" target="_blank" rel="noopener noreferrer" className="text-brand-blue underline">cbic.gov.in</a>. Read our <Link href="/editorial-policy" className="text-brand-blue underline">Editorial Policy</Link>.
            </p>
          </section>

          {/* CTA Box */}
          <section className="bg-[#120D0A] text-white rounded-2xl p-8 sm:p-10 border border-[#2E221B] text-center space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              Get Specialist-Reviewed GST Compliance for Your Delhi NCR Business
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto">
              Protect your business from late fees and input tax credit mismatches. Fixed retainers starting from ₹499/month (Nil ₹299/mo).
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                href="/locations/delhi/gst-return-filing"
                className="bg-amber-500 hover:bg-amber-400 text-black text-xs sm:text-sm font-bold px-6 py-3 rounded-xl transition-all shadow-md"
              >
                Get Started with Delhi NCR Desk
              </Link>
              <a
                href={siteConfig.links.whatsappUrl("Delhi NCR GST Services")}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl transition-colors border border-white/20"
              >
                Chat on WhatsApp (+91 88103 81949)
              </a>
            </div>
          </section>

        </div>
      </main>

      <Footer />
      <FloatingWhatsApp location="Delhi NCR" />
    </div>
  );
}
