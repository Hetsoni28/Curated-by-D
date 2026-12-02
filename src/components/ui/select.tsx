import { cn } from "@/lib/utils";

import { controlClass } from "./field";

/**
 * Native <select> styled like the other fields. Native keeps the phone's own
 * picker on mobile and full keyboard/screen-reader support everywhere.
 */
export function Select({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        data-slot="select"
        className={cn(controlClass, "cursor-pointer appearance-none pr-8", className)}
        {...props}
      >
        {children}
      </select>
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-muted-foreground"
      >
        <path d="M3.5 6 8 10.5 12.5 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
