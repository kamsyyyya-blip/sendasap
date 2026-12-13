import { Container, Eyebrow, SiteButton } from "@/components/site/ui";

export default function SiteNotFound() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <Container className="max-w-2xl text-center">
        <div className="flex justify-center">
          <Eyebrow>404 · Off the route</Eyebrow>
        </div>
        <h1 className="mt-5 text-balance font-display text-4xl font-semibold tracking-[-0.04em] text-navy sm:text-5xl">
          This page is not on our manifest.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-pretty text-sm leading-relaxed text-slate">
          The link may have moved or been retired. Head back home, explore our
          services, or send us a message and we will point you the right way.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <SiteButton href="/">Back to home</SiteButton>
          <SiteButton href="/contact" variant="outline">
            Contact us
          </SiteButton>
        </div>
      </Container>
    </section>
  );
}
