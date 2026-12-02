import type { Metadata } from "next";
import { Schibsted_Grotesk, Source_Serif_4 } from "next/font/google";
import Script from "next/script";

import { INTRO_SEEN_SCRIPT, IntroNoScript } from "@/components/intro/intro-bootstrap";
import { rootOpenGraph, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/seo";

import "./globals.css";

const serif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Schibsted_Grotesk({
  variable: "--font-sans-ui",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Dhruv" }],
  creator: "Dhruv",
  keywords: [
    "CURATEDBY.D",
    "Curated by D",
    "videographer Ahmedabad",
    "photographer Ahmedabad",
    "reel editing",
    "brand videos",
    "wedding videography",
    "Instagram reels",
  ],
  alternates: { canonical: "/" },
  // The share image itself comes from app/opengraph-image.tsx.
  openGraph: rootOpenGraph,
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${serif.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* Hides the welcome intro before first paint for visitors who have already seen it. */}
        <Script id="intro-seen" strategy="beforeInteractive">
          {INTRO_SEEN_SCRIPT}
        </Script>
        <IntroNoScript />
        {children}
      </body>
    </html>
  );
}
