"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { ButtonArrow, buttonVariants } from "@/components/ui/button";

import { isActive, NAV } from "./nav";

const EASE = [0.22, 1, 0.36, 1] as const;

export type MenuContact = {
  email?: string;
  phone?: string;
  location?: string;
  availability?: string;
  socials?: { platform?: string; url?: string }[];
};

/** Two lines that morph into a cross. */
export function MenuIcon({ open }: { open: boolean }) {
  const line = "absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ease-editorial";
  return (
    <span aria-hidden className="relative block h-3 w-6">
      <span className={cn(line, "top-0", open && "top-1/2 -translate-y-1/2 rotate-45")} />
      <span className={cn(line, "bottom-0", open && "top-1/2 bottom-auto -translate-y-1/2 -rotate-45")} />
    </span>
  );
}

/** Full-screen mobile navigation. Rendered inside <AnimatePresence> by the header. */
export function MobileMenu({
  pathname,
  contact,
  onNavigate,
}: {
  pathname: string;
  contact: MenuContact;
  onNavigate: () => void;
}) {
  const socials = contact.socials?.filter((s) => s.url) ?? [];
  const phoneHref = contact.phone?.replace(/[^\d+]/g, "");
  const onContactPage = isActive(pathname, "/contact");

  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="dark fixed inset-0 z-40 flex h-dvh flex-col overflow-y-auto bg-background text-foreground md:hidden"
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.5, ease: EASE } }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      {/* Space for the header row, which stays on top of the menu. */}
      <div className="h-16 shrink-0" />

      <nav aria-label="Mobile" className="container-site pt-6">
        <ul className="border-t border-border">
          {NAV.map((item, i) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href} className="overflow-hidden border-b border-border">
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.7, delay: 0.12 + i * 0.06, ease: EASE }}
                >
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className="group flex min-h-[4.5rem] items-center gap-5 py-3 active:opacity-70"
                  >
                    <span className="label w-6 tabular-nums text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "font-serif text-[clamp(2.25rem,11vw,3rem)] leading-none tracking-[-0.02em]",
                        active && "text-gold italic",
                      )}
                    >
                      {item.label}
                    </span>
                    {active ? (
                      <span className="ml-auto flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-gold" />
                        <span className="label text-muted-foreground">Here</span>
                      </span>
                    ) : (
                      <span aria-hidden className="ml-auto text-xl text-muted-foreground">
                        →
                      </span>
                    )}
                  </Link>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </nav>

      <motion.div
        className="container-site mt-auto pt-10 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45, ease: EASE }}
      >
        {!onContactPage && (
          <Link
            href="/contact"
            onClick={onNavigate}
            className={buttonVariants({ variant: "gold", size: "lg", className: "w-full justify-between active:bg-ivory" })}
          >
            Start a project
            <ButtonArrow />
          </Link>
        )}

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6">
          {(contact.location || contact.availability) && (
            <div className="col-span-2">
              <dt className="label text-muted-foreground">Based in</dt>
              <dd className="mt-1.5 text-base">
                {contact.location}
                {contact.availability && <span className="text-muted-foreground"> · {contact.availability}</span>}
              </dd>
            </div>
          )}
          {contact.email && (
            <div className="col-span-2">
              <dt className="label text-muted-foreground">Email</dt>
              <dd className="mt-1.5 text-base break-all">
                <a href={`mailto:${contact.email}`} className="underline decoration-gold underline-offset-4">
                  {contact.email}
                </a>
              </dd>
            </div>
          )}
          {contact.phone && (
            <div>
              <dt className="label text-muted-foreground">Phone</dt>
              <dd className="mt-1.5 text-base">
                <a href={`tel:${phoneHref}`}>{contact.phone}</a>
              </dd>
            </div>
          )}
          {socials.length > 0 && (
            <div>
              <dt className="label text-muted-foreground">Follow</dt>
              <dd className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-base">
                {socials.map((s, i) => (
                  <a key={s.url ?? i} href={s.url} target="_blank" rel="noreferrer">
                    {s.platform ?? "Link"} ↗
                  </a>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </motion.div>
    </motion.div>
  );
}
