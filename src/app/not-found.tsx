import type { Metadata } from "next";
import Link from "next/link";

import { BrandMark } from "@/components/site/brand-mark";
import { ErrorView } from "@/components/site/error-view";
import { Wordmark } from "@/components/site/wordmark";

export const metadata: Metadata = {
  title: "Page not found",
};

/** 404 for any URL that doesn't match a page. */
export default function NotFound() {
  return (
    <>
      <header className="container-site flex h-16 items-center md:h-20">
        <Link href="/" className="flex items-center gap-3">
          <BrandMark size={40} priority className="size-9 md:size-10" />
          <Wordmark name="CURATEDBY.D" goldTail className="text-[0.9rem] tracking-[0.2em] md:text-[0.95rem]" />
        </Link>
      </header>
      <main className="flex flex-1 flex-col">
        <ErrorView
          code="404"
          title="This frame didn’t make the final cut."
          body="The page you’re looking for has moved or never existed. Try one of the pages below."
        />
      </main>
    </>
  );
}
