"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";

const CONSENT_STORAGE_KEY = "taxoras_cookie_consent_v1";

export const CookieConsent: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 1200);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const handleChoice = (choice: "all" | "essential") => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof w.gtag === "function") {
        w.gtag("consent", "update", {
          ad_storage: choice === "all" ? "granted" : "denied",
          ad_user_data: choice === "all" ? "granted" : "denied",
          ad_personalization: choice === "all" ? "granted" : "denied",
          analytics_storage: choice === "all" ? "granted" : "denied",
        });
      }
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Cookie and privacy preference notice"
      className="fixed bottom-16 sm:bottom-5 left-3 right-3 sm:right-auto sm:left-5 sm:max-w-md z-40 bg-[#1B1410]/98 backdrop-blur-xl border border-[#3E2C20] rounded-2xl p-4 shadow-2xl text-xs text-[#DDD0C5] print:hidden"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p className="font-bold text-[#FAF4EF]">Cookies &amp; Privacy Notice</p>
            <p className="text-[11px] leading-relaxed text-[#C8B9AC]">
              We use essential cookies for site functionality plus analytics and Google AdSense advertising cookies to keep our tax guides and calculators free. Read our{" "}
              <Link href="/privacy-policy" className="text-amber-400 underline hover:text-amber-300">
                Privacy &amp; Cookie Policy
              </Link>.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          aria-label="Close cookie notice"
          className="text-[#A89A8F] hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex items-center gap-2 mt-3 pl-6">
        <button
          type="button"
          onClick={() => handleChoice("all")}
          className="px-3.5 py-1.5 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white font-bold text-[11px] transition-colors cursor-pointer"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          className="px-3 py-1.5 rounded-lg bg-[#261C15] hover:bg-[#33251D] text-[#FAF4EF] border border-[#3E2C20] font-semibold text-[11px] transition-colors cursor-pointer"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
};
