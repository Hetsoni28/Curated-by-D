import { cacheLife } from "next/cache";
import Link from "next/link";

import type { Settings } from "@/sanity/types";

import { BrandMark } from "./brand-mark";
import { NAV } from "./nav";
import { Wordmark } from "./wordmark";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer({ settings }: { settings: Settings }) {
  const title = settings?.title ?? "CURATEDBY.D";
  const socials = settings?.socialLinks?.filter((s) => s.url) ?? [];
  const year = await currentYear();

  return (
    <footer className="dark bg-background text-foreground">
      <div className="container-site pt-20 pb-10 md:pt-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="label text-muted-foreground">Start a project</p>
            {settings?.email ? (
              <a
                href={`mailto:${settings.email}`}
                className="mt-5 inline-flex min-h-11 items-center font-serif text-3xl break-all decoration-gold decoration-1 underline-offset-[0.2em] hover:underline md:text-5xl"
              >
                {settings.email}
              </a>
            ) : (
              <Link
                href="/contact"
                className="mt-5 inline-flex min-h-11 items-center font-serif text-3xl decoration-gold decoration-1 underline-offset-[0.2em] hover:underline md:text-5xl"
              >
                Get in touch
              </Link>
            )}
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-8">
            <p className="label text-muted-foreground">Pages</p>
            <ul className="mt-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-11 items-center text-sm transition-colors hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {socials.length > 0 && (
            <div className="md:col-span-2">
              <p className="label text-muted-foreground">Follow</p>
              <ul className="mt-3">
                {socials.map((s, i) => (
                  <li key={s._key ?? i}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center text-sm transition-colors hover:text-gold"
                    >
                      {s.platform ?? s.url}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div aria-hidden className="mt-24 flex items-center gap-[3vw] select-none">
          <BrandMark size={240} className="size-[clamp(3rem,10vw,10rem)]" />
          <Wordmark name={title} goldTail className="text-[clamp(1.75rem,7.6vw,8.5rem)] leading-none tracking-[0.06em]" />
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {title}
            {settings?.address && <span className="sm:hidden"> · {settings.address}</span>}
          </p>
          {settings?.address && <p className="hidden sm:block">{settings.address}</p>}
          <p>
            Design &amp; development by{" "}
            <a
              href="https://www.hntech.in/"
              target="_blank"
              rel="noopener"
              className="text-foreground underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
            >
              HN Tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
