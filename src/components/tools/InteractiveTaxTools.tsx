"use client";

import React, { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { Calculator, CheckCircle2, AlertTriangle, ArrowRight, FileCheck2, Receipt } from "lucide-react";

export function InteractiveTaxTools() {
  // Tool 1: GSTR-9 / 9A / 9C / GSTR-4 Checker
  const [scheme, setScheme] = useState<"composition" | "regular" | "switched">("composition");
  const [fyGroup, setFyGroup] = useState<"current" | "fy19_24" | "legacy17_19">("current");
  const [turnoverSlab, setTurnoverSlab] = useState<"upto2cr" | "2to5cr" | "above5cr">("upto2cr");

  // Tool 2: GST Late Fee & Section 50 Interest Calculator
  const [isNilGst, setIsNilGst] = useState(false);
  const [daysLateGst, setDaysLateGst] = useState(30);
  const [netCashTax, setNetCashTax] = useState(25000);
  const [gstCapSlab, setGstCapSlab] = useState<"upto1_5cr" | "1_5to5cr" | "above5cr">("upto1_5cr");

  // Tool 3: TDS Section Rate & 234E Late Fee Calculator
  const [tdsSection, setTdsSection] = useState("194C_IND");
  const [paymentAmount, setPaymentAmount] = useState(100000);
  const [hasPan, setHasPan] = useState(true);
  const [tdsDaysLate, setTdsDaysLate] = useState(0);

  // Compute Tool 1 result
  const getAnnualReturnVerdict = () => {
    if (scheme === "composition") {
      if (fyGroup === "legacy17_19") {
        return {
          badge: "Legacy FY 2017-18 / 2018-19 Rule",
          form: "Form GSTR-9A (Optional Exemption Applied)",
          dueDate: "Historical Period (Check Portal Notice Status)",
          summary:
            "Form GSTR-9A was the Composition annual return only for FY 2017-18 and FY 2018-19 (made optional up to ₹2 Cr via Notification 47/2019-CT). If you have a pending departmental notice for those years, verify on gst.gov.in > Services > Returns > Annual Return.",
          feeNote: "Taxoras Assisted Check & Filing: From ₹999",
        };
      }
      return {
        badge: "GSTR-9A Discontinued — Replaced by GSTR-4",
        form: "File Annual Form GSTR-4 (+ Quarterly CMP-08)",
        dueDate: "30th June following end of Financial Year",
        summary:
          "Do NOT look for GSTR-9A for FY 2019-20 onwards — the Government abolished GSTR-9A. Composition taxpayers must file quarterly tax statements in Form CMP-08 and ONE consolidated annual return in Form GSTR-4.",
        feeNote: "Taxoras Annual GSTR-4 + CMP-08 Assistance: From ₹999",
      };
    }

    if (scheme === "switched") {
      return {
        badge: "Dual Scheme Transition Year",
        form: "Form GSTR-4 (Composition Period) + Form GSTR-9 (Regular Period, if > ₹2 Cr)",
        dueDate: "GSTR-4 by 30th June | GSTR-9 by 31st December",
        summary:
          "Because you switched between Composition and Regular GST during the year, transactions for the composition months report in Annual GSTR-4, while regular months consolidate in Form GSTR-9 (mandatory if aggregate turnover exceeded ₹2 Crore) plus ITC transition check (ITC-01 / ITC-03).",
        feeNote: "Taxoras Dual-Period Annual Reconciliation: From ₹1,999",
      };
    }

    // Regular Taxpayer
    if (turnoverSlab === "upto2cr") {
      return {
        badge: "Exempt / Optional Category",
        form: "Form GSTR-9 Optional (Exempt up to ₹2 Crore Turnover)",
        dueDate: "31st December (if filing voluntarily to reconcile 2B/3B)",
        summary:
          "Regular taxpayers with aggregate PAN-India turnover up to ₹2 Crore are exempted from mandatory GSTR-9 filing. However, ensure all monthly GSTR-1 and GSTR-3B variances were corrected before 30th November.",
        feeNote: "Monthly GSTR-1 + 3B + 2B Retainer: ₹799/mo | Voluntary GSTR-9: ₹1,999",
      };
    }
    if (turnoverSlab === "2to5cr") {
      return {
        badge: "Mandatory GSTR-9 (No 9C Required)",
        form: "Form GSTR-9 Mandatory (GSTR-9C Exempt)",
        dueDate: "31st December following end of Financial Year",
        summary:
          "Aggregate turnover between ₹2 Crore and ₹5 Crore requires mandatory Form GSTR-9 filing (Table 8A vs GSTR-2B & books match). Self-certified Form GSTR-9C is NOT required up to ₹5 Crore. Rationalized late fee cap: ₹50/day up to 0.04% of turnover.",
        feeNote: "Taxoras GSTR-9 12-Month Reconciliation & Filing: From ₹2,499",
      };
    }
    return {
      badge: "Mandatory GSTR-9 + GSTR-9C Audit Reconciliation",
      form: "Form GSTR-9 + Self-Certified Form GSTR-9C Mandatory",
      dueDate: "31st December following end of Financial Year",
      summary:
        "Aggregate turnover exceeding ₹5 Crore requires BOTH Form GSTR-9 and self-certified reconciliation statement Form GSTR-9C reconciling audited financial statements with annual GST declarations.",
      feeNote: "Taxoras GSTR-9 + GSTR-9C Complete Schedule Preparation: Custom Quote",
    };
  };

  const verdict = getAnnualReturnVerdict();

  // Compute Tool 2 result
  const dailyRate = isNilGst ? 20 : 50; // CGST+SGST combined
  const maxCap = isNilGst
    ? 500
    : gstCapSlab === "upto1_5cr"
    ? 2000
    : gstCapSlab === "1_5to5cr"
    ? 5000
    : 10000;
  const rawLateFee = Math.max(0, daysLateGst) * dailyRate;
  const cappedLateFee = daysLateGst <= 0 ? 0 : Math.min(rawLateFee, maxCap);
  const interestSec50 = isNilGst || netCashTax <= 0 || daysLateGst <= 0
    ? 0
    : Math.round((netCashTax * 0.18 * daysLateGst) / 365);
  const totalGstPenalty = cappedLateFee + interestSec50;

  // Compute Tool 3 result
  const TDS_RATES: Record<string, { label: string; rate: number; threshold: string; form: string }> = {
    "192_SAL": { label: "Sec 192 — Employee Salary", rate: 10, threshold: "Above basic tax exemption slab", form: "Form 24Q" },
    "194C_IND": { label: "Sec 194C — Contractor (Individual / HUF)", rate: 1, threshold: "₹30,000 single / ₹1,00,000 annual", form: "Form 26Q" },
    "194C_CO": { label: "Sec 194C — Contractor (Company / Firm / LLP)", rate: 2, threshold: "₹30,000 single / ₹1,00,000 annual", form: "Form 26Q" },
    "194J_PROF": { label: "Sec 194J — Professional / Consultancy Fees", rate: 10, threshold: "₹30,000 / ₹50,000 threshold", form: "Form 26Q" },
    "194J_TECH": { label: "Sec 194J — Technical Services / Royalty", rate: 2, threshold: "₹30,000 / ₹50,000 threshold", form: "Form 26Q" },
    "194I_BLDG": { label: "Sec 194I(b) — Rent (Office / Building / Land)", rate: 10, threshold: "Above statutory rent threshold", form: "Form 26Q" },
    "194H_COMM": { label: "Sec 194H — Commission / Brokerage", rate: 2, threshold: "Above ₹15,000 / ₹20,000 threshold", form: "Form 26Q" },
    "194Q_GOODS": { label: "Sec 194Q — Purchase of Goods (>₹50L)", rate: 0.1, threshold: "Buyer turnover >₹10Cr & purchase >₹50L", form: "Form 26Q" },
  };
  const selectedTds = TDS_RATES[tdsSection] || TDS_RATES["194C_IND"];
  const effectiveRate = hasPan ? selectedTds.rate : Math.max(20, selectedTds.rate);
  const tdsAmount = Math.round((Math.max(0, paymentAmount) * effectiveRate) / 100);
  const lateFee234E = tdsDaysLate <= 0 ? 0 : Math.min(tdsDaysLate * 200, tdsAmount);

  return (
    <div className="space-y-12">
      {/* TOOL 1: GSTR-9 / 9A / 9C / GSTR-4 ELIGIBILITY CHECKER */}
      <section id="gstr9a-checker" className="bg-[#1C140E] border-2 border-amber-500/40 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#3D2B1F] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">Free Tool #1 • Instant Eligibility</span>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#FAF4EF]">
                GSTR-9 vs GSTR-9A vs GSTR-9C vs GSTR-4 Annual Return Checker (2026)
              </h2>
            </div>
          </div>
          <Link href="/blog/gstr-9a-filing-meaning-applicability-status" className="text-xs font-semibold text-amber-300 hover:underline">
            Read Full GSTR-9A Rules &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-[#FAF4EF] block">1. Your GST Registration Type</label>
            <select
              value={scheme}
              onChange={(e) => setScheme(e.target.value as "composition" | "regular" | "switched")}
              className="w-full rounded-xl bg-[#120D0A] border border-[#3D2B1F] px-3 py-2.5 text-[#FAF4EF] focus:border-amber-500 outline-none"
            >
              <option value="composition">Composition Scheme Dealer (Sec 10)</option>
              <option value="regular">Regular GST Taxpayer</option>
              <option value="switched">Switched Composition &lt;-&gt; Regular</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-[#FAF4EF] block">2. Financial Year</label>
            <select
              value={fyGroup}
              onChange={(e) => setFyGroup(e.target.value as "current" | "fy19_24" | "legacy17_19")}
              className="w-full rounded-xl bg-[#120D0A] border border-[#3D2B1F] px-3 py-2.5 text-[#FAF4EF] focus:border-amber-500 outline-none"
            >
              <option value="current">FY 2024-25 / FY 2025-26 (Latest)</option>
              <option value="fy19_24">FY 2019-20 to FY 2023-24</option>
              <option value="legacy17_19">FY 2017-18 or FY 2018-19 (Legacy)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-[#FAF4EF] block">3. Annual Aggregate Turnover</label>
            <select
              value={turnoverSlab}
              onChange={(e) => setTurnoverSlab(e.target.value as "upto2cr" | "2to5cr" | "above5cr")}
              className="w-full rounded-xl bg-[#120D0A] border border-[#3D2B1F] px-3 py-2.5 text-[#FAF4EF] focus:border-amber-500 outline-none"
            >
              <option value="upto2cr">Up to ₹2 Crore</option>
              <option value="2to5cr">₹2 Crore to ₹5 Crore</option>
              <option value="above5cr">Above ₹5 Crore</option>
            </select>
          </div>
        </div>

        <div className="bg-[#120D0A] border border-amber-500/30 rounded-2xl p-5 space-y-3">
          <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300">
            {verdict.badge}
          </span>
          <h3 className="text-base sm:text-lg font-extrabold text-emerald-400">{verdict.form}</h3>
          <p className="text-xs sm:text-sm text-[#D4A373] leading-relaxed">{verdict.summary}</p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#2B1E15] text-xs">
            <div className="space-y-0.5">
              <div className="text-[#FAF4EF] font-semibold">Statutory Due Date: <span className="text-amber-300">{verdict.dueDate}</span></div>
              <div className="text-[#C5A880]">{verdict.feeNote}</div>
            </div>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
                `Hello Taxoras, I checked my GST Annual Return status (${verdict.form}). Please share quote and filing checklist.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold px-5 py-2.5 rounded-xl shadow-md shrink-0"
            >
              <span>File via WhatsApp Desk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* TOOL 2: GST LATE FEE & SECTION 50 INTEREST CALCULATOR */}
      <section id="gst-late-fee-calculator" className="bg-[#1C140E] border border-[#3D2B1F] rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex items-center gap-3 border-b border-[#3D2B1F] pb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">Free Tool #2 • Section 47 &amp; 50</span>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#FAF4EF]">
              GST Late Fee &amp; 18% Interest Calculator (GSTR-3B / Nil Return Caps)
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-[#FAF4EF] block">Return Category</label>
            <select
              value={isNilGst ? "nil" : "regular"}
              onChange={(e) => setIsNilGst(e.target.value === "nil")}
              className="w-full rounded-xl bg-[#120D0A] border border-[#3D2B1F] px-3 py-2.5 text-[#FAF4EF]"
            >
              <option value="regular">Regular Return (Tax Liability &gt; ₹0)</option>
              <option value="nil">Nil Return (₹0 Tax Payable)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-[#FAF4EF] block">Days Delayed After Due Date</label>
            <input
              type="number"
              min={0}
              max={1500}
              value={daysLateGst}
              onChange={(e) => setDaysLateGst(Number(e.target.value) || 0)}
              className="w-full rounded-xl bg-[#120D0A] border border-[#3D2B1F] px-3 py-2.5 text-[#FAF4EF]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-[#FAF4EF] block">Net Cash GST Payable (₹)</label>
            <input
              type="number"
              min={0}
              disabled={isNilGst}
              value={isNilGst ? 0 : netCashTax}
              onChange={(e) => setNetCashTax(Number(e.target.value) || 0)}
              className="w-full rounded-xl bg-[#120D0A] border border-[#3D2B1F] px-3 py-2.5 text-[#FAF4EF] disabled:opacity-50"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-[#FAF4EF] block">Annual Turnover Cap Slab</label>
            <select
              value={gstCapSlab}
              disabled={isNilGst}
              onChange={(e) => setGstCapSlab(e.target.value as "upto1_5cr" | "1_5to5cr" | "above5cr")}
              className="w-full rounded-xl bg-[#120D0A] border border-[#3D2B1F] px-3 py-2.5 text-[#FAF4EF] disabled:opacity-50"
            >
              <option value="upto1_5cr">Up to ₹1.5 Crore (Max ₹2,000)</option>
              <option value="1_5to5cr">₹1.5 Cr – ₹5 Cr (Max ₹5,000)</option>
              <option value="above5cr">Above ₹5 Crore (Max ₹10,000)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#120D0A] border border-[#3D2B1F]">
            <span className="text-[#C5A880] block">Capped Late Fee (Sec 47)</span>
            <span className="text-xl font-black text-amber-400 mt-1 block">₹{cappedLateFee.toLocaleString("en-IN")}</span>
            <span className="text-[11px] text-[#C5A880]">₹{dailyRate}/day (CGST+SGST), capped at ₹{maxCap.toLocaleString("en-IN")}</span>
          </div>
          <div className="p-4 rounded-xl bg-[#120D0A] border border-[#3D2B1F]">
            <span className="text-[#C5A880] block">18% p.a. Interest (Sec 50)</span>
            <span className="text-xl font-black text-rose-300 mt-1 block">₹{interestSec50.toLocaleString("en-IN")}</span>
            <span className="text-[11px] text-[#C5A880]">Calculated on net cash liability only</span>
          </div>
          <div className="p-4 rounded-xl bg-[#120D0A] border border-emerald-500/40 flex flex-col justify-between">
            <div>
              <span className="text-[#C5A880] block">Total Late Fee + Interest</span>
              <span className="text-xl font-black text-emerald-400 mt-1 block">₹{totalGstPenalty.toLocaleString("en-IN")}</span>
            </div>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
                `Hello Taxoras, I have pending GST return(s) delayed by ${daysLateGst} days (estimated late fee + interest ₹${totalGstPenalty}). Please assist with filing and penalty minimization.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold py-2 px-3 rounded-lg text-[11px]"
            >
              <span>Clear Pending Returns (From ₹799/mo)</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </section>

      {/* TOOL 3: TDS RATE & SECTION 234E LATE FEE CALCULATOR */}
      <section id="tds-calculator" className="bg-[#1C140E] border border-[#3D2B1F] rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex items-center gap-3 border-b border-[#3D2B1F] pb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
            <Receipt className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">Free Tool #3 • Form 24Q &amp; 26Q</span>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#FAF4EF]">
              TDS Deduction Rate &amp; Section 234E Late Fee Calculator (2026)
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-[#FAF4EF] block">TDS Section &amp; Payment Type</label>
            <select
              value={tdsSection}
              onChange={(e) => setTdsSection(e.target.value)}
              className="w-full rounded-xl bg-[#120D0A] border border-[#3D2B1F] px-3 py-2.5 text-[#FAF4EF]"
            >
              {Object.entries(TDS_RATES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label} ({v.rate}%)
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-[#FAF4EF] block">Invoice / Payment Amount (₹)</label>
            <input
              type="number"
              min={0}
              value={paymentAmount}
              onChange={(e) => setPaymentAmount(Number(e.target.value) || 0)}
              className="w-full rounded-xl bg-[#120D0A] border border-[#3D2B1F] px-3 py-2.5 text-[#FAF4EF]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-[#FAF4EF] block">Deductee Valid PAN Furnished?</label>
            <select
              value={hasPan ? "yes" : "no"}
              onChange={(e) => setHasPan(e.target.value === "yes")}
              className="w-full rounded-xl bg-[#120D0A] border border-[#3D2B1F] px-3 py-2.5 text-[#FAF4EF]"
            >
              <option value="yes">Yes — Valid Linked PAN</option>
              <option value="no">No PAN (Sec 206AA — 20% Rate)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-[#FAF4EF] block">Return Filing Delay (Days)</label>
            <input
              type="number"
              min={0}
              value={tdsDaysLate}
              onChange={(e) => setTdsDaysLate(Number(e.target.value) || 0)}
              className="w-full rounded-xl bg-[#120D0A] border border-[#3D2B1F] px-3 py-2.5 text-[#FAF4EF]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#120D0A] border border-[#3D2B1F]">
            <span className="text-[#C5A880] block">TDS to Deduct ({effectiveRate}%)</span>
            <span className="text-xl font-black text-amber-400 mt-1 block">₹{tdsAmount.toLocaleString("en-IN")}</span>
            <span className="text-[11px] text-[#C5A880]">{selectedTds.form} • {selectedTds.threshold}</span>
          </div>
          <div className="p-4 rounded-xl bg-[#120D0A] border border-[#3D2B1F]">
            <span className="text-[#C5A880] block">Sec 234E Late Fee (₹200/day)</span>
            <span className="text-xl font-black text-rose-300 mt-1 block">₹{lateFee234E.toLocaleString("en-IN")}</span>
            <span className="text-[11px] text-[#C5A880]">Capped at total TDS deductible (₹{tdsAmount.toLocaleString("en-IN")})</span>
          </div>
          <div className="p-4 rounded-xl bg-[#120D0A] border border-amber-500/40 flex flex-col justify-between">
            <div>
              <span className="text-[#C5A880] block">Net Payout to Vendor/Staff</span>
              <span className="text-xl font-black text-emerald-400 mt-1 block">
                ₹{Math.max(0, paymentAmount - tdsAmount).toLocaleString("en-IN")}
              </span>
            </div>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
                `Hello Taxoras, I need quarterly ${selectedTds.form} e-TDS return filing assistance (From ₹999/qtr). Please share process.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold py-2 px-3 rounded-lg text-[11px]"
            >
              <span>File {selectedTds.form} Online (₹999/qtr)</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px] text-[#C5A880] pt-2 border-t border-[#2E1F16]">
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Free instant browser calculation — zero data stored</span>
          <span className="inline-flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5 text-amber-400" /> Indicative statutory estimates; verify final challan on gst.gov.in / incometax.gov.in</span>
        </div>
      </section>
    </div>
  );
}
