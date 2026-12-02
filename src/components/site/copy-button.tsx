"use client";

import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

/** Copies text to the clipboard and confirms with a toast. */
export function CopyButton({ value, label = "Copy", className }: { value: string; label?: string; className?: string }) {
  const toast = useToast();

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      toast.add({ title: "Copied", description: value });
    } catch {
      toast.add({ title: "Couldn’t copy", description: "Select the text and copy it manually." });
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`${label} ${value}`}
      className={cn("label -my-3 inline-flex min-h-11 items-center px-2 text-muted-foreground transition-colors hover:text-foreground", className)}
    >
      {label}
    </button>
  );
}
