import type { Metadata } from "next";
import { ArrowRight, MapPin } from "lucide-react";

import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { TiltCard } from "@/components/site/tilt-card";
import {
  Container,
  SectionHeading,
  SiteButton,
} from "@/components/site/ui";
import { siteConfig } from "@/lib/site";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "SendAsap Procurement and Logistics is a Lagos-based company helping Nigerian individuals and businesses source products internationally and manage shipping and delivery.",
  path: "/about",
});

const commitments = [
  {
    title: "Clarity first",
    copy: "We confirm what you are buying, what it costs and what happens next before you commit.",
  },
  {
    title: "Care in the details",
    copy: "Product specifications, addresses, documents and handovers are checked and double-checked.",
  },
  {
    title: "Access for everyone",
    copy: "We work with individual shoppers, small retailers and growing wholesalers alike.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SendAsap"
        title="A Lagos company built for the way Nigeria imports."
        description="SendAsap Procurement and Logistics helps individuals and businesses source products internationally, including China, Turkey, the USA, the UK and Vietnam, and manage shipping and delivery back home."
      >
        <SiteButton href="/quote" size="lg">
          Start a request
          <ArrowRight className="h-4 w-4" aria-hidden />
        </SiteButton>
        <SiteButton href="/contact" variant="light" size="lg">
          Contact us
        </SiteButton>
      </PageHero>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Who we are"
              title="International sourcing, without the runaround."
            />
            <div className="mt-8 hidden rounded-xl border border-line bg-paper p-5 lg:block">
              <p className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate">
                <MapPin className="h-4 w-4 text-orange" aria-hidden />
                Based in Ipaja, Lagos
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                Also operating near Ayobo Market along Ipaja Road.
              </p>
            </div>
          </div>

          <div className="space-y-5 text-[0.95rem] leading-relaxed text-slate lg:col-span-7 lg:pt-2">
            <p className="text-lg leading-relaxed text-navy">
              SendAsap Procurement and Logistics is an international
              procurement and logistics company headquartered in Ipaja, Lagos.
              We help individuals and businesses source products
              internationally, including China, Turkey, the USA, the UK and
              Vietnam, and manage shipping and delivery to Nigeria.
            </p>
            <p>
              Our work sits between the supplier abroad and the customer at
              home: checking product details, coordinating freight, following
              clearing and getting the goods to the right address. We also work
              with aspiring entrepreneurs who want to understand importation
              and build e-commerce businesses.
            </p>
            <p>
              Operating from Ipaja, and near Ayobo Market along Ipaja Road,
              keeps us close to the everyday commerce our customers are part
              of. Our target is simple: fewer unanswered messages, fewer
              surprises, and a clearer path from a supplier link to your door.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-paper py-16 sm:py-20 lg:py-24">
        <Container className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <TiltCard>
              <div className="rounded-xl border border-line bg-white p-6 sm:p-8">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-navy font-display text-2xl font-semibold tracking-wide text-white">
                  AFI
                </div>
                <p className="mt-6 font-display text-2xl font-semibold tracking-[-0.02em] text-navy">
                  {siteConfig.founder}
                </p>
                <p className="mt-1 text-sm text-slate">
                  Founder, SendAsap Procurement and Logistics
                </p>
                <p className="mt-4 flex items-center gap-2 text-xs text-slate">
                  <MapPin className="h-4 w-4 text-orange" aria-hidden />
                  Ipaja, Lagos, Nigeria
                </p>
                <div className="mt-6 h-px bg-line" />
                <p className="mt-4 text-xs leading-relaxed text-slate">
                  A Lagos-based team serving individuals and businesses across
                  Nigeria.
                </p>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.08}>
            <SectionHeading
              eyebrow="The founder"
              title="A practical view of importation, from Lagos."
            />
            <div className="mt-6 space-y-5 text-[0.95rem] leading-relaxed text-slate">
              <p>
                SendAsap was founded by Ajayi Funmilola Ifeoluwa and is run
                from Ipaja, Lagos. The company exists to help Nigerian
                individuals and businesses reach international markets without
                carrying every supplier, agent and delivery step alone.
              </p>
              <p>
                Ajayi leads the business across procurement, shipping
                coordination and customer support, and shares that experience
                through SendAsap&apos;s importation and e-commerce coaching.
                The emphasis is on clear information before a purchase,
                careful follow-up while goods are moving, and an honest
                explanation when something sits outside the team&apos;s
                control.
              </p>
              <p>
                SendAsap also operates near Ayobo Market along Ipaja Road,
                staying close to the trading community it serves.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="What drives us"
            title="Mission and vision."
            description="The standard we hold ourselves to as we grow."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-navy p-7 text-white sm:p-9">
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-orange">
                Our mission
              </p>
              <p className="mt-4 font-display text-[1.35rem] font-semibold leading-snug tracking-[-0.02em] sm:text-2xl">
                To make international procurement and logistics clear,
                accessible and dependable for Nigerian individuals and
                businesses.
              </p>
            </div>
            <div className="rounded-xl border border-line bg-paper p-7 sm:p-9">
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-slate">
                Our vision
              </p>
              <p className="mt-4 font-display text-[1.35rem] font-semibold leading-snug tracking-[-0.02em] text-navy sm:text-2xl">
                To be the trusted bridge between global suppliers and Nigerian
                commerce, helping small businesses buy from the world and grow.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-paper py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our commitment"
            title="Clarity, care and access."
            description="These are the things we want every customer to feel, whether it is a first sample order or a full shipment."
          />
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
            {commitments.map((item, index) => (
              <div key={item.title} className="bg-white p-6 sm:p-7">
                <span className="font-mono text-xs text-orange-700">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-[-0.02em] text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-slate">
            SendAsap is committed to helping Nigerian individuals and
            businesses access international markets with confidence, from a
            first sample order to a growing e-commerce operation.
          </p>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
