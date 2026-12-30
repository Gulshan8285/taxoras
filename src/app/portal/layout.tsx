import type { Metadata } from "next";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: "Client Compliance Workspace & Document Checklist",
  description:
    "How active Taxoras Advisory & Compliance clients securely submit GST, TDS, ITR, and bookkeeping documents through private encrypted folders.",
  alternates: {
    canonical: `${siteConfig.canonicalUrl}/portal`,
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
