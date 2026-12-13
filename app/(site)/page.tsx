import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  MessageSquare,
  Package,
  Search,
  Ship,
} from "lucide-react";

import { CtaBand } from "@/components/site/cta-band";
import { Magnetic } from "@/components/site/magnetic";
import { Reveal } from "@/components/site/reveal";
import { TiltCard } from "@/components/site/tilt-card";
import { ServiceIcon } from "@/components/site/service-icon";
import {
  Container,
  Eyebrow,
  SectionHeading,
  SiteButton,
} from "@/components/site/ui";
import { cn } from "@/lib/cn";
import {
  coachingTopics,
  processSteps,
  services,
  shippingOrigins,
  trustPoints,
  whyChoose,
  type Service,
} from "@/lib/site";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = pageMetadata({
  title: "International Procurement & Logistics",
  description:
    "SendAsap helps individuals and businesses source products internationally, with shipping from China, Turkey, the USA, the UK and Vietnam to Nigeria.",
  path: "/",
  imageAlt:
    "Cargo containers and port infrastructure at Apapa Harbour in Lagos, Nigeria",
});

const previewSlugs = [
  "international-procurement",
  "overseas-shipping",
  "international-freight",
  "same-day-delivery",
  "importation-coaching",
];

const processIcons = {
  chat: MessageSquare,
  search: Search,
  ship: Ship,
  package: Package,
} as const;

function ServicePreview({
  service,
  index,
  withImage = false,
  className,
}: {
  service: Service;
  index: number;
  withImage?: boolean;
  className?: string;
}) {
  const href =
    service.slug === "importation-coaching"
      ? "/coaching"
      : `/services#${service.slug}`;

  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition duration-300 hover:border-navy/25",
        className,
      )}
    >
      {withImage && service.image && (
        <div className="relative aspect-[16/9] overflow-hidden bg-navy">
          <Image
            src={service.image}
            alt={service.imageAlt ?? ""}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-navy/5 to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[0.6rem] font-semibold tracking-[0.14em] text-navy">
            0{index + 1}
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {!withImage && (
          <div className="flex items-center justify-between">
            <ServiceIcon name={service.icon} className="h-5 w-5 text-orange" />
            <span className="font-mono text-[0.62rem] text-slate">
              0{index + 1}
            </span>
          </div>
        )}
        <h3
          className={cn(
            "font-display font-semibold tracking-[-0.02em] text-navy",
            withImage ? "text-xl" : "mt-4 text-lg",
          )}
        >
          {service.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">
          {service.short}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-navy transition group-hover:text-orange-700">
          Learn more
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const previewServices = services.filter((service) =>
    previewSlugs.includes(service.slug),
  );

  return (
    <>
      {/* Hero ------------------------------------------------------------- */}
      <section className="relative overflow-hidden border-b border-line bg-white">
        <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14 lg:py-20">
          <Reveal inView={false}>
            <Eyebrow>Procurement · Freight · Delivery</Eyebrow>
            <h1 className="mt-5 text-balance font-display text-[2.55rem] font-semibold leading-[1.03] tracking-[-0.045em] text-navy sm:text-6xl lg:text-[3.9rem] xl:text-[4.25rem]">
              Your Gateway to{" "}
              <span className="text-orange">Global Shopping</span> &amp;
              Smarter Importation.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-[0.95rem] leading-relaxed text-slate sm:text-base">
              From sourcing products internationally to delivering them safely
              to your doorstep, SendAsap makes global procurement and shipping
              easier for individuals and businesses across Nigeria.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <SiteButton href="/quote" size="lg">
                  Get a Quote
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </SiteButton>
              </Magnetic>
              <SiteButton
                href="/services"
                variant="outline"
                size="lg"
              >
                Explore Our Services
              </SiteButton>
            </div>
            <p className="mt-8 flex items-center gap-2 text-xs text-slate">
              <MapPin className="h-4 w-4 text-orange" aria-hidden />
              Ipaja, Lagos · serving individuals and businesses across Nigeria
            </p>
          </Reveal>

          <Reveal inView={false} delay={0.12}>
            <div className="relative overflow-hidden rounded-xl border border-line bg-navy">
              <div className="relative h-[320px] sm:h-[420px] lg:h-[520px]">
                <Image
                  src="/images/apapa-harbour.jpg"
                  alt="Cargo containers and port infrastructure at Apapa Harbour in Lagos"
                  fill
                  priority
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-white/55">
                  Global sourcing · Lagos delivery
                </p>
                <p className="mt-1.5 font-display text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                  Sourced abroad. Delivered home.
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between gap-4 border-l-2 border-orange pl-4 text-xs text-slate">
              <span>
                International procurement and freight, coordinated from Lagos.
              </span>
              <span className="hidden shrink-0 font-medium text-navy sm:block">
                Ipaja · Lagos
              </span>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Trust strip ------------------------------------------------------ */}
      <section className="border-b border-line bg-white">
        <Container>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-4 py-6 sm:gap-y-5 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
            {trustPoints.map(({ icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 lg:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                <ServiceIcon
                  name={icon}
                  className="h-5 w-5 shrink-0 text-orange"
                />
                <span className="text-[0.8rem] font-medium leading-snug text-navy">
                  {label}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line py-4">
            <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-slate">
              Shipping from
            </span>
            {shippingOrigins.map((origin) => (
              <span
                key={origin}
                className="rounded-full border border-line px-3 py-1 text-[0.72rem] font-medium text-navy"
              >
                {origin}
              </span>
            ))}
            <span className="text-xs text-slate">to Lagos, Nigeria</span>
          </div>
        </Container>
      </section>

      {/* Services preview ------------------------------------------------- */}
      <section className="bg-paper py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                eyebrow="What we do"
                title="Procurement and logistics, handled end to end."
                description="Whether you are buying for yourself or stocking a business, we connect the supplier, the freight and the final delivery."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <SiteButton href="/services" variant="outline">
                All services
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </SiteButton>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-12">
            {previewServices.map((service, index) => (
              <Reveal
                key={service.slug}
                delay={index * 0.04}
                className={cn(
                  index === 0 && "lg:col-span-7",
                  index === 1 && "lg:col-span-5",
                  index > 1 && "lg:col-span-4",
                )}
              >
                <TiltCard>
                  <ServicePreview
                    service={service}
                    index={index}
                    withImage={index < 2}
                  />
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works ----------------------------------------------------- */}
      <section className="border-y border-line bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="How it works"
              title="Four steps from supplier to doorstep."
              description="A straightforward process for first-time importers and experienced buyers alike."
            />
          </Reveal>

          <ol className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => {
              const Icon = processIcons[step.icon];
              return (
                <li key={step.number} className="bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-semibold tracking-tight text-orange">
                      {step.number}
                    </span>
                    <Icon
                      className="h-5 w-5 text-navy/25"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.02em] text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>

          <div className="mt-6">
            <SiteButton href="/how-it-works" variant="ghost">
              See the full process
              <ArrowRight className="h-4 w-4" aria-hidden />
            </SiteButton>
          </div>
        </Container>
      </section>

      {/* Why choose ------------------------------------------------------- */}
      <section className="bg-navy py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Why SendAsap"
              title="A calmer way to buy from abroad."
              description="International sourcing should not feel like chasing a dozen strangers across time zones. We keep the details, the paperwork and the follow-up in one place."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <SiteButton href="/about" variant="light">
                About SendAsap
              </SiteButton>
              <SiteButton
                href="/contact"
                variant="ghost"
                className="text-white hover:bg-white/10"
              >
                Talk to us
              </SiteButton>
            </div>
          </Reveal>

          <ul className="divide-y divide-white/10 border-y border-white/10">
            {whyChoose.map((item, index) => (
              <li key={item.title} className="flex gap-5 py-5">
                <span className="mt-0.5 font-mono text-[0.68rem] text-orange">
                  0{index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-white/55">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Coaching --------------------------------------------------------- */}
      <section className="bg-paper py-16 sm:py-20 lg:py-24">
        <Container className="grid items-start gap-10 lg:grid-cols-[1fr_0.92fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Business coaching"
              title="Ready to Start Your Importation Journey?"
              description="SendAsap helps aspiring entrepreneurs understand sourcing, importing and building an e-commerce business, with practical guidance drawn from real work in Lagos."
            />
            <div className="mt-7 flex flex-wrap gap-3">
              <SiteButton href="/coaching">
                Explore Business Coaching
                <ArrowRight className="h-4 w-4" aria-hidden />
              </SiteButton>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <TiltCard>
              <div className="rounded-xl border border-line bg-white p-6 sm:p-8">
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-slate">
                  What we cover
                </p>
                <ul className="mt-5 space-y-3.5">
                  {coachingTopics.map((topic) => (
                    <li key={topic.title} className="flex items-start gap-3">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                        aria-hidden
                      />
                      <span className="text-sm font-medium text-navy">
                        {topic.title}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
