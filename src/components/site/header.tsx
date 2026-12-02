"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { BrandMark } from "./brand-mark";
import { Wordmark } from "./wordmark";
import { MenuIcon, type MenuContact, MobileMenu } from "./mobile-menu";
import { isActive, NAV } from "./nav";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Pages that open with a full-bleed dark hero the header floats over. */
const DARK_HERO_PAGES = new Set(["/", "/services", "/our-work", "/contact"]);

export function Header({ title, contact = {} }: { title: string; contact?: MenuContact }) {
  const pathname = usePathname();
  // The menu remembers which page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24);
    setPastHero(y > window.innerHeight - 96);
  });

  // Over a dark hero the header uses the dark theme: transparent at the very top,
  // then solid as soon as the page scrolls, so hero content never shows through it.
  const overlay = DARK_HERO_PAGES.has(pathname) && !pastHero;
  const transparent = overlay && !scrolled;

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // Menu keyboard behaviour: focus moves in on open and back to the toggle on close,
  // Escape closes, and Tab stays inside the header + menu while it is open.
  useEffect(() => {
    if (!open) {
      if (wasOpen.current) toggleRef.current?.focus();
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;
    const first = headerRef.current?.querySelector<HTMLElement>("#mobile-menu a");
    first?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        return;
      }
      if (e.key !== "Tab" || !headerRef.current) return;
      const items = Array.from(
        headerRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    // Close if the screen grows to the desktop layout (e.g. rotating a tablet).
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => desktop.matches && setOpenOn(null);

    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,color] duration-500",
        overlay && "dark text-foreground",
        transparent ? "bg-transparent" : "bg-background",
        scrolled ? "border-border" : "border-transparent",
      )}
    >
      <div className="container-site flex h-16 items-center justify-between md:h-20">
        <Link
          href="/"
          className={cn(
            "relative z-50 flex min-h-11 items-center gap-3 transition-colors duration-500",
            open && "text-ivory",
          )}
          aria-label={`${title}, home`}
        >
          <BrandMark size={40} priority className="size-9 md:size-10" />
          <Wordmark name={title} goldTail className="text-[0.9rem] tracking-[0.2em] md:text-[0.95rem]" />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-9">
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center text-[0.8125rem] tracking-wide transition-colors duration-300",
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                  {active && (
                    <motion.span
                      layoutId="nav-rule"
                      className="absolute -bottom-2 left-0 h-[1.5px] w-5 bg-gold"
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpenOn(open ? null : pathname)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className={cn(
            "relative z-50 -mr-3 flex h-11 items-center gap-3 px-3 transition-colors duration-500 md:hidden",
            open && "text-ivory",
          )}
        >
          <span aria-hidden className="label">
            {open ? "Close" : "Menu"}
          </span>
          <MenuIcon open={open} />
        </button>
      </div>

      <AnimatePresence>
        {open && <MobileMenu pathname={pathname} contact={contact} onNavigate={close} />}
      </AnimatePresence>
    </header>
  );
}

/** Static header shown until the current URL is known. */
export function HeaderFallback({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-transparent bg-background">
      <div className="container-site flex h-16 items-center justify-between md:h-20">
        <Link href="/" className="flex min-h-11 items-center gap-3">
          <BrandMark size={40} priority className="size-9 md:size-10" />
          <Wordmark name={title} goldTail className="text-[0.9rem] tracking-[0.2em] md:text-[0.95rem]" />
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-9">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[0.8125rem] tracking-wide text-muted-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <span className="-mr-3 flex h-11 items-center gap-3 px-3 md:hidden">
          <span className="label">Menu</span>
          <MenuIcon open={false} />
        </span>
      </div>
    </header>
  );
}
