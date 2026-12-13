import type { Metadata } from "next";
import { Suspense } from "react";

import { PageHero } from "@/components/site/page-hero";
import { QuoteForm } from "@/components/site/quote-form";
import { Container } from "@/components/site/ui";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Get a Quote",
  description:
    "Request a procurement or shipping quote from SendAsap. Tell us the product, quantity, origin and destination and our Lagos team will review it.",
  path: "/quote",
});

const nextSteps = [
  {
    title: "We review your request",
    copy: "The team checks the product, route and any supplier details you shared.",
  },
  {
    title: "We clarify the details",
    copy: "If something important is missing, we ask before making assumptions.",
  },
  {
    title: "We send you a quote",
    copy: "You get a clear quote before anything is ordered or shipped.",
  },
];

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Get a Quote"
        title="Tell us what you want to source or ship."
        description="Share a few details and we will review it. If you have a supplier link, include it. If not, a clear product description is enough to start."
      >
        <WhatsAppButton variant="light" size="lg" />
      </PageHero>

      <section className="bg-paper py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <div className="rounded-xl border border-line bg-white p-6 sm:p-8 lg:p-10">
            <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-navy">
                  Quote request
                </h2>
                <p className="mt-1 text-sm text-slate">
                  All fields except additional information are required.
                </p>
              </div>
              <span className="hidden rounded-full border border-line px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-slate sm:inline">
                SendAsap
              </span>
            </div>
            <div className="mt-7">
              <Suspense
                fallback={
                  <div className="h-64 animate-pulse rounded-md bg-paper" />
                }
              >
                <QuoteForm />
              </Suspense>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border border-line bg-white p-6">
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-slate">
                What happens next
              </p>
              <ol className="mt-4 space-y-4">
                {nextSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="font-mono text-xs text-orange-700">
                      0{index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy">
                        {step.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate">
                        {step.copy}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl bg-navy p-6 text-white">
              <p className="font-display text-lg font-semibold tracking-[-0.02em]">
                Need it faster?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                Message us on WhatsApp with a product photo or supplier link.
              </p>
              <WhatsAppButton className="mt-5 w-full" />
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
