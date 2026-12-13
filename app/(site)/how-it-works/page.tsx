import type { Metadata } from "next";
import {
  MessageSquare,
  Package,
  Plus,
  Search,
  Ship,
} from "lucide-react";

import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import {
  Container,
  SectionHeading,
  SiteButton,
} from "@/components/site/ui";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { faqs } from "@/lib/site";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = pageMetadata({
  title: "How It Works",
  description:
    "The SendAsap process for international procurement and shipping: tell us what you need, we source it, arrange shipping and deliver to you in Nigeria.",
  path: "/how-it-works",
});

const steps = [
  {
    number: "01",
    title: "Tell us what you need",
    icon: MessageSquare,
    copy: "Send the product name, photos or a supplier link, the quantity, origin and destination. If you are unsure whether you need air express, sea cargo or ground shipping, say so and we will suggest the sensible option.",
  },
  {
    number: "02",
    title: "We source your products",
    icon: Search,
    copy: "We research suppliers, compare options and confirm specifications with you. You receive a clear quote before any order is placed, so there are no surprise costs halfway through.",
  },
  {
    number: "03",
    title: "We arrange shipping",
    icon: Ship,
    copy: "Once you approve, we coordinate collection or consolidation at origin and move the goods on the agreed freight route to Nigeria. We keep you posted at handover, transit and arrival.",
  },
  {
    number: "04",
    title: "Receive your delivery",
    icon: Package,
    copy: "We coordinate clearing and delivery in Lagos, or onward ground shipping for other states. Handover is confirmed with you, so you know exactly when the goods reach your address.",
  },
];

const preparation = [
  "Product name, photos or supplier link",
  "Estimated quantity",
  "Origin country and destination",
  "Preferred timeline, if you have one",
  "Any specification that matters (size, colour, voltage…)",
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How It Works"
        title="From your first message to final delivery."
        description="No jargon and no mystery steps. Here is how a SendAsap procurement or shipping request moves from your brief to your door."
      >
        <SiteButton href="/quote" size="lg">
          Start a request
        </SiteButton>
        <WhatsAppButton variant="light" size="lg" />
      </PageHero>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="The process"
              title="A simple path, even for a first order."
              description="We handle the coordination. You make the decisions, and we make sure you have the information to make them."
            />
            <div className="mt-8 rounded-xl border border-line bg-paper p-6">
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-slate">
                What to prepare
              </p>
              <ul className="mt-4 space-y-2.5">
                {preparation.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-navy"
                  >
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-slate">
                Nothing is mandatory except a destination and a description of
                what you want. We can fill the gaps together.
              </p>
            </div>
          </div>

          <Reveal>
            <ol className="relative">
              <span
                aria-hidden
                className="absolute left-5 top-3 h-[calc(100%-1.5rem)] w-px bg-line sm:left-6"
              />
              {steps.map((step) => (
                <li
                  key={step.number}
                  className="relative flex gap-5 pb-10 last:pb-0 sm:gap-7"
                >
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-white font-display text-sm font-semibold text-orange-700 sm:h-12 sm:w-12 sm:text-base">
                    {step.number}
                  </span>
                  <div className="pt-1">
                    <div className="flex items-center gap-3">
                      <step.icon
                        className="h-4 w-4 text-navy/30"
                        aria-hidden
                      />
                      <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-navy">
                        {step.title}
                      </h2>
                    </div>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate">
                      {step.copy}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-line bg-paper py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <SectionHeading
            eyebrow="First-time questions"
            title="Answered plainly."
            description="If your question is not here, send it to us and we will answer it directly."
          />
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-navy [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <Plus
                    className="h-4 w-4 shrink-0 text-slate transition group-open:rotate-45"
                    aria-hidden
                  />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
