"use client";

/**
 * next/image loader. Sanity images are resized by Sanity's own CDN (already
 * cached worldwide, WebP/AVIF via auto=format) instead of being downloaded and
 * re-processed by Next.js. The crop ratio set by <SanityImage> (w/h in the URL)
 * is kept for every responsive width. Other images are served as they are.
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("https://cdn.sanity.io/")) return src;
  const url = new URL(src);
  const w = Number(url.searchParams.get("w"));
  const h = Number(url.searchParams.get("h"));
  url.searchParams.set("w", String(width));
  if (w && h) url.searchParams.set("h", String(Math.round((width * h) / w)));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("auto", "format");
  return url.toString();
}
