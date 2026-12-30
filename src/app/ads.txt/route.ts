import { NextResponse } from "next/server";
import { siteConfig } from "@/config/siteConfig";

export const dynamic = "force-static";

export async function GET() {
  const rawId = (
    process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID ||
    siteConfig.adsensePublisherId ||
    ""
  ).trim();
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

  return new NextResponse("# Authorized Digital Sellers not configured\n", {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
