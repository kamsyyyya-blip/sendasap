import Link from "next/link";

import { Brand } from "@/components/brand";
import {
  GlobeIcon,
  ShieldIcon,
  ShoppingBagIcon,
  TruckIcon,
} from "@/components/icons";

const features = [
  {
    icon: GlobeIcon,
    title: "Global → Lagos freight",
    copy: "Express air, sea cargo and clearing, tracked from origin to your door.",
  },
  {
    icon: ShoppingBagIcon,
    title: "Verified sourcing",
    copy: "Tell us what you need. We liaise with suppliers and quote you clearly.",
  },
  {
    icon: TruckIcon,
    title: "Local delivery",
    copy: "Same-day dispatch across Alimosho, Ipaja and greater Lagos.",
  },
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[1.05fr_minmax(0,1fr)]">
      <aside className="relative hidden overflow-hidden border-r border-border bg-surface/40 bg-grid lg:flex lg:flex-col lg:justify-between lg:p-10 xl:p-14">
        <div className="relative z-10">
          <Brand />
        </div>

        <div className="relative z-10 max-w-lg py-10">
          <p className="mb-4 text-[0.68rem] font-medium uppercase tracking-[0.28em] text-ember">
            Procurement · Freight · Delivery
          </p>
          <h1 className="text-balance text-4xl font-semibold tracking-tighter text-bone xl:text-[2.9rem] xl:leading-[1.08]">
            One calm place for everything you import.
          </h1>
          <p className="mt-5 max-w-md text-pretty text-[0.95rem] leading-relaxed text-muted">
            SendAsap moves goods from international suppliers to Lagos
            importers, then home to your door. Track the whole journey here.
          </p>

          <ul className="mt-10 space-y-5">
            {features.map(({ icon: Icon, title, copy }) => (
              <li key={title} className="flex gap-3.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-bg/60 text-ember">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-medium text-bone">{title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {copy}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-xs text-muted">
          <ShieldIcon className="h-4 w-4 text-bone/50" />
          <span>
            Your requests and shipment records are private to your account.
          </span>
        </div>
      </aside>

      <main className="flex min-h-dvh flex-col">
        <div className="flex items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
          <Brand className="lg:hidden" />
          <Link
            href="/"
            className="ml-auto text-sm text-muted transition hover:text-bone"
          >
            ← Back to home
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center px-5 pb-12 sm:px-8 lg:px-10">
          {children}
        </div>
        <footer className="px-5 pb-6 text-center text-xs text-muted sm:px-8">
          © {new Date().getFullYear()} SendAsap Procurement and Logistics ·
          Ipaja, Lagos
        </footer>
      </main>
    </div>
  );
}
