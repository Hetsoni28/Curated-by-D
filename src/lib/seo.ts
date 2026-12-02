import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://curatedbyd.vercel.app";
export const SITE_NAME = "CURATEDBY.D";
export const SITE_TITLE = `${SITE_NAME} · Every Frame Tells a Story`;
export const SITE_DESCRIPTION =
  "Every frame tells a story. Photography, videography and reel editing by Dhruv, based in Ahmedabad and available across India.";

export const SITE_IMAGE_ALT =
  "CURATEDBY.D: Every Frame Tells a Story. Photography, videography and editing by Dhruv.";

const sharedOpenGraph = { type: "website", siteName: SITE_NAME, locale: "en_IN" } as const;

/**
 * Title, description, canonical URL and share tags for a page.
 * A page's `openGraph` replaces the layout's, so the shared fields are repeated here.
 * The share image is the site image (app/opengraph-image.tsx) unless `image` is given.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const fullTitle = `${title} · ${SITE_NAME}`;
  // Without an explicit image a page's openGraph would drop the inherited one,
  // so fall back to the site image from app/opengraph-image.tsx.
  const images = [
    image
      ? { url: image, width: 1200, height: 630, alt: fullTitle }
      : { url: "/opengraph-image", width: 1200, height: 630, alt: SITE_IMAGE_ALT, type: "image/png" },
  ];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...sharedOpenGraph, url: path, title: fullTitle, description, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: images.map((i) => i.url) },
  };
}

export const rootOpenGraph = { ...sharedOpenGraph, url: "/", title: SITE_TITLE, description: SITE_DESCRIPTION };
