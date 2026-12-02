"use client";

import { cn } from "@/lib/utils";

/** Page numbers to show: first, last, current ±1, with gaps as "…". */
function pages(current: number, total: number): (number | "gap")[] {
  const set = new Set([1, total, current - 1, current, current + 1].filter((p) => p >= 1 && p <= total));
  const sorted = [...set].sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push("gap");
    out.push(p);
  });
  return out;
}

/** Previous / numbered pages / next. Renders nothing when there is one page. */
export function Pagination({
  page,
  total,
  onChange,
  className,
}: {
  page: number;
  total: number;
  onChange: (page: number) => void;
  className?: string;
}) {
  if (total <= 1) return null;
  const step = "label flex h-11 items-center gap-2 px-2 transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-30";

  return (
    <nav aria-label="Pagination" className={cn("flex items-center justify-between gap-4 border-t border-border pt-6", className)}>
      <button type="button" className={cn(step, "text-muted-foreground")} disabled={page === 1} onClick={() => onChange(page - 1)}>
        <span aria-hidden>←</span> Previous
      </button>

      <ol className="flex items-center gap-1">
        {pages(page, total).map((p, i) =>
          p === "gap" ? (
            <li key={`gap-${i}`} aria-hidden className="px-2 text-muted-foreground">
              …
            </li>
          ) : (
            <li key={p}>
              <button
                type="button"
                onClick={() => onChange(p)}
                aria-label={`Page ${p}`}
                aria-current={p === page ? "page" : undefined}
                className={cn(
                  "relative flex size-11 items-center justify-center text-sm tabular-nums transition-colors",
                  p === page ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {String(p).padStart(2, "0")}
                {p === page && <span aria-hidden className="absolute bottom-1.5 h-[1.5px] w-4 bg-gold" />}
              </button>
            </li>
          ),
        )}
      </ol>

      <button type="button" className={cn(step, "text-muted-foreground")} disabled={page === total} onClick={() => onChange(page + 1)}>
        Next <span aria-hidden>→</span>
      </button>
    </nav>
  );
}
