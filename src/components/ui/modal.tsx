"use client";

import { Dialog } from "@base-ui/react/dialog";

import { cn } from "@/lib/utils";

/**
 * Accessible modal (Base UI Dialog): traps focus, closes on Escape or a click
 * outside, restores focus afterwards and locks page scroll while open.
 */
export function Modal({
  open,
  onOpenChange,
  title,
  description,
  hideTitle,
  className,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  /** Keep the title for screen readers only. */
  hideTitle?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[200] bg-midnight/85 backdrop-blur-sm transition-opacity duration-300 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup
          className={cn(
            "dark fixed top-1/2 left-1/2 z-[201] w-[min(94vw,70rem)] -translate-x-1/2 -translate-y-1/2 text-foreground outline-none",
            "transition-[opacity,transform] duration-500 ease-editorial data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
            className,
          )}
        >
          <div className="mb-4 flex items-start justify-between gap-6">
            <div className={hideTitle ? "sr-only" : undefined}>
              <Dialog.Title className="font-serif text-2xl md:text-3xl">{title}</Dialog.Title>
              {description && (
                <Dialog.Description className="label mt-2 text-muted-foreground">{description}</Dialog.Description>
              )}
            </div>
            <Dialog.Close
              aria-label="Close"
              className="label -mr-2 ml-auto flex h-11 items-center gap-3 px-2 text-ivory/70 transition-colors hover:text-ivory"
            >
              Close
              <span aria-hidden className="relative block size-4">
                <span className="absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 rotate-45 bg-current" />
                <span className="absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 -rotate-45 bg-current" />
              </span>
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
