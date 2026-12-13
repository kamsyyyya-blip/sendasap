import type { Metadata } from "next";
import { Check } from "lucide-react";

import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { ServiceVisual } from "@/components/site/service-visual";
import { SiteButton, Container } from "@/components/site/ui";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { services } from "@/lib/site";
import { pageMetadata } from "@/lib/site-metadata";
import { cn } from "@/lib/cn";

export const metadata: Metadata = pageMetadata({
  title: "Our Services",
  description:
    "International procurement, overseas shipping, express freight, ground shipping, same-day Lagos delivery and importation coaching from SendAsap.",
  path: "/services",
  imageAlt: "Cargo containers and port infrastructure in Lagos",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything between the supplier and your door."
        description="Procurement, shipping, delivery and coaching. Choose the part you need, or hand us the whole journey."
      >
        <SiteButton href="/quote" size="lg">
          Request a service
        </SiteButton>
        <WhatsAppButton variant="light" size="lg" />
      </PageHero>

      <section className="border-b border-line bg-white">
        <Container className="flex gap-2 overflow-x-auto py-4">
          {services.map((service) => (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              className="shrink-0 rounded-full border border-line px-3.5 py-1.5 text-xs font-medium text-navy/70 transition hover:border-navy/25 hover:text-navy"
            >
              {service.title}
            </a>
          ))}
        </Container>
      </section>

      {services.map((service, index) => (
        <section
          key={service.slug}
          id={service.slug}
          className={cn(
            "scroll-mt-24 border-b border-line",
            index % 2 === 0 ? "bg-white" : "bg-paper",
          )}
        >
          <Container className="grid items-center gap-8 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
            <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
              <p className="flex items-center gap-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-slate">
                <span aria-hidden className="h-px w-6 bg-orange" />
                Service 0{index + 1}
              </p>
              <h2 className="mt-4 text-balance font-display text-3xl font-semibold tracking-[-0.035em] text-navy sm:text-4xl">
                {service.title}
              </h2>
              <p className="mt-4 text-pretty text-[0.95rem] leading-relaxed text-slate">
                {service.description}
              </p>
              <ul className="mt-6 space-y-2.5">
                {service.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm text-navy"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                      aria-hidden
                    />
                    {benefit}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <SiteButton
                  href={`/quote?service=${encodeURIComponent(service.title)}`}
                >
                  Request this service
                </SiteButton>
                <WhatsAppButton
                  variant="outline"
                  label="Ask on WhatsApp"
                  message={`Hello SendAsap, I would like to ask about ${service.title}.`}
                />
              </div>
            </div>

            <div className={index % 2 === 1 ? "lg:order-1" : undefined}>
              <ServiceVisual service={service} priority={index === 0} />
            </div>
          </Container>
        </section>
      ))}

      <CtaBand />
    </>
  );
}
