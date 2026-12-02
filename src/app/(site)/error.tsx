"use client";

import { useEffect } from "react";

import { ErrorView } from "@/components/site/error-view";
import { Button } from "@/components/ui/button";

/** Shown inside the site layout (header and footer stay) when a page fails to render. */
export default function SiteError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest = error instanceof Error && "digest" in error ? String(error.digest) : undefined;

  return (
    <ErrorView
      code={digest ? `Error · ${digest}` : "Error"}
      title="Something went off script."
      body="This page couldn’t load just now. Trying again usually fixes it."
      action={
        <Button variant="line" onClick={() => retry()}>
          Try again
        </Button>
      }
    />
  );
}
