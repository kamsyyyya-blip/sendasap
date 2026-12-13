import type { Metadata } from "next";
import Link from "next/link";

import { DashboardSearch } from "@/components/dashboard-search";
import {
  ChevronRightIcon,
  CheckCircleIcon,
  PlusIcon,
  ShoppingBagIcon,
  ShieldIcon,
  TruckIcon,
} from "@/components/icons";
import {
  ProcurementStatusBadge,
  ShipmentStatusBadge,
} from "@/components/status-badge";
import {
  Badge,
  ButtonLink,
  Card,
  CardHeader,
  EmptyState,
  SectionHeading,
} from "@/components/ui";
import { formatDate } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { isAdmin, requireUser } from "@/lib/session";
import {
  SHIPMENT_STATUSES,
  SHIPMENT_STATUS_LABELS,
  isShipmentStatus,
} from "@/lib/status";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Overview" };

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const user = await requireUser();
  const profile = await prisma.user.findUnique({
    where: { id: user.id },
    select: { fullName: true, role: true },
  });
  const admin = isAdmin({ role: profile?.role ?? user.role });

  const params = await searchParams;
  const q = (params.q ?? "").trim().slice(0, 80);
  const status =
    params.status && isShipmentStatus(params.status) ? params.status : undefined;

  const scope = admin ? {} : { userId: user.id };

  const shipmentWhere = {
    ...scope,
    ...(status ? { status } : {}),
    ...(q
      ? {
          OR: [
            { trackingNumber: { contains: q } },
            { origin: { contains: q } },
            { destination: { contains: q } },
          ],
        }
      : {}),
  };

  const procurementWhere = {
    ...scope,
    ...(q
      ? {
          OR: [
            { productName: { contains: q } },
            { requestNumber: { contains: q } },
            { description: { contains: q } },
          ],
        }
      : {}),
  };

  const [
    shipments,
    procurement,
    activeShipments,
    inCustoms,
    openProcurement,
    delivered,
  ] = await Promise.all([
    prisma.shipment.findMany({
      where: shipmentWhere,
      include: { user: { select: { fullName: true, email: true } } },
      orderBy: { updatedAt: "desc" },
      take: 20,
    }),
    prisma.procurementRequest.findMany({
      where: procurementWhere,
      include: { user: { select: { fullName: true, email: true } } },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
    prisma.shipment.count({
      where: { ...scope, status: { not: "DELIVERED" } },
    }),
    prisma.shipment.count({
      where: { ...scope, status: "CUSTOMS_CLEARANCE" },
    }),
    prisma.procurementRequest.count({
      where: { ...scope, status: { not: "completed" } },
    }),
    prisma.shipment.count({ where: { ...scope, status: "DELIVERED" } }),
  ]);

  const firstName = profile?.fullName?.split(/\s+/)[0];

  const stats = [
    {
      label: "Active shipments",
      value: activeShipments,
      hint: "In the pipeline",
      icon: TruckIcon,
      accent: true,
    },
    {
      label: "In customs",
      value: inCustoms,
      hint: "Clearing in Lagos",
      icon: ShieldIcon,
      accent: false,
    },
    {
      label: "Open sourcing",
      value: openProcurement,
      hint: "Procurement requests",
      icon: ShoppingBagIcon,
      accent: false,
    },
    {
      label: "Delivered",
      value: delivered,
      hint: "Completed shipments",
      icon: CheckCircleIcon,
      accent: false,
    },
  ];

  const buildHref = ({
    nextQuery = q,
    nextStatus = status,
  }: {
    nextQuery?: string;
    nextStatus?: string;
  } = {}) => {
    const search = new URLSearchParams();
    if (nextQuery) search.set("q", nextQuery);
    if (nextStatus) search.set("status", nextStatus);
    const suffix = search.toString();
    return suffix ? `/dashboard?${suffix}` : "/dashboard";
  };

  const hasFilters = Boolean(q || status);

  return (
    <div className="space-y-7">
      <SectionHeading
        eyebrow={admin ? "Staff workspace" : "Importer workspace"}
        title={`Welcome back${firstName ? `, ${firstName}` : ""}.`}
        description={
          admin
            ? "You are signed in as Sendasap staff, so every customer's shipments and sourcing requests appear here."
            : "Everything moving for you right now: international freight, sourcing and local delivery."
        }
        action={
          <div className="flex flex-wrap gap-2">
            <ButtonLink href="/shipments/new" size="sm">
              <PlusIcon className="h-4 w-4" />
              Book shipment
            </ButtonLink>
            <ButtonLink
              href="/procurement/new"
              variant="secondary"
              size="sm"
            >
              <PlusIcon className="h-4 w-4" />
              Source product
            </ButtonLink>
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(({ label, value, hint, icon: Icon, accent }) => (
          <Card key={label} className="relative overflow-hidden p-4 sm:p-5">
            {accent && (
              <span
                aria-hidden
                className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-ember/[0.08] blur-xl"
              />
            )}
            <div className="flex items-center justify-between gap-2">
              <p className="text-[0.7rem] uppercase tracking-[0.14em] text-muted">
                {label}
              </p>
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  accent ? "text-ember" : "text-bone/35",
                )}
              />
            </div>
            <p className="mt-3 text-3xl font-semibold tracking-tighter text-bone">
              {value}
            </p>
            <p className="mt-0.5 text-xs text-muted">{hint}</p>
          </Card>
        ))}
      </div>

      <div className="space-y-3">
        <DashboardSearch initialQuery={q} status={status ?? ""} />
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          <Link
            href={buildHref({ nextStatus: "" })}
            aria-current={!status ? "true" : undefined}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition",
              !status
                ? "border-bone/30 bg-bone/10 text-bone"
                : "border-border text-muted hover:border-bone/25 hover:text-bone",
            )}
          >
            All shipments
          </Link>
          {SHIPMENT_STATUSES.map((value) => (
            <Link
              key={value}
              href={buildHref({ nextStatus: value })}
              aria-current={status === value ? "true" : undefined}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition",
                status === value
                  ? "border-ember/60 bg-ember/10 text-ember"
                  : "border-border text-muted hover:border-bone/25 hover:text-bone",
              )}
            >
              {SHIPMENT_STATUS_LABELS[value]}
            </Link>
          ))}
          {hasFilters && (
            <Link
              href="/dashboard"
              className="shrink-0 rounded-full px-3 py-1.5 text-xs font-medium text-muted underline decoration-muted/40 underline-offset-4 transition hover:text-bone"
            >
              Clear filters
            </Link>
          )}
        </div>
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[1.35fr_1fr]">
        <Card>
          <CardHeader
            title="Shipments"
            description={
              hasFilters
                ? "Matching your search and filters"
                : admin
                  ? "Every customer's recent freight"
                  : "Your recent freight activity"
            }
            action={
              <Link
                href="/shipments/new"
                className="text-xs font-medium text-ember transition hover:text-ember/80"
              >
                Book new
              </Link>
            }
          />
          {shipments.length === 0 ? (
            <EmptyState
              icon={<TruckIcon className="h-5 w-5" />}
              title={hasFilters ? "No shipments match" : "No shipments yet"}
              description={
                hasFilters
                  ? "Try a different tracking number, product or status filter."
                  : "Book your first consignment and we will take it from supplier to your door."
              }
              action={
                hasFilters ? (
                  <ButtonLink href="/dashboard" variant="secondary" size="sm">
                    Clear filters
                  </ButtonLink>
                ) : (
                  <ButtonLink href="/shipments/new" size="sm">
                    <PlusIcon className="h-4 w-4" />
                    Book a shipment
                  </ButtonLink>
                )
              }
            />
          ) : (
            <ul className="divide-y divide-border">
              {shipments.map((shipment) => (
                <li key={shipment.id}>
                  <Link
                    href={`/shipments/${shipment.id}`}
                    className="group flex items-start gap-3 px-4 py-4 transition hover:bg-bone/[0.025] sm:items-center sm:px-5"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-bg/60 text-bone/50 transition group-hover:border-ember/30 group-hover:text-ember sm:mt-0">
                      <TruckIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <p className="font-mono text-[0.78rem] tracking-wide text-bone">
                          {shipment.trackingNumber}
                        </p>
                        <ShipmentStatusBadge status={shipment.status} />
                      </div>
                      <p className="mt-1 truncate text-sm text-muted">
                        {shipment.origin}{" "}
                        <span aria-hidden className="text-muted">
                          â†’
                        </span>{" "}
                        {shipment.destination}
                      </p>
                      {admin && (
                        <p className="mt-0.5 truncate text-xs text-muted">
                          {shipment.user.fullName ?? shipment.user.email}
                        </p>
                      )}
                    </div>
                    <div className="hidden shrink-0 text-right sm:block">
                      <p className="text-[0.65rem] uppercase tracking-[0.12em] text-muted">
                        Updated
                      </p>
                      <p className="mt-0.5 text-xs text-bone/70">
                        {formatDate(shipment.updatedAt)}
                      </p>
                    </div>
                    <ChevronRightIcon className="mt-1.5 h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-bone sm:mt-0" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {shipments.length === 20 && (
            <p className="border-t border-border px-5 py-3 text-xs text-muted">
              Showing the 20 most recent. Narrow the list with search or status
              filters.
            </p>
          )}
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader
              title="Sourcing requests"
              description={
                admin
                  ? "All procurement briefs"
                  : "International sourcing, in progress"
              }
              action={
                <Link
                  href="/procurement/new"
                  className="text-xs font-medium text-ember transition hover:text-ember/80"
                >
                  New request
                </Link>
              }
            />
            {procurement.length === 0 ? (
              <EmptyState
                icon={<ShoppingBagIcon className="h-5 w-5" />}
                title={hasFilters ? "No requests match" : "No sourcing requests"}
                description={
                  hasFilters
                    ? "Try a different product name or request ID."
                    : "Send us a supplier link or a product brief and we will source it."
                }
                action={
                  <ButtonLink
                    href="/procurement/new"
                    variant="secondary"
                    size="sm"
                  >
                    Start a request
                  </ButtonLink>
                }
              />
            ) : (
              <ul className="divide-y divide-border">
                {procurement.map((request) => (
                  <li key={request.id}>
                    <Link
                      href={`/procurement/${request.id}`}
                      className="group block px-4 py-3.5 transition hover:bg-bone/[0.025] sm:px-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-bone">
                            {request.productName}
                          </p>
                          <p className="mt-0.5 font-mono text-[0.7rem] tracking-wide text-muted">
                            {request.requestNumber} · {request.quantity}{" "}
                            {request.quantity === 1 ? "unit" : "units"}
                          </p>
                        </div>
                        <ProcurementStatusBadge status={request.status} />
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-3 text-xs text-muted">
                        <span className="truncate">
                          {admin
                            ? (request.user.fullName ?? request.user.email)
                            : formatDate(request.createdAt)}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 text-bone/60 transition group-hover:text-ember">
                          View
                          <ChevronRightIcon className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className="relative overflow-hidden p-5">
            <span
              aria-hidden
              className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-ember/[0.07] blur-2xl"
            />
            <Badge tone="muted">Customs desk</Badge>
            <p className="mt-3 text-sm font-medium text-bone">
              Have a clearing question?
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Send your tracking number to the team and we will check the file
              for you.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-flex text-sm font-medium text-ember underline decoration-ember/30 underline-offset-4 transition hover:decoration-ember"
            >
              Contact the SendAsap team
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
