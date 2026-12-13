import type { Metadata } from "next";
import Link from "next/link";

import { NewShipmentForm } from "@/components/forms/shipment-forms";
import {
  CheckCircleIcon,
  ClockIcon,
  GlobeIcon,
  TruckIcon,
} from "@/components/icons";
import { Card, CardHeader, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Book a shipment" };

const nextSteps = [
  {
    icon: CheckCircleIcon,
    title: "Instant tracking ID",
    copy: "Your booking gets a unique Sendasap tracking number the moment you submit it.",
  },
  {
    icon: GlobeIcon,
    title: "Freight handover",
    copy: "We coordinate pickup or consolidation at origin and move it into the right lane.",
  },
  {
    icon: ClockIcon,
    title: "Status as it happens",
    copy: "Customs, transit and Lagos arrival updates appear in your dashboard and alerts.",
  },
];

export default function NewShipmentPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1 text-xs text-muted transition hover:text-bone"
        >
          â† Back to overview
        </Link>
        <SectionHeading
          className="mt-3"
          eyebrow="New booking"
          title="Book a shipment"
          description="Tell us where the goods are coming from and how you want them moved. We handle the rest and keep the status current."
        />
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader
            title="Shipment details"
            description="Origin, destination and freight mode."
          />
          <div className="p-5">
            <NewShipmentForm />
          </div>
        </Card>

        <aside className="space-y-4">
          <Card className="p-5">
            <p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-muted">
              What happens next
            </p>
            <ul className="mt-4 space-y-5">
              {nextSteps.map(({ icon: Icon, title, copy }) => (
                <li key={title} className="flex gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-bg/60 text-ember">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-bone">{title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {copy}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-5">
            <div className="flex items-center gap-2 text-sm font-medium text-bone">
              <TruckIcon className="h-4 w-4 text-ember" />
              Local delivery too
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Choose ground freight for same-day dispatch around Alimosho,
              Ipaja and greater Lagos.
            </p>
          </Card>
        </aside>
      </div>
    </div>
  );
}
