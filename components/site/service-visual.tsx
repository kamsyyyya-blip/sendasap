import Image from "next/image";

import { ServiceIcon } from "@/components/site/service-icon";
import type { Service } from "@/lib/site";

export function ServiceVisual({
  service,
  priority = false,
}: {
  service: Service;
  priority?: boolean;
}) {
  if (service.image) {
    return (
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-navy">
        <Image
          src={service.image}
          alt={service.imageAlt ?? ""}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-md bg-white/95 px-3 py-2 text-xs font-semibold text-navy">
          <ServiceIcon name={service.icon} className="h-4 w-4 text-orange" />
          {service.title}
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-xl bg-navy p-7">
      <div
        aria-hidden
        className="absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:24px_24px]"
      />
      <div className="relative flex items-center justify-between">
        <ServiceIcon name={service.icon} className="h-10 w-10 text-orange" />
        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-white/60">
          SendAsap
        </span>
      </div>
      <div className="relative">
        <div className="flex items-center gap-2" aria-hidden>
          <span className="h-1.5 w-1.5 rounded-full bg-orange" />
          <span className="h-px flex-1 bg-white/15" />
          <span className="h-1.5 w-1.5 rounded-full border border-white/40" />
        </div>
        <p className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-white">
          From supplier to your door.
        </p>
        <p className="mt-1 text-sm text-white/55">
          Procurement · Freight · Delivery
        </p>
      </div>
    </div>
  );
}
