import { ArrowRight } from "lucide-react";

import { Magnetic } from "@/components/site/magnetic";
import { Container, SiteButton } from "@/components/site/ui";
import { WhatsAppButton } from "@/components/site/whatsapp";

export function CtaBand({
  title = "Let's Get Your Products Moving.",
  description = "Tell us what you need, where it is coming from and when you need it. We will come back with a clear next step, or you can message us directly on WhatsApp.",
  quoteHref = "/quote",
}: {
  title?: string;
  description?: string;
  quoteHref?: string;
}) {
  return (
    <section className="bg-paper">
      <Container className="py-16 sm:py-20">
        <div className="relative overflow-hidden rounded-xl bg-navy px-6 py-11 text-white sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div
            aria-hidden
            className="absolute inset-y-0 right-0 w-2/3 bg-[radial-gradient(circle_at_70%_50%,rgba(242,106,33,0.22),transparent_65%)]"
          />
          <div className="relative max-w-2xl">
            <h2 className="text-balance font-display text-3xl font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[2.9rem] lg:leading-[1.05]">
              {title}
            </h2>
            <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-white/65 sm:text-base">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <SiteButton href={quoteHref} size="lg">
                  Get a Quote
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </SiteButton>
              </Magnetic>
              <WhatsAppButton variant="light" size="lg" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
