"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/siteConfig";
import { BrandLogo } from "@/components/common/BrandLogo";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  FileText,
  Building,
  Coins,
  Receipt,
  Scale,
  Phone
} from "lucide-react";

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const serviceCategories = [
    {
      title: "GST Compliance",
      icon: <Receipt className="w-4 h-4 text-brand-blue" />,
      items: [
        { title: "GST Registration", slug: "gst-registration", shortDescription: "New GSTIN & Composition schemes" },
        { title: "GST Return Filing", slug: "gst-return-filing", shortDescription: "Monthly GSTR-1, 3B & 2B Matching" },
        { title: "GSTR-1 Filing", slug: "gstr-1-filing", shortDescription: "Outward supply & B2B invoices" },
        { title: "GSTR-3B Filing", slug: "gstr-3b-filing", shortDescription: "Tax settlement & ITC reconciliation" },
        { title: "GSTR-9 Annual Return", slug: "gst-annual-return-gstr-9", shortDescription: "Annual 9 & 9C reconciliation" },
        { title: "GST Nil Return Filing", slug: "gst-nil-return-filing", shortDescription: "Zero-sale monthly compliance" }
      ]
    },
    {
      title: "TDS Compliance",
      icon: <FileText className="w-4 h-4 text-teal" />,
      items: [
        { title: "TDS Return Filing", slug: "tds-return-filing", shortDescription: "Quarterly 24Q (Salary) & 26Q (Vendor)" },
        { title: "Form 24Q Filing", slug: "form-24q-filing", shortDescription: "Salary TDS & Form 16 prep" },
        { title: "Form 26Q Filing", slug: "form-26q-filing", shortDescription: "Vendor 194C, 194J, 194I & Form 16A" },
        { title: "TDS Payment Assistance", slug: "tds-payment", shortDescription: "Challan 281 verification & timing" },
        { title: "TDS Correction Filing", slug: "tds-correction-filing", shortDescription: "TRACES defaults & Conso revisions" }
      ]
    },
    {
      title: "Accounting & Bookkeeping",
      icon: <Coins className="w-4 h-4 text-indigo-400" />,
      items: [
        { title: "Bookkeeping Services", slug: "bookkeeping-services", shortDescription: "Tally, Zoho & Monthly Ledgers" },
        { title: "Day-to-Day Accounting", slug: "daily-accounting", shortDescription: "Sales, purchase & ledger entries" },
        { title: "Bank Reconciliation (BRS)", slug: "bank-reconciliation", shortDescription: "Matching statements with ledgers" },
        { title: "Balance Sheet & P&L", slug: "balance-sheet", shortDescription: "Year-end financial statements" }
      ]
    },
    {
      title: "Tax Returns & MSME",
      icon: <Scale className="w-4 h-4 text-amber-500" />,
      items: [
        { title: "Income Tax Return (ITR)", slug: "income-tax-return", shortDescription: "ITR-1 to 6 business & freelancer returns" },
        { title: "MSME / Udyam Registration", slug: "msme-udyam-registration", shortDescription: "Zero-fee government certificate setup" },
        { title: "Debtors & Creditors Reconcile", slug: "debtors-creditors-reconciliation", shortDescription: "Vendor aging & balance confirmation" }
      ]
    }
  ];

  const blogsWithInlineForm = [
    "/blog/top-gst-service-providers-in-india",
    "/blog/top-gst-service-providers-in-bangalore",
    "/blog/top-gst-service-providers-in-mumbai",
    "/blog/top-gst-service-providers-in-delhi-ncr",
    "/blog/gst-return-filing-charges-per-month-india",
    "/blog/cheap-gst-services-india-affordable-filing-comparison",
    "/blog/best-tds-filing-software-vs-online-etds-service-india",
    "/blog/gstr-9a-filing-meaning-applicability-status",
  ];

  const quoteHref =
    pathname === "/"
      ? "#enquire"
      : pathname.startsWith("/services/")
      ? "#service-enquiry"
      : pathname === "/contact"
      ? "#enquiry-form"
      : pathname.startsWith("/locations/") && pathname.split("/").filter(Boolean).length === 3
      ? "#enquiry-form"
      : blogsWithInlineForm.includes(pathname)
      ? "#blog-enquiry"
      : "/contact#enquiry-form";

  return (
    <div className="sticky top-0 pt-2.5 sm:pt-4 pb-2 z-50 w-full px-4 sm:px-6 lg:px-8 pointer-events-none transition-all duration-200">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        
        {/* Systematic Floating Glassmorphic Capsule Navbar */}
        <header
          className={`rounded-full transition-all duration-300 flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3 ${
            scrolled
              ? "bg-[#18120E]/95 backdrop-blur-2xl border border-surface-border shadow-2xl"
              : "bg-[#18120E]/90 backdrop-blur-xl border border-surface-border shadow-xl hover:shadow-2xl"
          }`}
        >
          {/* Logo with New Taxoras Branding */}
          <Link
            href="/"
            className="flex items-center shrink-0 group select-none"
            title="Taxoras Advisory & Compliance"
          >
            <BrandLogo variant="light" showTagline={false} />
          </Link>

          {/* Desktop Nav Items (Pill Capsule Layout Matching Reference) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 bg-[#120D0A]/90 p-1 rounded-full border border-surface-border">
            
            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1 ${
                  pathname.startsWith("/services") || servicesDropdownOpen
                    ? "bg-brand-blue text-white shadow-xs"
                    : "text-text-main hover:text-navy hover:bg-[#251C16]"
                }`}
                aria-expanded={servicesDropdownOpen}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {servicesDropdownOpen && (
                <div className="absolute left-0 top-full mt-3 w-[720px] bg-[#18120E]/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-surface-border p-5 grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                  <div className="col-span-2 pb-2 mb-1 border-b border-surface-border flex items-center justify-between">
                    <span className="text-xs font-bold text-navy uppercase tracking-wider flex items-center gap-1.5">
                      <Receipt className="w-3.5 h-3.5 text-brand-blue" />
                      Core Compliance & Accounting Services
                    </span>
                    <Link
                      href="/services"
                      onClick={() => setServicesDropdownOpen(false)}
                      className="text-xs font-semibold text-brand-blue hover:underline flex items-center gap-1"
                    >
                      View All 18 Services Directory <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                  {serviceCategories.map((group, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-2xl bg-[#140F0C] border border-surface-border ${
                        idx === 4 ? "col-span-2" : ""
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold text-navy mb-2">
                        {group.icon}
                        <span>{group.title}</span>
                      </div>
                      <div className="space-y-1">
                        {group.items.map((svc) => (
                          <Link
                            key={svc.slug}
                            href={`/services/${svc.slug}`}
                            onClick={() => setServicesDropdownOpen(false)}
                            className="block p-1.5 rounded-xl text-xs font-medium text-text-main hover:text-brand-blue hover:bg-[#241C16] transition-colors"
                          >
                            <span className="font-semibold text-navy">{svc.title}</span>
                            <span className="block text-[11px] text-text-muted line-clamp-1">
                              {svc.shortDescription}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Industries */}
            <Link
              href="/industries"
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                pathname === "/industries"
                  ? "bg-brand-blue text-white shadow-xs"
                  : "text-text-main hover:text-navy hover:bg-[#251C16]"
              }`}
            >
              Industries
            </Link>

            {/* Locations */}
            <Link
              href="/locations"
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                pathname.startsWith("/locations")
                  ? "bg-brand-blue text-white shadow-xs"
                  : "text-text-main hover:text-navy hover:bg-[#251C16]"
              }`}
            >
              Locations
            </Link>

            {/* Free Tools */}
            <Link
              href="/tools"
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                pathname.startsWith("/tools")
                  ? "bg-brand-blue text-white shadow-xs"
                  : "text-amber-300 hover:text-navy hover:bg-[#251C16]"
              }`}
            >
              Free Tools
            </Link>

            {/* Blog & Guides */}
            <Link
              href="/blog"
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                pathname.startsWith("/blog") || pathname.startsWith("/resources")
                  ? "bg-brand-blue text-white shadow-xs"
                  : "text-text-main hover:text-navy hover:bg-[#251C16]"
              }`}
            >
              Blog & Guides
            </Link>

            {/* About */}
            <Link
              href="/about"
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                pathname === "/about"
                  ? "bg-brand-blue text-white shadow-xs"
                  : "text-text-main hover:text-navy hover:bg-[#251C16]"
              }`}
            >
              About
            </Link>

            {/* Contact */}
            <Link
              href="/contact"
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                pathname === "/contact"
                  ? "bg-brand-blue text-white shadow-xs"
                  : "text-text-main hover:text-navy hover:bg-[#251C16]"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Buttons: Official WhatsApp + Get a Quote */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            {/* WhatsApp Capsule Button */}
            <a
              href={siteConfig.links.whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs font-bold px-4 py-2.5 rounded-full transition-all shadow-sm hover:shadow-md active:scale-95"
              title="Chat with us on WhatsApp: +91 88103 81949"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>

            {/* Get a Quote Capsule Button */}
            <a
              href={quoteHref}
              className="inline-flex items-center gap-1.5 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold px-4 py-2.5 rounded-full transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Actions: WhatsApp Icon + Hamburger Pill */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={siteConfig.links.whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-[#25D366] text-white shadow-sm"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full text-navy hover:bg-[#251C16] focus:outline-none transition-colors border border-slate-200"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </header>

        {/* Mobile Slide-out Menu: Rounded Glass Card */}
        {mobileMenuOpen && (
          <div className="mt-3 bg-[#18120E]/95 backdrop-blur-2xl rounded-3xl border border-surface-border shadow-2xl p-5 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200 pointer-events-auto">
            <div className="flex flex-col space-y-1.5 text-xs font-bold text-navy">
              <Link
                href="/#services"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-2xl hover:bg-[#251C16] flex items-center justify-between"
              >
                <span>Services (10 Categories)</span>
                <ArrowRight className="w-3.5 h-3.5 text-text-muted" />
              </Link>
              <Link
                href="/industries"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-2xl hover:bg-[#251C16] flex items-center justify-between"
              >
                <span>Industries</span>
                <ArrowRight className="w-3.5 h-3.5 text-text-muted" />
              </Link>
              <Link
                href="/locations"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-2xl hover:bg-[#251C16] flex items-center justify-between"
              >
                <span>Locations (India Hubs)</span>
                <ArrowRight className="w-3.5 h-3.5 text-text-muted" />
              </Link>
              <Link
                href="/tools"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-2xl hover:bg-[#251C16] flex items-center justify-between text-amber-300 font-semibold"
              >
                <span>Free GST &amp; TDS Calculators</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
              </Link>
              <Link
                href="/blog"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-2xl hover:bg-[#251C16] flex items-center justify-between"
              >
                <span>Blog & Compliance Guides</span>
                <ArrowRight className="w-3.5 h-3.5 text-text-muted" />
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-2xl hover:bg-[#251C16] flex items-center justify-between"
              >
                <span>About Us</span>
                <ArrowRight className="w-3.5 h-3.5 text-text-muted" />
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-2xl hover:bg-[#251C16] flex items-center justify-between"
              >
                <span>Contact Office</span>
                <ArrowRight className="w-3.5 h-3.5 text-text-muted" />
              </Link>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <a
                href={siteConfig.links.whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white text-xs font-bold py-3 rounded-full shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Enquire on WhatsApp</span>
              </a>

              <a
                href={quoteHref}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold py-3 rounded-full shadow-md"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
