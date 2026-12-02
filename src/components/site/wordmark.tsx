import { cn } from "@/lib/utils";

/**
 * The brand name set like the logo lettering: uppercase sans with wide
 * tracking. The final ".D" can be picked out in gold.
 */
export function Wordmark({
  name,
  className,
  goldTail = false,
}: {
  name: string;
  className?: string;
  goldTail?: boolean;
}) {
  const cut = name.lastIndexOf(".");
  const head = cut > 0 ? name.slice(0, cut) : name;
  const tail = cut > 0 ? name.slice(cut) : "";
  return (
    <span className={cn("font-sans font-medium whitespace-nowrap uppercase", className)}>
      {head}
      {tail && <span className={goldTail ? "text-gold-deep dark:text-gold" : undefined}>{tail}</span>}
    </span>
  );
}
