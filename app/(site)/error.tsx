"use client";

import { useEffect } from "react";

import { Container, SiteButton } from "@/components/site/ui";

export default function SiteError({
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
    <section className="bg-paper py-20 sm:py-28">
      <Container className="max-w-2xl text-center">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-orange-700">
          Something went off-route
        </p>
        <h1 className="mt-5 text-balance font-display text-4xl font-semibold tracking-[-0.04em] text-navy sm:text-5xl">
          We hit a snag loading this page.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-pretty text-sm leading-relaxed text-slate">
          Try again. If it keeps happening, the team can check it from our
          contact page.
        </p>
        {error.digest && (
          <p className="mt-3 font-mono text-[0.68rem] text-slate">
            Reference: {error.digest}
          </p>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-11 items-center rounded-md bg-orange px-5 text-sm font-semibold text-navy transition hover:bg-orange-600"
          >
            Try again
          </button>
          <SiteButton href="/contact" variant="outline">
            Contact us
          </SiteButton>
        </div>
      </Container>
    </section>
  );
}
