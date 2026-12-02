import type { SanityImageSource } from "@sanity/image-url";
import Image, { type ImageProps } from "next/image";

import { urlFor } from "@/sanity/lib/image";

type Hotspot = { x: number; y: number };

type SanityImageProps = Omit<ImageProps, "src" | "alt" | "placeholder" | "blurDataURL"> & {
  image: SanityImageSource & { lqip?: string | null; hotspot?: Hotspot | null };
  alt?: string;
  /** Intrinsic size; sets the crop ratio. The browser picks the actual width via `sizes`. */
  width?: number;
  height?: number;
};

/**
 * next/image backed by the Sanity image CDN.
 * - Cropped to width:height around the hotspot set in the Studio.
 * - When CSS crops it further (object-cover in a different-shaped box, e.g. a
 *   wide hero on a tall phone), the crop is anchored on that same hotspot
 *   instead of the centre, so the subject stays in frame on every screen.
 * - Responsive widths are served straight from Sanity's CDN (custom loader).
 * - Shows Sanity's tiny blurred preview (LQIP) while the full image loads.
 * - Lazy-loaded unless `priority` is set.
 */
export function SanityImage({ image, alt = "", width = 1600, height = 900, style, ...props }: SanityImageProps) {
  const src = urlFor(image).width(width).height(height).fit("crop").url();
  const obj = typeof image === "object" && image ? (image as { lqip?: string | null; hotspot?: Hotspot | null }) : {};
  const focus = obj.hotspot ? `${(obj.hotspot.x * 100).toFixed(1)}% ${(obj.hotspot.y * 100).toFixed(1)}%` : undefined;
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      placeholder={obj.lqip ? "blur" : "empty"}
      blurDataURL={obj.lqip ?? undefined}
      style={focus ? { objectPosition: focus, ...style } : style}
      {...props}
    />
  );
}
