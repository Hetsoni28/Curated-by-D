import Link from "next/link";

import { NAV } from "./nav";

/** Shared layout for 404 and error screens. */
export function ErrorView({
  code,
  title,
  body,
  action,
}: {
  code: string;
  title: string;
  body: string;
  action?: React.ReactNode;
}) {
  return (
    <section className="container-site flex flex-1 flex-col justify-center py-24 md:py-32">
      <div className="flex items-center gap-4">
        <span className="label text-muted-foreground">{code}</span>
        <span className="rule w-8 text-gold" />
      </div>
      <h1 className="mt-8 max-w-[13ch] text-[clamp(2.75rem,8vw,7rem)] leading-[0.95]">{title}</h1>
      <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">{body}</p>

      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
        {action}
        <Link
          href="/"
          className="inline-flex h-11 items-center bg-primary px-6 text-sm tracking-wide text-primary-foreground transition-colors hover:bg-primary/85"
        >
          Back to home
        </Link>
      </div>

      <nav aria-label="Pages" className="mt-20 border-t border-border pt-6">
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {NAV.slice(1).map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="label text-muted-foreground transition-colors hover:text-foreground">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
