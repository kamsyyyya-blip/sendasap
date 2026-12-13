"use client";

import { useEffect } from "react";

import { AlertIcon } from "@/components/icons";
import { Button } from "@/components/ui";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 py-16 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-md border border-ember/30 bg-ember/10 text-ember">
        <AlertIcon className="h-5 w-5" />
      </span>
      <h1 className="mt-6 text-3xl font-semibold tracking-tighter text-bone">
        Something went off-route.
      </h1>
      <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-muted">
        We hit an unexpected error while loading this page. Try again, and if it
        keeps happening the team can check it.
      </p>
      {error.digest && (
        <p className="mt-3 font-mono text-[0.68rem] text-muted">
          Reference: {error.digest}
        </p>
      )}
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button onClick={reset}>Try again</Button>
        <a
          href="/dashboard"
          className="inline-flex h-11 items-center rounded-md border border-bone/20 px-4 text-sm text-bone transition hover:bg-bone/[0.06]"
        >
          Go to dashboard
        </a>
      </div>
    </div>
  );
}
