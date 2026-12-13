import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/site/contact-form";
import { PageHero } from "@/components/site/page-hero";
import { Container, SiteButton } from "@/components/site/ui";
import {
  WhatsAppButton,
  WhatsAppIcon,
} from "@/components/site/whatsapp";
import { placeholderContact, siteConfig, whatsappHref } from "@/lib/site";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact SendAsap Procurement and Logistics in Ipaja, Lagos. Send a message, reach us on WhatsApp, or request a procurement and shipping quote.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you need."
        description="A product, a shipment, a supplier question or coaching: send it through and the team will pick it up. WhatsApp is the quickest way to start."
      >
        <WhatsAppButton size="lg" />
        <SiteButton href="/quote" variant="light" size="lg">
          Get a quote
        </SiteButton>
      </PageHero>

      <section className="bg-paper py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start lg:gap-12">
          <div className="space-y-4">
            <div className="rounded-xl bg-navy p-6 text-white sm:p-8">
              <p className="flex items-center gap-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-white/60">
                <span aria-hidden className="h-px w-6 bg-orange" />
                Reach the team
              </p>
              <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.025em]">
                Based in Ipaja, Lagos.
              </h2>
              <address className="mt-5 space-y-4 text-sm not-italic text-white/65">
                <p className="flex gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                    aria-hidden
                  />
                  <span>
                    {siteConfig.location.address}
                    <br />
                    {siteConfig.location.landmark}
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-orange" />
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-white"
                  >
                    {siteConfig.contact.whatsappDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-orange" aria-hidden />
                  {siteConfig.contact.phone ?? placeholderContact}
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-orange" aria-hidden />
                  {siteConfig.contact.email ? (
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="break-all transition hover:text-white"
                    >
                      {siteConfig.contact.email}
                    </a>
                  ) : (
                    placeholderContact
                  )}
                </p>
              </address>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <WhatsAppButton />
                <SiteButton href="/quote" variant="light">
                  Get a quote
                </SiteButton>
              </div>
            </div>

            <div className="rounded-xl border border-line bg-white p-6">
              <p className="font-display text-lg font-semibold tracking-[-0.02em] text-navy">
                Prefer WhatsApp?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                Send a photo of the product, a supplier link, or simply
                describe what you need. It is the quickest way to start a
                conversation with the team.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-white p-6 sm:p-8 lg:p-10">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-navy">
              Send a message
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate">
              We will reply using the contact details you provide.
            </p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
