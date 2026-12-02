"use client";

import { Toast } from "@base-ui/react/toast";

/**
 * Toasts (Base UI): announced to screen readers, pause on hover, swipe to
 * dismiss. Wrap the app in <ToastProvider>, then call `useToast().add({...})`.
 */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  return (
    <Toast.Provider timeout={4500} limit={3}>
      {children}
      <Toasts />
    </Toast.Provider>
  );
}

export const useToast = Toast.useToastManager;

function Toasts() {
  const { toasts } = Toast.useToastManager();
  return (
    <Toast.Portal>
      <Toast.Viewport className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[300] flex w-[min(92vw,24rem)] flex-col md:right-8 md:bottom-8">
        {toasts.map((toast) => (
          <Toast.Root
            key={toast.id}
            toast={toast}
            swipeDirection={["right", "down"]}
            className="dark absolute right-0 bottom-0 w-full border border-border bg-background p-5 pr-12 text-foreground shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] transition-[transform,opacity] duration-500 ease-editorial select-none [transform:translateY(calc(var(--toast-index)*-0.75rem))_scale(calc(1-var(--toast-index)*0.05))] data-[ending-style]:translate-y-6 data-[ending-style]:opacity-0 data-[expanded]:[transform:translateY(calc(var(--toast-offset-y)*-1-var(--toast-index)*0.75rem))] data-[limited]:opacity-0 data-[starting-style]:translate-y-6 data-[starting-style]:opacity-0"
          >
            <span aria-hidden className="absolute inset-y-0 left-0 w-[3px] bg-gold" />
            <Toast.Content>
              <Toast.Title className="font-serif text-lg leading-snug" />
              <Toast.Description className="mt-1 text-sm leading-relaxed text-muted-foreground" />
            </Toast.Content>
            <Toast.Close
              aria-label="Dismiss"
              className="absolute top-2 right-2 flex size-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
            >
              <span aria-hidden>×</span>
            </Toast.Close>
          </Toast.Root>
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  );
}
