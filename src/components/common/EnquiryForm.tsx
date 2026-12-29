"use client";

import React, { useState, useId } from "react";
import { siteConfig, CustomerEnquiryPayload } from "@/config/siteConfig";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { trackFormSubmission, trackWhatsAppClick, trackCallClick } from "@/lib/analytics";
import {
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
  PhoneCall,
  Phone,
  Mail,
  Loader2,
  ChevronDown
} from "lucide-react";

interface EnquiryFormProps {
  initialService?: string;
  sourceContext?: string;
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

const SERVICE_OPTIONS = [
  "GST Return Filing (From ₹499/mo)",
  "GST Nil Return Filing (₹299/mo)",
  "GST Registration (₹699 Fixed)",
  "GST Annual Return (GSTR-9 & 9C — From ₹1,499)",
  "TDS Return Filing 24Q / 26Q (From ₹699/qtr)",
  "TDS Payment Assistance (Challan 281 — ₹349)",
  "TDS Return Correction & Default Resolution (₹699)",
  "Day-to-Day Accounting (From ₹999/mo)",
  "Income Tax Return / ITR Filing (From ₹499)",
  "MSME / Udyam Registration (₹399 Assisted)",
  "Bank Reconciliation (From ₹699/mo)",
  "Debtors & Creditors Reconciliation (₹699/mo)",
  "Balance Sheet / Financial Statements (₹1,999)",
  "Multiple Services",
  "Other"
];

const BUSINESS_TYPES = [
  "Sole Proprietorship",
  "Partnership Firm",
  "Limited Liability Partnership (LLP)",
  "Private Limited Company",
  "Freelancer / Individual Professional",
  "Salaried Employee (ITR / Form 16 / 26AS)",
  "Retailer / Trader",
  "Other"
];

const INDIAN_STATES = [
  "Delhi NCR",
  "Maharashtra",
  "Karnataka",
  "Rajasthan",
  "Uttar Pradesh",
  "Gujarat",
  "Tamil Nadu",
  "Telangana",
  "West Bengal",
  "Haryana",
  "Punjab",
  "Madhya Pradesh",
  "Bihar",
  "Other State / UT"
];

function matchServiceOption(initialService: string): string {
  const lower = initialService.toLowerCase();
  const matched = SERVICE_OPTIONS.find((opt) => opt.toLowerCase().startsWith(lower) || opt.toLowerCase().includes(lower));
  return matched || SERVICE_OPTIONS[0];
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  initialService = "GST Return Filing",
  sourceContext,
  title = "Get Your Exact Fee Quote in 15 Minutes",
  subtitle = "Enter just your Name & Mobile Number — start on WhatsApp immediately or request a direct phone callback (no WhatsApp login required on Desktop).",
  compact = false
}) => {
  const uid = useId();
  const [showOptional, setShowOptional] = useState(!compact);
  const [formData, setFormData] = useState({
    fullName: "",
    businessName: "",
    mobile: "",
    email: "",
    city: "",
    state: "Delhi NCR",
    businessType: "Sole Proprietorship",
    serviceRequired: matchServiceOption(initialService),
    specificNeeds: "",
    additionalDetails: "",
    consent: true,
    website_trap: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submissionId, setSubmissionId] = useState("");
  const [apiError, setApiError] = useState("");
  const [copiedPhone, setCopiedPhone] = useState(false);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = "Please enter your name (minimum 2 characters).";
    }

    const cleanMobile = formData.mobile.replace(/[^0-9]/g, "");
    const mobileRegex = /^[6-9]\d{9}$/;
    if (!cleanMobile) {
      newErrors.mobile = "10-digit mobile number is required.";
    } else if (!mobileRegex.test(cleanMobile)) {
      newErrors.mobile = "Enter a valid 10-digit Indian mobile number (starts with 6–9).";
    }

    if (!formData.serviceRequired) {
      newErrors.serviceRequired = "Please select a service.";
    }

    if (
      (formData.serviceRequired === "Multiple Services" || formData.serviceRequired === "Other") &&
      !formData.specificNeeds.trim()
    ) {
      newErrors.specificNeeds = "Please briefly mention what you need help with.";
    }

    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = "Please enter a valid email address or leave blank.";
      }
    }

    if (!formData.consent) {
      newErrors.consent = "Please agree to be contacted regarding this enquiry.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getCompiledDetails = (): CustomerEnquiryPayload => {
    let combinedDetails = formData.additionalDetails.trim();
    if (formData.specificNeeds.trim()) {
      combinedDetails = combinedDetails
        ? `Specified Needs: ${formData.specificNeeds.trim()} | ${combinedDetails}`
        : `Specified Needs: ${formData.specificNeeds.trim()}`;
    }

    return {
      fullName: formData.fullName,
      mobile: formData.mobile,
      serviceRequired: formData.serviceRequired,
      businessName: formData.businessName,
      email: formData.email,
      city: formData.city || formData.state,
      state: formData.state,
      businessType: formData.businessType,
      additionalDetails: combinedDetails
    };
  };

  const buildPrefilledMailto = (): string => {
    const p = getCompiledDetails();
    const subject = `Taxoras Callback Request: ${p.serviceRequired} — ${p.fullName} (+91 ${p.mobile})`;
    const bodyLines = [
      `Hello Taxoras Compliance Desk,`,
      ``,
      `Please call me back regarding:`,
      `• Name: ${p.fullName}`,
      `• Mobile / WhatsApp: +91 ${p.mobile}`,
      `• Service: ${p.serviceRequired}`,
      p.businessName ? `• Business: ${p.businessName}` : "",
      p.city ? `• City / State: ${p.city}` : "",
      p.additionalDetails ? `• Notes: ${p.additionalDetails}` : "",
    ].filter(Boolean);
    return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  };

  const handleWhatsAppEnquiry = async (e?: React.SyntheticEvent) => {
    if (e) e.preventDefault();
    setApiError("");
    if (!validate()) return;

    const payload = getCompiledDetails();
    const waUrl = siteConfig.links.formatEnquiryWhatsAppUrl(payload);
    trackWhatsAppClick(formData.serviceRequired, formData.city || formData.state, sourceContext || "EnquiryForm WhatsApp");

    fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        city: formData.city || formData.state,
        additionalDetails: payload.additionalDetails,
        preferredContact: "WhatsApp",
        sourceContext: sourceContext || "whatsapp_form_click"
      })
    }).catch(() => {});

    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handleCallbackSubmit = async (e?: React.SyntheticEvent) => {
    if (e) e.preventDefault();
    setApiError("");
    if (!validate()) return;

    setSubmitting(true);
    const payload = getCompiledDetails();

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          city: formData.city || formData.state,
          additionalDetails: payload.additionalDetails,
          preferredContact: "Phone Call",
          sourceContext: sourceContext || "callback_form_submit"
        })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSubmitted(true);
        setSubmissionId(data.enquiryId || "LEAD-ACK");
        trackFormSubmission(formData.serviceRequired || "General Consultation");
      } else {
        setApiError(data.error || "Failed to submit enquiry. Please call +91 88103 81949 or use WhatsApp.");
      }
    } catch {
      setApiError("Connection issue. Please call +91 88103 81949 directly or message on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyNumber = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("+918810381949").then(() => {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 3000);
      }).catch(() => {});
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmissionId("");
    setFormData({
      fullName: "",
      businessName: "",
      mobile: "",
      email: "",
      city: "",
      state: "Delhi NCR",
      businessType: "Sole Proprietorship",
      serviceRequired: matchServiceOption(initialService),
      specificNeeds: "",
      additionalDetails: "",
      consent: true,
      website_trap: ""
    });
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border-2 border-emerald-500/40 p-6 sm:p-8 shadow-lg text-center" id="enquiry-form">
        <div className="w-14 h-14 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-3">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <span className="inline-block text-xs font-bold text-emerald-300 bg-emerald-950/60 border border-emerald-500/30 px-3 py-1 rounded-full uppercase tracking-wider mb-2">
          Callback Logged • Ref {submissionId}
        </span>
        <h3 className="text-xl sm:text-2xl font-bold text-navy mb-2">
          Thank You, {formData.fullName}!
        </h3>
        <p className="text-xs sm:text-sm text-text-muted max-w-lg mx-auto mb-5 leading-relaxed">
          Your callback request for <strong className="text-navy">{formData.serviceRequired}</strong> on{" "}
          <strong className="text-amber-300">+91 {formData.mobile}</strong> has been recorded. For instant priority right now (especially from a Desktop PC), you can also call, email, or message our compliance desk directly below:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-xl mx-auto mb-5">
          <a
            href={siteConfig.links.phoneUrl}
            onClick={() => trackCallClick(formData.city || "Callback Screen")}
            className="inline-flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-blue-hover text-white font-bold text-xs px-4 py-3 rounded-xl transition-colors shadow-sm"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>Call +91 88103 81949</span>
          </a>
          <a
            href={siteConfig.links.formatEnquiryWhatsAppUrl(getCompiledDetails())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs px-4 py-3 rounded-xl transition-colors shadow-sm"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Open WhatsApp Chat</span>
          </a>
          <a
            href={buildPrefilledMailto()}
            className="inline-flex items-center justify-center gap-2 bg-[#241A14] hover:bg-[#2E2119] text-[#FAF4EF] border border-surface-border font-semibold text-xs px-4 py-3 rounded-xl transition-colors"
          >
            <Mail className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Send Email Copy</span>
          </a>
        </div>

        <div className="bg-slate-50 rounded-xl p-4 border border-surface-border max-w-lg mx-auto text-left space-y-1.5 mb-4 text-xs text-text-muted">
          <div className="font-semibold text-navy flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              Direct Helpline (Mon–Sat, 9:30 AM – 6:30 PM IST)
            </span>
            <button
              type="button"
              onClick={handleCopyNumber}
              className="text-[11px] font-bold text-amber-400 hover:underline cursor-pointer"
            >
              {copiedPhone ? "✓ Copied +91 88103 81949" : "Copy Number"}
            </button>
          </div>
          <p>
            Save <strong>+91 88103 81949</strong> on your phone to share GST/TDS documents directly on WhatsApp anytime. Zero advance fee required for initial consultation.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="text-xs font-semibold text-text-muted hover:text-navy px-4 py-2 rounded-lg border border-surface-border transition-colors cursor-pointer"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-surface-border p-5 sm:p-8 shadow-sm" id="enquiry-form">
      <div className="mb-5">
        <div className="inline-flex items-center gap-2 text-[11px] font-bold text-emerald-300 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-1 rounded-full mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>₹0 Free First Check • Pay Only After Scope Confirmation</span>
        </div>
        <h3 className="text-lg sm:text-2xl font-bold text-navy tracking-tight">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-text-muted mt-1 leading-relaxed">
          {subtitle}
        </p>
      </div>

      {apiError && (
        <div className="mb-4 p-3.5 rounded-xl bg-red-950/50 border border-red-500/40 text-red-200 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
          <span>{apiError}</span>
        </div>
      )}

      <form onSubmit={handleCallbackSubmit} className="space-y-4" noValidate>
        {/* Anti-spam honeypot */}
        <input
          type="text"
          id={`${uid}-trap`}
          name="website_trap"
          aria-label="Leave this field empty"
          value={formData.website_trap}
          onChange={(e) => setFormData({ ...formData, website_trap: e.target.value })}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        {/* Core 3 Fast Fields: Name, Mobile, Service */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div>
            <label htmlFor={`${uid}-fullName`} className="block text-xs font-semibold text-navy mb-1.5">
              Your Name <span className="text-red-400">*</span>
            </label>
            <input
              id={`${uid}-fullName`}
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="e.g. Ramesh Kumar"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className={`w-full text-xs bg-[#150F0B] text-[#FAF4EF] border rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 transition-all ${
                errors.fullName ? "border-red-400" : "border-surface-border focus:border-brand-blue"
              }`}
            />
            {errors.fullName && (
              <p className="text-[11px] text-red-400 mt-1">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label htmlFor={`${uid}-mobile`} className="block text-xs font-semibold text-navy mb-1.5">
              10-Digit Mobile Number <span className="text-red-400">*</span>
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 text-xs font-semibold text-text-muted select-none">
                +91
              </span>
              <input
                id={`${uid}-mobile`}
                name="tel"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                required
                maxLength={10}
                placeholder="9876543210"
                value={formData.mobile}
                onChange={(e) => {
                  const val = e.target.value.replace(/[^0-9]/g, "").slice(-10);
                  setFormData({ ...formData, mobile: val });
                }}
                className={`w-full text-xs pl-11 pr-3.5 py-2.5 bg-[#150F0B] text-[#FAF4EF] border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue/30 transition-all ${
                  errors.mobile ? "border-red-400" : "border-surface-border focus:border-brand-blue"
                }`}
              />
            </div>
            {errors.mobile && (
              <p className="text-[11px] text-red-400 mt-1">{errors.mobile}</p>
            )}
          </div>

          <div>
            <label htmlFor={`${uid}-service`} className="block text-xs font-semibold text-navy mb-1.5">
              Service Needed <span className="text-red-400">*</span>
            </label>
            <select
              id={`${uid}-service`}
              name="serviceRequired"
              value={formData.serviceRequired}
              onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
              className="w-full text-xs bg-[#150F0B] text-[#FAF4EF] border border-surface-border rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all"
            >
              {SERVICE_OPTIONS.map((svc) => (
                <option key={svc} value={svc}>
                  {svc}
                </option>
              ))}
            </select>
          </div>
        </div>

        {(formData.serviceRequired === "Multiple Services" || formData.serviceRequired === "Other") && (
          <div className="p-3.5 rounded-xl bg-[#241A14] border border-amber-500/30">
            <label htmlFor={`${uid}-specificNeeds`} className="block text-xs font-semibold text-navy mb-1.5">
              Specify Services Required <span className="text-red-400">*</span>
            </label>
            <input
              id={`${uid}-specificNeeds`}
              name="specificNeeds"
              type="text"
              placeholder="e.g. GST registration + monthly bookkeeping + ITR"
              value={formData.specificNeeds}
              onChange={(e) => setFormData({ ...formData, specificNeeds: e.target.value })}
              className={`w-full text-xs bg-[#150F0B] text-[#FAF4EF] border rounded-xl px-3.5 py-2.5 focus:outline-none ${
                errors.specificNeeds ? "border-red-400" : "border-surface-border focus:border-brand-blue"
              }`}
            />
            {errors.specificNeeds && (
              <p className="text-[11px] text-red-400 mt-1">{errors.specificNeeds}</p>
            )}
          </div>
        )}

        {/* Collapsible Optional Business Details */}
        <div>
          <button
            type="button"
            onClick={() => setShowOptional(!showOptional)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
          >
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showOptional ? "rotate-180" : ""}`} />
            <span>{showOptional ? "Hide Optional Business Details" : "Add Business Name, City or Notes (Optional)"}</span>
          </button>

          {showOptional && (
            <div className="mt-3 pt-3 border-t border-surface-border space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor={`${uid}-businessName`} className="block text-xs font-semibold text-navy mb-1">
                    Business Name <span className="text-text-muted font-normal">(Optional)</span>
                  </label>
                  <input
                    id={`${uid}-businessName`}
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    placeholder="e.g. Kumar Traders"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    className="w-full text-xs bg-[#150F0B] text-[#FAF4EF] border border-surface-border rounded-xl px-3 py-2 focus:outline-none focus:border-brand-blue"
                  />
                </div>

                <div>
                  <label htmlFor={`${uid}-city`} className="block text-xs font-semibold text-navy mb-1">
                    City <span className="text-text-muted font-normal">(Optional)</span>
                  </label>
                  <input
                    id={`${uid}-city`}
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="e.g. Delhi, Mumbai, Bengaluru"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full text-xs bg-[#150F0B] text-[#FAF4EF] border border-surface-border rounded-xl px-3 py-2 focus:outline-none focus:border-brand-blue"
                  />
                </div>

                <div>
                  <label htmlFor={`${uid}-state`} className="block text-xs font-semibold text-navy mb-1">
                    State &amp; Entity Type
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    <select
                      id={`${uid}-state`}
                      name="state"
                      aria-label="State or Region"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full text-xs bg-[#150F0B] text-[#FAF4EF] border border-surface-border rounded-xl px-2 py-2 focus:outline-none"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                    <select
                      id={`${uid}-businessType`}
                      name="businessType"
                      aria-label="Business Constitution"
                      value={formData.businessType}
                      onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                      className="w-full text-xs bg-[#150F0B] text-[#FAF4EF] border border-surface-border rounded-xl px-2 py-2 focus:outline-none"
                    >
                      {BUSINESS_TYPES.map((bt) => (
                        <option key={bt} value={bt}>{bt}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor={`${uid}-email`} className="block text-xs font-semibold text-navy mb-1">
                    Email <span className="text-text-muted font-normal">(Optional)</span>
                  </label>
                  <input
                    id={`${uid}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="ramesh@company.in"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full text-xs bg-[#150F0B] text-[#FAF4EF] border rounded-xl px-3 py-2 focus:outline-none ${
                      errors.email ? "border-red-400" : "border-surface-border focus:border-brand-blue"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[11px] text-red-400 mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor={`${uid}-notes`} className="block text-xs font-semibold text-navy mb-1">
                    Invoice Count / Notes <span className="text-text-muted font-normal">(Optional)</span>
                  </label>
                  <input
                    id={`${uid}-notes`}
                    name="additionalDetails"
                    type="text"
                    placeholder="e.g. ~30 bills/month, pending past returns, urgent notice"
                    value={formData.additionalDetails}
                    onChange={(e) => setFormData({ ...formData, additionalDetails: e.target.value })}
                    className="w-full text-xs bg-[#150F0B] text-[#FAF4EF] border border-surface-border rounded-xl px-3 py-2 focus:outline-none focus:border-brand-blue"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Dual Primary Conversion Actions: Instant WhatsApp + Desktop Phone Callback */}
        <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleWhatsAppEnquiry}
            className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs sm:text-sm py-3.5 px-4 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 active:scale-98 cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
            <span>Get Instant Quote on WhatsApp</span>
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-brand-blue hover:bg-brand-blue-hover disabled:opacity-60 text-white font-bold text-xs sm:text-sm py-3.5 px-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 active:scale-98 cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                <span>Booking Callback...</span>
              </>
            ) : (
              <>
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>Request Phone Callback (No WhatsApp)</span>
              </>
            )}
          </button>
        </div>

        {/* Consent + Direct Phone Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 text-[11px] text-text-muted">
          <label htmlFor={`${uid}-consent`} className="flex items-center gap-2 cursor-pointer">
            <input
              id={`${uid}-consent`}
              name="consent"
              type="checkbox"
              checked={formData.consent}
              onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
              className="rounded text-brand-blue focus:ring-brand-blue border-surface-border"
            />
            <span>I agree to receive quote &amp; compliance assistance on my mobile.</span>
          </label>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Zero OTP / Password asked</span>
            </span>
            <a
              href={siteConfig.links.phoneUrl}
              onClick={() => trackCallClick("EnquiryForm Footer")}
              className="font-bold text-amber-400 hover:underline inline-flex items-center gap-1"
            >
              <Phone className="w-3 h-3" />
              <span>{siteConfig.contact.phoneFormatted}</span>
            </a>
          </div>
        </div>
        {errors.consent && (
          <p className="text-[11px] text-red-400">{errors.consent}</p>
        )}
      </form>
    </div>
  );
};
