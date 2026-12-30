import { NextResponse } from "next/server";

export async function GET() {
  const rawId = (process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID || "").trim();
  const normalizedPubId = rawId.replace(/^ca-/, "");

  if (normalizedPubId && /^pub-\d{16}$/.test(normalizedPubId)) {
    const body = `google.com, ${normalizedPubId}, DIRECT, f08c47fec0942fa0\n`;
    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    });
  }

  const placeholder =
    "# Taxoras Advisory & Compliance (www.taxoras.online) — Authorized Digital Sellers\n" +
    "# Configure NEXT_PUBLIC_ADSENSE_PUBLISHER_ID (ca-pub-XXXXXXXXXXXXXXXX) to publish your Google AdSense seller line automatically.\n";

  return new NextResponse(placeholder, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
