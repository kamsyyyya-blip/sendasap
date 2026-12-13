import type { ReactNode } from "react";

import { Container, Eyebrow } from "@/components/site/ui";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden
        className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.10)_1px,transparent_1px)] [background-size:26px_26px]"
      />
      <div
        aria-hidden
        className="absolute -right-32 top-1/2 h-[26rem] w-[26rem] -translate-y-1/2 rounded-full bg-orange/[0.12] blur-3xl"
      />
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <Eyebrow tone="light">{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-4xl text-balance font-display text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl lg:leading-[1.02]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-pretty text-[0.95rem] leading-relaxed text-white/65 sm:text-base">
          {description}
        </p>
        {children && (
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}
