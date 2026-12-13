import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { SiteLogo } from "@/components/site/site-logo";
import { WhatsAppIcon } from "@/components/site/whatsapp";
import {
  placeholderContact,
  services,
  siteConfig,
  whatsappHref,
} from "@/lib/site";

const companyLinks = [
  { href: "/about", label: "About SendAsap" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/coaching", label: "Business Coaching" },
  { href: "/contact", label: "Contact" },
  { href: "/quote", label: "Get a Quote" },
];

export function SiteFooter() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div className="max-w-sm">
            <SiteLogo tone="light" />
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Procurement, international shipping and delivery for individuals
              and businesses across Nigeria. Based in Lagos, sourcing and
              shipping from China, Turkey, the USA, the UK, Vietnam and beyond.
            </p>
            <p className="mt-5 flex items-start gap-2 text-[0.82rem] text-white/60">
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
          </div>

          <div>
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-white/60">
              Services
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/65">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="transition hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-white/60">
              Company
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/65">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/dashboard"
                  className="transition hover:text-white"
                >
                  Client portal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-white/60">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/65">
              <li>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 text-orange" />
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-orange" aria-hidden />
                {siteConfig.contact.phone ?? placeholderContact}
              </li>
              <li>
                <a
                  href={
                    siteConfig.contact.email
                      ? `mailto:${siteConfig.contact.email}`
                      : undefined
                  }
                  className="flex items-center gap-2 transition hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-orange" aria-hidden />
                  <span className="break-all">
                    {siteConfig.contact.email ?? placeholderContact}
                  </span>
                </a>
              </li>
            </ul>
            <Link
              href="/quote"
              className="mt-6 inline-flex h-10 items-center rounded-md bg-orange px-4 text-xs font-semibold text-navy transition hover:bg-orange-600"
            >
              Request a quote
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[0.72rem] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/quote" className="transition hover:text-white">
              Get a quote
            </Link>
            <Link href="/credits" className="transition hover:text-white">
              Photo credits
            </Link>
            <Link href="/dashboard" className="transition hover:text-white">
              Client portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
