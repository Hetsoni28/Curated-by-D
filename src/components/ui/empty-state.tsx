import { cn } from "@/lib/utils";

/**
 * Shown when a section has nothing to display yet.
 * `compact` is a one-line note; the full version has a title, text and an action.
 */
export function EmptyState({
  title,
  children,
  action,
  compact,
  className,
}: {
  title?: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
  compact?: boolean;
  className?: string;
}) {
  if (compact) {
    return (
      <div className={cn("border border-dashed border-border px-6 py-14 text-center", className)}>
        <p className="label text-muted-foreground">{children ?? title}</p>
      </div>
    );
  }
  return (
    <div className={cn("border-t border-border pt-10", className)}>
      {title && <p className="font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] tracking-[-0.02em]">{title}</p>}
      {children && <div className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">{children}</div>}
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
}
