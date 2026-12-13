import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";

import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import {
  Container,
  SectionHeading,
  SiteButton,
} from "@/components/site/ui";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { coachingTopics } from "@/lib/site";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Business Coaching",
  description:
    "Practical importation and e-commerce coaching from SendAsap: sourcing, product research, shipping basics and business guidance for Nigerian entrepreneurs.",
  path: "/coaching",
});

const audience = [
  "Nigerian entrepreneurs starting an import business",
  "Small and medium businesses adding international sourcing",
  "Retailers and wholesalers buying from abroad",
  "Individuals who want to shop internationally with confidence",
  "Aspiring importation entrepreneurs building an e-commerce brand",
];

const approach = [
  {
    number: "01",
    title: "Start with your goal",
    copy: "We talk about what you want to import, who you plan to sell to and where you are starting from.",
  },
  {
    number: "02",
    title: "Work through the fundamentals",
    copy: "Sourcing, product research, shipping, clearing and the numbers you need to watch.",
  },
  {
    number: "03",
    title: "Apply it to your business",
    copy: "You leave with a clearer plan for your next order, supplier conversation or online store.",
  },
];

export default function CoachingPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Coaching"
        title="Learn importation by doing it properly."
        description="Practical guidance for Nigerian entrepreneurs who want to understand sourcing, shipping and e-commerce, from a team working in the trade every day."
      >
        <SiteButton href="/contact" size="lg">
          Talk about coaching
          <ArrowRight className="h-4 w-4" aria-hidden />
        </SiteButton>
        <WhatsAppButton variant="light" size="lg" />
      </PageHero>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SectionHeading
            eyebrow="The idea"
            title="Knowing the process changes the decisions you make."
            description="Importing is not just buying a product and waiting. It is choosing the right supplier, understanding landed cost, planning freight and building something customers come back for."
          />
          <div className="space-y-5 text-[0.95rem] leading-relaxed text-slate lg:pt-2">
            <p>
              SendAsap&apos;s coaching is for people who want a real
              understanding of how goods move from a supplier abroad to a
              customer in Nigeria. We cover the same fundamentals our team
              works with: sourcing, product research, shipping and the shape
              of an e-commerce business.
            </p>
            <p>
              We do not promise overnight success or guaranteed profit. What we
              can share is how the process actually works, where first-time
              importers commonly lose money, and what to confirm before you
              commit to an order.
            </p>
            <p className="border-l-2 border-orange pl-4 text-sm text-navy">
              No fixed course packages or prices are published yet. We scope
              coaching around what you need; contact us to discuss it.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-paper py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="What we cover"
            title="Five areas that make up the fundamentals."
          />
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {coachingTopics.map((topic, index) => (
              <div key={topic.title} className="bg-white p-6 sm:p-7">
                <span className="font-mono text-xs text-orange-700">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-[-0.02em] text-navy">
                  {topic.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {topic.description}
                </p>
              </div>
            ))}
            <div className="flex flex-col justify-between bg-navy p-6 text-white sm:p-7">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-orange">
                Ready to learn
              </p>
              <div>
                <p className="mt-4 font-display text-xl font-semibold tracking-[-0.02em]">
                  Not sure where to start?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  Tell us your goal and we will suggest the right starting
                  point.
                </p>
                <SiteButton
                  href="/contact"
                  variant="light"
                  size="sm"
                  className="mt-5"
                >
                  Ask a question
                </SiteButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Who it is for"
              title="Built for people doing real business."
            />
            <ul className="mt-6 space-y-3.5">
              {audience.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-navy"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <SectionHeading
              eyebrow="How it works"
              title="A conversation, not a sales pitch."
            />
            <ol className="mt-6 divide-y divide-line border-y border-line">
              {approach.map((item) => (
                <li key={item.number} className="flex gap-5 py-5">
                  <span className="font-mono text-xs text-orange-700">
                    {item.number}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-navy">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate">
                      {item.copy}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <CtaBand
        title="Ready to Start Your Importation Journey?"
        description="Tell us where you are and what you want to build. We will help you choose a sensible next step, whether that is a first sample order or a full shipment."
        quoteHref="/quote?service=Importation%20%26%20E-commerce%20Coaching"
      />
    </>
  );
}
