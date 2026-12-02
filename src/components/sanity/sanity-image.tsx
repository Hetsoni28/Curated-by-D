import Image, { type ImageProps } from "next/image";
import type { SanityImageSource } from "@sanity/image-url";

import { urlFor } from "@/sanity/lib/image";

type SanityImageProps = Omit<ImageProps, "src" | "alt"> & {
  image: SanityImageSource;
  alt?: string;
  width?: number;
  height?: number;
};

/** next/image backed by the Sanity image CDN. */
export function SanityImage({
  image,
  alt = "",
  width = 1600,
  height = 900,
  ...props
}: SanityImageProps) {
  const src = urlFor(image).width(width).height(height).url();
  return <Image src={src} alt={alt} width={width} height={height} {...props} />;
}
