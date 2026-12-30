"use client";

import React, { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import {
  ShieldCheck,
  FileCheck2,
  CheckCircle2,
  Lock,
  ArrowRight,
  Mail,
  Phone,
  FolderLock,
  ClipboardList,
} from "lucide-react";

type ChecklistKey = "gst" | "tds" | "itr" | "accounting";

const CHECKLISTS: Record<
  ChecklistKey,
  { title: string; subtitle: string; items: { label: string; detail: string }[] }
> = {
  gst: {
    title: "Monthly / Quarterly GST Filing Checklist",
    subtitle: "Documents shared by active clients before the 8th (GSTR-1) and 17th (GSTR-3B) each month.",
    items: [
      { label: "Sales Invoice Register (Excel / Tally / Zoho)", detail: "B2B GSTIN-wise invoices, B2C summaries, HSN summary, and credit/debit notes." },
      { label: "Purchase Register & Vendor Bills", detail: "Used for 100% line-item matching against portal-generated GSTR-2B before claiming ITC." },
      { label: "E-Way Bill & E-Invoice Summary (if applicable)", detail: "Ensures outward supply figures match government NIC portal records with zero variance." },
      { label: "GST Portal OTP / EVC Approval", detail: "Every GSTR-1 and GSTR-3B is filed strictly after client sign-off on the draft tax challan." },
    ],
  },
  tds: {
    title: "Quarterly e-TDS Filing Checklist (24Q / 26Q / 27Q)",
    subtitle: "Documents shared before the 20th of the month following each quarter-end.",
    items: [
      { label: "TAN & TRACES Login Confirmation", detail: "Used for validating deductee PANs, verifying challans, and generating Form 16 / 16A." },
      { label: "Challan 281 Counterfoils (BSR Code, Date & Serial No.)", detail: "All monthly TDS deposit challans paid by the 7th of each month." },
      { label: "Deductee Party-Wise Ledger (PAN, Section, Amount)", detail: "Covers Section 192 salary (24Q) and 194C/194I/194J/194H vendor payments (26Q)." },
      { label: "Lower Deduction Certificates (if any)", detail: "Valid Section 197 certificates issued by the Income Tax Department." },
    ],
  },
  itr: {
    title: "Income Tax Return (ITR-1 to ITR-4) Checklist",
    subtitle: "Standard records reconciled against AIS, TIS, and Form 26AS before e-filing.",
    items: [
      { label: "PAN, Aadhaar & Active Bank Account Details", detail: "Required for pre-validation of refund bank account and e-verification on incometax.gov.in." },
      { label: "Form 16 / Form 16A / Capital Gains Statements", detail: "Broker P&L tax statements, dividend summaries, and interest certificates." },
      { label: "AIS / TIS & Form 26AS Verification", detail: "Cross-checked to prevent Section 143(1) defective return notices or tax credit mismatches." },
      { label: "Business P&L / Balance Sheet (for ITR-3 & ITR-4)", detail: "Bank statements and gross turnover proof for Section 44AD / 44ADA presumptive or regular filings." },
    ],
  },
  accounting: {
    title: "Monthly Bookkeeping & Bank Reconciliation Checklist",
    subtitle: "Shared monthly or fortnightly into your isolated client cloud folder.",
    items: [
      { label: "Current Account & Credit Card Statements (PDF + Excel)", detail: "Every bank debit and credit entry is matched and categorized with zero suspense balances." },
      { label: "Sales, Purchase & Expense Vouchers", detail: "Organized month-wise in Tally Prime or Zoho Books with GST & TDS applicability tagged." },
      { label: "Payroll, Rent & Loan EMI Schedules", detail: "Ensures accurate accrual entries, interest/principal split, and TDS compliance." },
      { label: "Debtors & Creditors Ageing Review", detail: "Monthly receivable/payable statement and Section 43B(h) MSME 45-day payment alerts." },
    ],
  },
};

export default function CustomerPortalPage() {
  const [activeTab, setActiveTab] = useState<ChecklistKey>("gst");
  const currentChecklist = CHECKLISTS[activeTab];

  return (
    <div className="min-h-screen flex flex-col bg-surface-bg text-text-main">
      <Navbar />

      <main className="flex-1 pb-16">
        {/* Header */}
        <section className="bg-white border-b border-surface-border py-10 sm:py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="text-xs font-bold text-teal bg-teal-light px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5" />
                    Private Client Onboarding Desk
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-navy tracking-tight">
                  Client Compliance Workspace &amp; Document Checklist
                </h1>
                <p className="text-xs sm:text-sm text-text-muted mt-2 max-w-2xl leading-relaxed">
                  For strict confidentiality, Taxoras does not host open public file-upload boxes. Every onboarded client receives an isolated, access-controlled cloud folder plus a dedicated WhatsApp &amp; email desk for sharing invoices, bank statements, and receiving official ARN / ITR-V / Form 27A receipts.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
                <a
                  href={siteConfig.links.whatsappUrl("Request Private Client Folder Access")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-3 rounded-xl transition-colors shadow-xs"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Request Workspace Access</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-navy border border-surface-border text-xs font-semibold px-5 py-2.5 rounded-xl transition-colors"
                >
                  <span>Contact Compliance Desk</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* How Workspace Access Works */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white rounded-2xl border border-surface-border p-6 shadow-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                <FolderLock className="w-5 h-5" />
              </div>
              <h2 className="text-sm font-bold text-navy">1. Isolated Encrypted Folder</h2>
              <p className="text-xs text-text-muted leading-relaxed">
                Once onboarded, we provision a private client-only folder organized by Financial Year (FY 2026–27 / FY 2027–28) so your records are never mixed with any other account.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-surface-border p-6 shadow-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center">
                <ClipboardList className="w-5 h-5" />
              </div>
              <h2 className="text-sm font-bold text-navy">2. Draft Computation Sign-Off</h2>
              <p className="text-xs text-text-muted leading-relaxed">
                Before filing any GSTR-1, GSTR-3B, TDS 24Q/26Q, or ITR, we send you a clear Excel/PDF tax summary and challan figure for written confirmation.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-surface-border p-6 shadow-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-teal-light text-teal flex items-center justify-center">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <h2 className="text-sm font-bold text-navy">3. Official Proof Archiving</h2>
              <p className="text-xs text-text-muted leading-relaxed">
                All filed ARN receipts, Challan 281 counterfoils, Form 27A receipts, and ITR-V acknowledgements are stored permanently in your private archive.
              </p>
            </div>
          </div>

          {/* Interactive Standard Document Checklists */}
          <section className="bg-white rounded-2xl border border-surface-border p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface-border pb-4">
              <div>
                <h2 className="text-lg font-bold text-navy">Standard Filing Document Checklists</h2>
                <p className="text-xs text-text-muted mt-1">
                  Prepare these exact documents before sending your monthly, quarterly, or annual batch to your Taxoras desk.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                {(
                  [
                    { key: "gst", label: "GST Returns" },
                    { key: "tds", label: "TDS (24Q/26Q)" },
                    { key: "itr", label: "Income Tax (ITR)" },
                    { key: "accounting", label: "Bookkeeping" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-3.5 py-2 rounded-xl transition-all ${
                      activeTab === tab.key
                        ? "bg-brand-blue text-white shadow-xs font-bold"
                        : "bg-slate-100 text-text-muted hover:text-navy"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-navy">{currentChecklist.title}</h3>
                <p className="text-xs text-text-muted mt-0.5">{currentChecklist.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentChecklist.items.map((item) => (
                  <div
                    key={item.label}
                    className="p-4 rounded-xl bg-slate-50 border border-surface-border flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-navy">{item.label}</p>
                      <p className="text-xs text-text-muted mt-1 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Direct Support & Security Links */}
          <section className="bg-slate-50 rounded-2xl border border-surface-border p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2 text-xs font-bold text-brand-blue uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Existing Client Support Channels</span>
              </div>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                Need a fresh folder link, lost a previous financial year&apos;s ARN receipt, or want to review our confidentiality standards? Reach our New Delhi compliance desk directly.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold text-navy">
                <a href={siteConfig.links.phoneUrl} className="inline-flex items-center gap-1.5 hover:text-brand-blue">
                  <Phone className="w-3.5 h-3.5 text-brand-blue" />
                  <span>{siteConfig.contact.phoneFormatted}</span>
                </a>
                <a href={siteConfig.links.emailUrl} className="inline-flex items-center gap-1.5 hover:text-brand-blue">
                  <Mail className="w-3.5 h-3.5 text-brand-blue" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/document-security"
                className="text-xs font-semibold bg-white border border-surface-border hover:border-brand-blue text-navy px-4 py-2.5 rounded-xl transition-colors"
              >
                Document Security Policy
              </Link>
              <Link
                href="/tools"
                className="text-xs font-semibold bg-brand-blue hover:bg-brand-blue-hover text-white px-4 py-2.5 rounded-xl transition-colors"
              >
                Free GST &amp; TDS Calculators
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
