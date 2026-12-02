import { Suspense } from "react";

import { MotionProvider } from "@/components/motion/motion-provider";
import { Footer } from "@/components/site/footer";
import { Header, HeaderFallback } from "@/components/site/header";
import { ToastProvider } from "@/components/ui/toast";
import { sanityFetch } from "@/sanity/lib/fetch";
import { PROFILE_QUERY, SETTINGS_QUERY } from "@/sanity/lib/queries";
import type { Profile, Settings } from "@/sanity/types";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const [settings, profile] = await Promise.all([
    sanityFetch<Settings>({ query: SETTINGS_QUERY }),
    sanityFetch<Profile>({ query: PROFILE_QUERY }),
  ]);
  const title = settings?.title ?? "CURATEDBY.D";
  const contact = {
    email: settings?.email,
    phone: settings?.phone,
    socials: settings?.socialLinks,
    location: profile?.location ?? settings?.address,
    availability: profile?.availability,
  };

  return (
    <MotionProvider>
      <ToastProvider>
        <a
          href="#main"
          className="label sr-only z-60 bg-gold px-4 py-3 text-midnight focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        {/* The header reads the URL for its active link, so it needs a fallback while that resolves. */}
        <Suspense fallback={<HeaderFallback title={title} />}>
          <Header title={title} contact={contact} />
        </Suspense>
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer settings={settings} />
      </ToastProvider>
    </MotionProvider>
  );
}
