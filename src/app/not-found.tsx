import type { Metadata } from "next";
import Link from "next/link";

import { ErrorView } from "@/components/site/error-view";

export const metadata: Metadata = {
  title: "Page not found",
};

/** 404 for any URL that doesn't match a page. */
export default function NotFound() {
  return (
    <>
      <header className="container-site flex h-16 items-center md:h-20">
        <Link href="/" className="font-serif text-xl tracking-tight md:text-[1.375rem]">
          Curated by D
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
