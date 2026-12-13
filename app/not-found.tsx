import Link from "next/link";

import { SiteLogo } from "@/components/site/site-logo";
import { Container, SiteButton } from "@/components/site/ui";

export default function NotFound() {
  return (
    <div className="site-theme flex min-h-dvh flex-col bg-paper text-navy">
      <header className="border-b border-line bg-white">
        <Container className="flex h-20 items-center justify-between gap-4">
          <SiteLogo />
          <Link
            href="/"
            className="text-sm text-slate transition hover:text-navy"
          >
            Back to home
          </Link>
        </Container>
      </header>

      <main className="flex flex-1 items-center">
        <Container className="py-20">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.3em] text-orange-700">
            404 · Off the route
          </p>
          <h1 className="mt-5 max-w-2xl text-balance font-display text-4xl font-semibold tracking-[-0.045em] text-navy sm:text-6xl">
            This page is not on our manifest.
          </h1>
          <p className="mt-5 max-w-lg text-pretty text-sm leading-relaxed text-slate">
            The link may have moved or been retired. Head back home, explore
            our services, or send us a message and we will point you the right
            way.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SiteButton href="/">Back to home</SiteButton>
            <SiteButton href="/services" variant="outline">
              Explore services
            </SiteButton>
            <SiteButton href="/contact" variant="ghost">
              Contact us
            </SiteButton>
          </div>
        </Container>
      </main>

      <footer className="border-t border-line py-6">
        <Container className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate">
          <span>SendAsap Procurement and Logistics · Ipaja, Lagos</span>
          <Link href="/quote" className="transition hover:text-navy">
            Get a quote
          </Link>
        </Container>
      </footer>
    </div>
  );
}
