"use client";

import "./globals.css";

/**
 * Last-resort error screen, used when the root layout itself fails.
 * It replaces the whole document, so it carries its own <html> and <body>
 * and uses system fonts.
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body
        className="flex min-h-screen flex-col justify-center bg-background px-6 text-foreground antialiased md:px-10"
        style={{ fontFamily: "ui-sans-serif, system-ui, sans-serif" }}
      >
        <title>Something went wrong · Curated by D</title>
        <p className="label text-muted-foreground">Curated by D</p>
        <h1
          className="mt-8 max-w-[13ch] text-[clamp(2.75rem,8vw,7rem)] leading-[0.95]"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          We’ll be right back.
        </h1>
        <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
          The site hit an unexpected problem. Please try again in a moment.
        </p>
        <div className="mt-12 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex h-11 items-center bg-primary px-6 text-sm tracking-wide text-primary-foreground"
          >
            Try again
          </button>
          {/* A plain <a> forces a full reload, which is what we want here. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="inline-flex h-11 items-center border border-foreground px-6 text-sm tracking-wide">
            Back to home
          </a>
        </div>
      </body>
    </html>
  );
}
