import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * The gold "CD ▶" mark, cropped from the brand logo (assets/brand/logo.png).
 * Decorative next to the "CURATEDBY.D" wordmark, so it has empty alt text.
 */
export function BrandMark({ size = 36, className, priority }: { size?: number; className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/mark.webp"
      alt=""
      width={size}
      height={size}
      priority={priority}
      unoptimized
      className={cn("shrink-0 rounded-full", className)}
    />
  );
}
