import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { BookOpen, ArrowRight, Calendar, Clock, ShieldCheck, Scale, FileText, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog & Compliance Guides — GST, TDS, ITR & Accounting",
  description:
    "Expert articles and statutory compliance guides on GST amnesty schemes, Section 16(4) ITC deadlines, Section 44AD/44ADA presumptive taxation, and top GST service provider benchmarks.",
  keywords: ["GST amnesty scheme", "Section 16(4) ITC deadline", "Section 44AD presumptive taxation", "best GST services India"],
  alternates: {
    canonical: "https://www.taxoras.online/blog",
  },
  openGraph: {
    title: "Taxoras Blog — GST, ITC & Presumptive Tax Guides (2026)",
    description: "Statutory guides on GST amnesty, ITC deadlines and 44AD/44ADA for Indian businesses.",
    url: "https://www.taxoras.online/blog",
    type: "website",
    locale: "en_IN",
    siteName: "Taxoras Advisory & Compliance",
    images: [{ url: "https://www.taxoras.online/opengraph-image", width: 1200, height: 630, alt: "Taxoras Blog & Compliance Guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Taxoras Blog — GST & Tax Guides",
    description: "Expert GST and tax compliance articles for Indian MSMEs.",
    images: ["https://www.taxoras.online/opengraph-image"],
  },
};

interface ArticleItem {
  title: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  badge?: string;
  featured?: boolean;
}

const BLOG_ARTICLES: ArticleItem[] = [
  {
    title: "Searching for a 'GST Registration or Filing Consultant Near Me'? Why Online Filing Saves 50%+ Fees (2026)",
    slug: "/blog/online-gst-registration-return-filing-consultant-near-me-india",
    category: "Pan-India Online GST Desk",
    date: "December 2026",
    readTime: "7 min read",
    summary:
      "Compare local offline GST offices vs 100% online GSTIN registration (₹999 fixed, govt fee ₹0) and monthly GSTR-1 + GSTR-3B + 100% GSTR-2B matching from ₹799/mo across every PIN code in India.",
    badge: "Pan-India Near-Me Guide",
    featured: true,
  },
  {
    title: "Form 24Q vs Form 26Q Difference: Meaning, Sections, Due Dates & Online Filing (2026)",
    slug: "/blog/form-24q-vs-26q-difference-due-dates-tds-filing-guide",
    category: "Direct Tax & Employer TDS",
    date: "December 2026",
    readTime: "6 min read",
    summary:
      "Clear side-by-side breakdown of Form 24Q (Employee Salary TDS) vs Form 26Q (Contractor, Professional & Rent TDS), Form 16 vs 16A certificates, and ₹999/quarter online filing.",
    badge: "24Q vs 26Q Comparison",
    featured: false,
  },
  {
    title: "Affordable Tax Return Preparation & 24–48h Online Accountant Services in India (2026)",
    slug: "/blog/affordable-tax-return-preparation-24-hour-online-accountant-india",
    category: "ITR & Cloud Accounting",
    date: "December 2026",
    readTime: "6 min read",
    summary:
      "How startups, freelancers, and MSMEs across Bengaluru, Delhi NCR, Mumbai & India get ITR filing from ₹699, GST from ₹799/mo, and day-to-day Zoho/Tally bookkeeping from ₹1,499/mo.",
    badge: "24–48h SLA Accounting",
    featured: false,
  },
  {
    title: "State-Wise E-Way Bill Threshold Limits in India (2026): Maharashtra, Rajasthan & SKD/CKD Rules",
    slug: "/blog/state-wise-eway-bill-limit-india-rajasthan-maharashtra-skd-ckd-rules",
    category: "GST Logistics & E-Way Bill",
    date: "December 2026",
    readTime: "7 min read",
    summary:
      "Complete 2026 intra-state vs inter-state E-Way Bill threshold table (Maharashtra ₹1L, Rajasthan ₹1L/₹2L, Delhi ₹1L, WB ₹50k) plus CGST Rule 55(5) SKD/CKD multi-vehicle rules.",
    badge: "State Limits & SKD/CKD",
    featured: false,
  },
  {
    title: "GSTR-9 & GSTR-9C Turnover Limit, Applicability, Format & RET00009 Error Fix (2026)",
    slug: "/blog/gstr-9c-applicability-turnover-limit-ret00009-error-fix",
    category: "GST Annual Audit & Limits",
    date: "December 2026",
    readTime: "8 min read",
    summary:
      "Exact ₹2 Crore and ₹5 Crore turnover thresholds under Section 44, complete 6-part GSTR-9 table structure, self-certified GSTR-9C filing steps, and fixing portal error RET00009.",
    badge: "31 Dec Deadline Pillar",
    featured: true,
  },
  {
    title: "Best TDS Filing Software in India vs ₹999/Quarter Managed e-TDS Service (2026)",
    slug: "/blog/best-tds-filing-software-vs-online-etds-service-india",
    category: "Direct Tax & TDS Tools",
    date: "December 2026",
    readTime: "7 min read",
    summary:
      "Compare NSDL RPU, Winman, Saral TDS, CompuTax, and ClearTDS across Bengaluru, Chennai & Kolkata against Taxoras ₹999/quarter done-for-you Form 24Q/26Q e-TDS service.",
    badge: "Software vs Managed",
    featured: false,
  },
  {
    title: "Online Accounts, GSTR-2B, E-Commerce TCS & Bank Reconciliation Services in India (2026)",
    slug: "/blog/gst-tds-tcs-accounts-reconciliation-services-india",
    category: "Reconciliation & E-Way Bills",
    date: "December 2026",
    readTime: "7 min read",
    summary:
      "5-way monthly business reconciliation: GSTR-2B ITC, Amazon/Flipkart Section 52 TCS cash credits, Bank BRS, 43B(h) vendor aging, and Rajasthan ₹1L/₹2L E-Way Bill limits.",
    badge: "5-Way Reconciliation",
    featured: false,
  },
  {
    title: "NRI & Overseas Founders Guide: Affordable India ITR, GST Export LUT & Cloud Bookkeeping (2026)",
    slug: "/blog/nri-foreign-business-india-tax-itr-gst-bookkeeping-services",
    category: "NRI & Cross-Border Desk",
    date: "December 2026",
    readTime: "7 min read",
    summary:
      "100% digital Indian ITR-2/3 filing, GST RFD-11 Export LUT, TDS 24Q/26Q, and Zoho/Tally bookkeeping for NRIs and overseas founders in the US, UAE, Canada, UK, Singapore & Australia.",
    badge: "Global & NRI Desk",
    featured: false,
  },
  {
    title: "What is GSTR-9A? Applicability, Status Update & How to File Online (2026 Guide)",
    slug: "/blog/gstr-9a-filing-meaning-applicability-status",
    category: "GST Annual & Composition",
    date: "December 2026",
    readTime: "7 min read",
    summary:
      "Check GSTR-9A applicability, discontinuation status from FY 2019-20 onwards, GSTR-4 vs GSTR-9A difference, and step-by-step GST portal filing for legacy periods.",
    badge: "Trending Query Guide",
    featured: true,
  },
  {
    title: "Total TDS by Employer of PAN for Qtr Ending: Exact Meaning & What to Do (2026)",
    slug: "/blog/total-tds-by-employer-of-pan-for-qtr-ending-meaning",
    category: "TDS & Income Tax",
    date: "December 2026",
    readTime: "6 min read",
    summary:
      "Received an Income Tax CPC SMS saying 'Total TDS by Employer of PAN for Qtr ending...'? Understand exact meaning, cumulative TDS, Form 26AS checks, and when TDS applies.",
    badge: "CPC SMS Explainer",
    featured: false,
  },
  {
    title: "Best gst.gov.in Alternatives in India: DIY Software vs Assisted GST Filing (2026)",
    slug: "/blog/gst-portal-alternatives-india-diy-vs-assisted-filing",
    category: "GST Tools & Platforms",
    date: "December 2026",
    readTime: "7 min read",
    summary:
      "Compare the official GST Offline Tool, TallyPrime, Zoho Books, ClearTax, and Taxoras managed GST compliance starting at ₹799/month.",
    badge: "Platform Comparison",
    featured: false,
  },
  {
    title: "GSTR-2A vs GSTR-2B Difference: How to Reconcile ITC in GSTR-3B & Avoid DRC-01C Notices (2026 Guide)",
    slug: "/blog/gstr-2a-vs-2b-itc-reconciliation-guide",
    category: "GST & ITC Reconciliation",
    date: "November 2026",
    readTime: "9 min read",
    summary:
      "Statutory comparison of GSTR-2A vs static GSTR-2B under Section 16(2)(aa), step-by-step monthly purchase matching workflow, and how Taxoras prevents automated DRC-01C notices from ₹799/mo.",
    badge: "High-Impact Reconciliation",
    featured: true,
  },
  {
    title: "GST Notice Reply for DRC-01B & DRC-01C: Tax Mismatch Notice Reply Format & Process (2026 Guide)",
    slug: "/blog/gst-notice-reply-drc-01b-drc-01c-guide",
    category: "GST Notice & Audit Support",
    date: "November 2026",
    readTime: "10 min read",
    summary:
      "Complete statutory guide on answering automated GST liability and ITC mismatch notices DRC-01B & DRC-01C within the 7-day window. Reason codes breakdown, reply templates, and GSTR-1 unblocking.",
    badge: "Urgent Compliance",
    featured: false,
  },
  {
    title: "GST Return Filing Charges Per Month in India: Complete Cost Guide 2026",
    slug: "/blog/gst-return-filing-charges-per-month-india",
    category: "GST Pricing & National Guide",
    date: "November 2026",
    readTime: "10 min read",
    summary:
      "Understand monthly GST return filing charges in India for 2026, comparing nil returns, micro retailers, growing businesses, and how Taxoras delivers guaranteed affordable retainers from ₹799/month.",
    badge: "Main Featured Pillar",
    featured: true,
  },
  {
    title: "How Much Does GST Return Filing Cost Per Month in India? Complete 2026 Guide",
    slug: "/blog/gst-return-filing-cost-per-month-in-india",
    category: "Pricing & Comparison",
    date: "November 2026",
    readTime: "9 min read",
    summary:
      "Discover true monthly GST return filing costs, pricing factors, GSTR-2B purchase matching, and how to avoid misleading ₹299/mo budget traps.",
    badge: "Cost Transparency",
    featured: false,
  },
  {
    title: "Looking for GST Filing Services in Noida? Here's What You Should Know",
    slug: "/blog/gst-filing-services-in-noida",
    category: "Noida Commercial Hub",
    date: "November 2026",
    readTime: "9 min read",
    summary:
      "A complete guide to professional GST filing and registration services in Noida. Sector 62 & 63 IT exports, UP Commercial Tax rules, and retainers from ₹799/mo.",
    badge: "Noida Spotlight",
    featured: false,
  },
  {
    title: "How to File TDS Returns Online for 24Q and 26Q: Step-by-Step Guide (2026)",
    slug: "/blog/tds-return-filing-24q-26q-online",
    category: "Direct Tax & TDS",
    date: "November 2026",
    readTime: "11 min read",
    summary:
      "Complete step-by-step tutorial on filing Form 24Q (salaries) and Form 26Q (vendor retainers) online, Challan 281 verification, Section 234E late fees, and 2026 Form 138/140 rules.",
    badge: "High Impact Direct Tax",
    featured: false,
  },
  {
    title: "Udyam Registration Online Charges in India: What Does It Really Cost? (2026)",
    slug: "/blog/udyam-registration-online-charges-india",
    category: "MSME Compliance",
    date: "November 2026",
    readTime: "8 min read",
    summary:
      "The official government fee is ₹0 (free). Learn how to avoid fake scam portals, revised MSME investment and turnover limits, and Section 43B(h) payment protections.",
    badge: "Zero-Fee Official Guide",
    featured: false,
  },
  {
    title: "Bank Reconciliation Service for Small Business: Costs, Benefits & What to Expect",
    slug: "/blog/bank-reconciliation-service-for-small-business",
    category: "Accounting & Cash Flow",
    date: "November 2026",
    readTime: "8 min read",
    summary:
      "Explore how professional bank reconciliation helps MSMEs eliminate cash book differences, detect fraud, verify TDS Challan 281 payments, and prepare audit-ready accounts.",
    badge: "Audit & BRS",
    featured: false,
  },
  {
    title: "Looking for GST Registration Services in Delhi? Complete Guide",
    slug: "/blog/gst-registration-services-in-delhi",
    category: "Delhi Commercial Hub",
    date: "November 2026",
    readTime: "9 min read",
    summary:
      "Get expert assistance with Delhi GST registration. Turnover thresholds, co-working space address proof validation, Trade & Taxes DVAT ward queries, and retainers from ₹999.",
    badge: "Delhi NCR Spotlight",
    featured: false,
  },
  {
    title: "GST Return Filing Charges Per Month in Noida (2026): Cheap GST Filing, Registration & TDS Return Filing 24Q 26Q Online",
    slug: "/blog/gst-return-filing-charges-per-month-noida",
    category: "GST Pricing & Noida Compliance",
    date: "October 2026",
    readTime: "9 min read",
    summary:
      "A complete guide to GST return filing charges per month in Noida, comparing cheap GST filing services, GST registration consultant fees, and quarterly TDS return filing 24Q 26Q online with Taxoras.",
    badge: "Regional Pillar",
    featured: false,
  },
  {
    title: "Top 10 Best GST Services in India: Complete Review, Pricing & Comparison (2026)",
    slug: "/blog/top-gst-service-providers-in-india",
    category: "Market Comparison",
    date: "October 2026",
    readTime: "12 min read",
    summary:
      "An authoritative 2026 evaluation comparing India's top 10 GST service providers, aggregators, and boutique firms. Compare published pricing, invoice limits, GSTR-2B matching, and Taxoras value for MSMEs.",
    badge: "Editor's Choice Pillar",
    featured: false,
  },
  {
    title: "Top 10 Best GST Service Providers in Bangalore: 2026 Reviews & Pricing Comparison",
    slug: "/blog/top-gst-service-providers-in-bangalore",
    category: "Bangalore Tech Hub",
    date: "October 2026",
    readTime: "11 min read",
    summary:
      "Complete ranking of Bangalore's leading GST consultants for startups, SaaS exporters, and MSMEs. Compare export LUT filings (RFD-11), co-working space registrations, and retainers from ₹799/mo.",
    badge: "Bangalore Spotlight",
    featured: false,
  },
  {
    title: "Top 10 Best GST Service Providers in Mumbai: 2026 Review & Pricing Comparison",
    slug: "/blog/top-gst-service-providers-in-mumbai",
    category: "Mumbai Financial Capital",
    date: "October 2026",
    readTime: "12 min read",
    summary:
      "Authoritative 2026 evaluation comparing Mumbai's top 10 GST consultants, CA practices, and platforms for traders, media agencies, and MSMEs. Maharashtra PT coordination, 2B matching, and retainers from ₹799/mo.",
    badge: "Mumbai Commercial Hub",
    featured: false,
  },
  {
    title: "Top 10 Best GST Service Providers in Delhi NCR: 2026 Review & Pricing Comparison",
    slug: "/blog/top-gst-service-providers-in-delhi-ncr",
    category: "Delhi NCR Commercial Hub",
    date: "October 2026",
    readTime: "11 min read",
    summary:
      "Complete ranking of Delhi NCR's top GST consultants across Delhi, Noida, and Gurgaon. Navigating tri-state compliance, cross-border E-way bills, Okhla manufacturers, and retainers from ₹799/mo.",
    badge: "Delhi NCR Spotlight",
    featured: false,
  },
  {
    title: "Cheapest GST Services in India: Low-Cost GST Registration & Filing Price Comparison (2026)",
    slug: "/blog/cheap-gst-services-india-affordable-filing-comparison",
    category: "Pricing & Value",
    date: "October 2026",
    readTime: "10 min read",
    summary:
      "Unmasking the ₹299/mo trap: Compare real costs across 8 provider models, hidden surcharges for GSTR-2B purchase matching, and how Taxoras delivers genuine all-inclusive compliance at ₹799/mo.",
    badge: "Cost Transparency",
    featured: false,
  },
  {
    title: "Best MSME Udyam Registration Service in India: Online Application & Free Guide (2026)",
    slug: "/blog/best-msme-udyam-registration-service-online-guide",
    category: "MSME Compliance",
    date: "October 2026",
    readTime: "9 min read",
    summary:
      "Statutory guide to zero-fee Udyam registration, avoiding fake scam portals, accurate 5-digit NIC mapping, and how Section 43B(h) protects your payments within 45 days.",
    badge: "High Impact MSME",
    featured: false,
  },
  {
    title: "GST Amnesty Scheme & Late Fee Waiver Rules: Complete Eligibility & Relief Guide (2026)",
    slug: "/blog/gst-amnesty-scheme-late-fee-waiver-rules",
    category: "GST Amnesty",
    date: "October 2026",
    readTime: "9 min read",
    summary:
      "Statutory breakdown of GST late fee caps for GSTR-3B, GSTR-4, and GSTR-9. Step-by-step procedure to revive cancelled GSTINs and clear pending returns without penalty.",
    badge: "Trending Statutory Guide",
    featured: false,
  },
  {
    title: "Section 16(4) ITC Deadline Updates & Retrospective Relief: Law & Reconciliation Guide (2026)",
    slug: "/blog/section-16-4-itc-deadline-updates",
    category: "ITC & Audit",
    date: "October 2026",
    readTime: "11 min read",
    summary:
      "Master the 30th November statutory ITC cutoff date, landmark retrospective relief under Sections 16(5) & 16(6), Rule 37A reversal compliance, and automated 2B reconciliation.",
    badge: "High Impact Compliance",
    featured: false,
  },
  {
    title: "Section 44AD & 44ADA Presumptive Taxation Scheme: Limits, Rates & Savings Guide (2026)",
    slug: "/blog/presumptive-taxation-section-44ad-44ada-guide",
    category: "Direct Tax & Freelancers",
    date: "October 2026",
    readTime: "10 min read",
    summary:
      "Complete guide to presumptive taxation for businesses (up to ₹3 Cr at 6%/8%) and professionals (up to ₹75 L at 50%). Zero books of accounts, ITR-4 filing, and single advance tax rule.",
    badge: "MSME & Creator Tax",
    featured: false,
  },
];

const RESOURCE_GUIDES: ArticleItem[] = [
  {
    title: "GST Registration in India: Documents, Eligibility & Process Guide",
    slug: "/resources/gst-registration-india-documents-process",
    category: "GST Guides",
    date: "October 2026",
    readTime: "6 min read",
    summary:
      "A detailed roadmap to GST registration for Indian businesses. Learn statutory turnover thresholds, entity-wise document checklists, and common application pitfalls.",
  },
  {
    title: "Understanding GSTR-1 and GSTR-3B: Filing Differences & ITC Alignment",
    slug: "/resources/understanding-gstr-1-and-gstr-3b",
    category: "GST Compliance",
    date: "October 2026",
    readTime: "8 min read",
    summary:
      "Understand why outward supplies in GSTR-1 and tax settlement in GSTR-3B must align under Rule 88C to avoid scrutiny notices and blocked ITC.",
  },
  {
    title: "Udyam / MSME Registration: Eligibility Checklist & Portal Process",
    slug: "/resources/udyam-registration-eligibility-checklist",
    category: "Registrations",
    date: "October 2026",
    readTime: "5 min read",
    summary:
      "Complete guide to zero-fee Udyam registration on the official government portal. Avoid scam websites and unlock priority banking benefits.",
  },
  {
    title: "What is TDS and When Does it Apply? Sections 192, 194C & 194J Guide",
    slug: "/resources/what-is-tds-and-when-does-it-apply",
    category: "Taxation",
    date: "October 2026",
    readTime: "7 min read",
    summary:
      "Demystifying quarterly tax deducted at source rules for salaries and commercial vendor contracts under Sections 192, 194C, and 194J.",
  },
];

export default function BlogIndexPage() {
  const featuredArticle = BLOG_ARTICLES.find((a) => a.featured) || BLOG_ARTICLES[0];
  const otherBlogArticles = BLOG_ARTICLES.filter((a) => !a.featured);

  return (
    <div className="min-h-screen flex flex-col bg-[#120D0A] text-[#FAF4EF] font-sans selection:bg-amber-500/20 selection:text-amber-300">
      <Navbar />

      <main className="flex-1 pb-20">
        {/* Header */}
        <header className="border-b border-surface-border bg-gradient-to-b from-[#1B1410] to-[#120D0A] py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 bg-amber-950/60 border border-amber-600/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              Taxoras Compliance Intelligence &amp; Regulatory Guides
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Knowledge Hub for Indian Businesses
            </h1>
            <p className="text-sm sm:text-base text-[#DDD0C5] leading-relaxed max-w-2xl mx-auto">
              Statutory analysis, competitive benchmarks, and practical tax guides to help MSMEs, startups, and professionals navigate Indian taxation without penalties.
            </p>
          </div>
        </header>

        {/* Articles List Container */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
          
          {/* Featured Article Card */}
          <section>
            <div className="bg-gradient-to-br from-[#251A13] via-[#1B1410] to-[#16100C] border border-amber-600/30 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden group">
              <div className="flex flex-wrap items-center gap-3 text-xs mb-3">
                <span className="bg-amber-400 text-slate-950 font-bold px-3 py-1 rounded-full uppercase tracking-wider text-[11px]">
                  {featuredArticle.badge}
                </span>
                <span className="text-[#DDD0C5] flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" /> {featuredArticle.date}
                </span>
                <span>•</span>
                <span className="text-[#DDD0C5] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-400" /> {featuredArticle.readTime}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3 group-hover:text-amber-400 transition-colors">
                <Link href={featuredArticle.slug}>{featuredArticle.title}</Link>
              </h2>

              <p className="text-xs sm:text-sm text-[#DDD0C5] leading-relaxed max-w-3xl mb-6">
                {featuredArticle.summary}
              </p>

              <Link
                href={featuredArticle.slug}
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition-all shadow-md"
              >
                <span>Read Full Research &amp; Comparison</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* Core Blog Guides Section */}
          <section className="space-y-6">
            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <Scale className="w-5 h-5 text-amber-400" />
                Latest Regulatory Guides &amp; Tax Updates
              </h2>
              <span className="text-xs text-[#DDD0C5]">{otherBlogArticles.length} In-Depth Guides</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherBlogArticles.map((article) => (
                <article
                  key={article.slug}
                  className="bg-[#1B1410] rounded-2xl border border-surface-border p-5 shadow-xs hover:border-amber-500/50 hover:shadow-lg transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-amber-300 bg-amber-950/60 border border-amber-600/30 px-2 py-0.5 rounded-md text-[10px]">
                        {article.category}
                      </span>
                      <span className="text-[#DDD0C5] text-[11px]">{article.readTime}</span>
                    </div>

                    <h3 className="text-sm font-bold text-white tracking-tight group-hover:text-amber-400 transition-colors leading-snug">
                      <Link href={article.slug}>{article.title}</Link>
                    </h3>

                    <p className="text-xs text-[#DDD0C5] leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-surface-border flex items-center justify-between text-xs">
                    <span className="text-[11px] text-[#DDD0C5]">{article.date}</span>
                    <Link
                      href={article.slug}
                      className="font-semibold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Educational Resources & Checklists */}
          <section className="space-y-6">
            <div className="flex items-center justify-between border-b border-surface-border pb-3">
              <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" />
                Foundational Compliance Walkthroughs
              </h2>
              <Link href="/resources" className="text-xs font-semibold text-amber-400 hover:text-amber-300">
                View All Resources →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {RESOURCE_GUIDES.map((resource) => (
                <article
                  key={resource.slug}
                  className="bg-[#1B1410] rounded-2xl border border-surface-border p-5 shadow-xs hover:border-amber-500/40 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#DDD0C5]">
                      <span className="font-semibold text-[#DDD0C5] bg-[#120D0A] px-2 py-0.5 rounded border border-surface-border text-[11px]">
                        {resource.category}
                      </span>
                      <span>{resource.readTime}</span>
                    </div>

                    <h3 className="text-sm font-bold text-white tracking-tight hover:text-amber-400 transition-colors leading-snug">
                      <Link href={resource.slug}>{resource.title}</Link>
                    </h3>

                    <p className="text-xs text-[#DDD0C5] leading-relaxed line-clamp-2">
                      {resource.summary}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-surface-border flex items-center justify-between text-xs">
                    <span className="text-[11px] text-[#DDD0C5]">{resource.date}</span>
                    <Link
                      href={resource.slug}
                      className="font-semibold text-amber-400 hover:underline inline-flex items-center gap-1"
                    >
                      <span>Open Checklist</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Explore More Card */}
          <div className="bg-gradient-to-br from-[#1B1410] to-[#120D0A] rounded-2xl border border-surface-border p-8 text-center shadow-xs space-y-3">
            <h3 className="text-lg font-bold text-white">
              Need Personalized Guidance for Your Business?
            </h3>
            <p className="text-xs sm:text-sm text-[#DDD0C5] max-w-lg mx-auto leading-relaxed">
              Our tax consultants audit your GST returns, TDS deductions, and advance tax schedules with zero outsourced delays.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-all shadow-md"
              >
                <span>Compare Pricing Plans</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/resources"
                className="inline-flex items-center gap-2 bg-[#251A13] hover:bg-[#302219] text-white border border-surface-border text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-colors"
              >
                <span>Educational Resource Library</span>
              </Link>
            </div>
          </div>

        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
