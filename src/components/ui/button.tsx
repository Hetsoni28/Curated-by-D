import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Buttons. Use <Button> for actions and `buttonVariants()` on a <Link> for
 * navigation, so both look identical.
 *
 * Brand variants:
 *   gold  – primary call to action (gold, midnight text)
 *   ink   – solid foreground colour (adapts to light/dark sections)
 *   line  – outlined in the foreground colour
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-3 whitespace-nowrap text-sm font-medium tracking-wide transition-colors duration-500 outline-none select-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        gold: "bg-gold text-midnight hover:bg-ivory",
        ink: "bg-foreground text-background hover:bg-foreground/85",
        line: "border border-foreground text-foreground hover:bg-foreground hover:text-background",
        ghost: "text-foreground hover:bg-muted",
        link: "text-foreground underline-offset-4 decoration-gold hover:underline",
        // shadcn defaults, kept for generated components
        default: "rounded-lg bg-primary text-primary-foreground hover:bg-primary/80",
        outline: "rounded-lg border border-border bg-background hover:bg-muted",
        secondary: "rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20",
      },
      size: {
        sm: "h-9 px-4",
        default: "h-11 px-6",
        lg: "h-14 pr-6 pl-7 md:h-16 md:pr-7 md:pl-8",
        icon: "size-11",
        "icon-sm": "size-9",
      },
    },
    defaultVariants: { variant: "ink", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return <ButtonPrimitive data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

/** Arrow that nudges right when its button is hovered. */
function ButtonArrow() {
  return (
    <span aria-hidden className="transition-transform duration-500 ease-editorial group-hover/button:translate-x-1.5">
      →
    </span>
  );
}

export { Button, ButtonArrow, buttonVariants };
