import { cn } from "@/lib/utils";

/** Shared look for text inputs, textareas and selects: a single underline. */
export const controlClass =
  "w-full border-0 border-b border-border bg-transparent px-0 pt-2 pb-3 text-lg text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 hover:border-foreground/40 focus:border-foreground disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive";

/** Label + control + optional hint/error, wired up for screen readers. */
export function Field({
  label,
  htmlFor,
  optional,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="label flex justify-between text-muted-foreground">
        {label}
        {optional && <span className="tracking-normal normal-case opacity-70">Optional</span>}
      </label>
      {children}
      {(error || hint) && (
        <p
          id={`${htmlFor}-message`}
          className={cn("mt-2 text-sm", error ? "text-destructive" : "text-muted-foreground")}
          role={error ? "alert" : undefined}
        >
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
