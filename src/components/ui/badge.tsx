import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 px-2.5 py-1 text-[0.625rem] leading-none font-medium tracking-[0.2em] whitespace-nowrap uppercase",
  {
    variants: {
      variant: {
        outline: "border border-current/25 text-current",
        gold: "bg-gold text-midnight",
        dark: "bg-midnight/80 text-ivory backdrop-blur-sm",
        muted: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: { variant: "outline" },
  },
);

/** Small label for categories, "Featured", durations and similar. */
export function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}
