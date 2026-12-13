import type { Metadata } from "next";
import Link from "next/link";

import { NewProcurementForm } from "@/components/forms/procurement-forms";
import {
  GlobeIcon,
  ShieldIcon,
  ShoppingBagIcon,
} from "@/components/icons";
import { Card, CardHeader, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Source a product" };

const steps = [
  {
    icon: ShoppingBagIcon,
    title: "You send the brief",
    copy: "A product link helps, but a clear description and quantity are enough to start.",
  },
  {
    icon: GlobeIcon,
    title: "We talk to suppliers",
    copy: "Our team verifies the supplier, confirms specs, samples and the best unit price.",
  },
  {
    icon: ShieldIcon,
    title: "You approve the quote",
    copy: "We send a clear naira quote before placing any order. Then it moves into freight.",
  },
];

export default function NewProcurementPage() {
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
          eyebrow="International sourcing"
          title="Source a product"
          description="Describe what you need from an international supplier. We will check the market, talk to suppliers and come back with a quote before anything is ordered."
        />
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader
            title="Sourcing brief"
            description="The more detail, the more accurate the quote."
          />
          <div className="p-5">
            <NewProcurementForm />
          </div>
        </Card>

        <aside className="space-y-4">
          <Card className="p-5">
            <p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-muted">
              How sourcing works
            </p>
            <ol className="mt-4 space-y-5">
              {steps.map(({ icon: Icon, title, copy }, index) => (
                <li key={title} className="flex gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-bg/60 text-ember">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-bone">
                      {index + 1}. {title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {copy}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Card>

          <Card className="p-5">
            <p className="text-sm font-medium text-bone">Good to know</p>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted">
              <li>· Minimum order quantities vary by supplier.</li>
              <li>· We quote in naira, including freight estimates.</li>
              <li>· No order is placed without your approval.</li>
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}
