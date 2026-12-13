import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProcurementStatusForm } from "@/components/forms/procurement-forms";
import { ProcurementStatusBadge } from "@/components/status-badge";
import {
  Alert,
  Badge,
  Card,
  CardHeader,
} from "@/components/ui";
import {
  CheckIcon,
  ExternalLinkIcon,
  MapPinIcon,
} from "@/components/icons";
import { formatDateTime, formatNaira } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { isAdmin, requireUser } from "@/lib/session";
import {
  PROCUREMENT_STATUSES,
  PROCUREMENT_STATUS_HINTS,
  PROCUREMENT_STATUS_LABELS,
  procurementStatusLabel,
} from "@/lib/status";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Sourcing request" };

function FactRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <dt className="shrink-0 text-xs text-muted">{label}</dt>
      <dd className="min-w-0 text-right text-sm text-bone">{children}</dd>
    </div>
  );
}

export default async function ProcurementDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ created?: string }>;
}) {
  const { id } = await params;
  const { created } = await searchParams;
  const user = await requireUser();
  const admin = isAdmin(user);

  const request = await prisma.procurementRequest.findFirst({
    where: { id, ...(admin ? {} : { userId: user.id }) },
    include: { user: { select: { fullName: true, email: true } } },
  });

  if (!request) notFound();

  const currentIndex = Math.max(
    0,
    (PROCUREMENT_STATUSES as readonly string[]).indexOf(request.status),
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1 text-xs text-muted transition hover:text-bone"
        >
          ← Back to overview
        </Link>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-muted">
              Sourcing request · {request.requestNumber}
            </p>
            <h1 className="mt-1 text-balance text-2xl font-semibold tracking-tighter text-bone sm:text-3xl">
              {request.productName}
            </h1>
            <p className="mt-2 text-sm text-muted">
              {request.quantity}{" "}
              {request.quantity === 1 ? "unit" : "units"} · submitted{" "}
              {formatDateTime(request.createdAt)}
            </p>
          </div>
          <ProcurementStatusBadge status={request.status} />
        </div>
      </div>

      {created && (
        <Alert tone="success">
          Request received. Your reference is{" "}
          <span className="font-mono">{request.requestNumber}</span>. The team
          will update you as suppliers are checked.
        </Alert>
      )}

      <div className="grid items-start gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-5">
          <Card>
            <CardHeader
              title="Sourcing progress"
              description="Where your brief is in the Sendasap pipeline."
            />
            <div className="p-5">
              <ol className="space-y-0">
                {PROCUREMENT_STATUSES.map((stage, index) => {
                  const isDone = index < currentIndex;
                  const isCurrent = index === currentIndex;
                  const isLast =
                    index === PROCUREMENT_STATUSES.length - 1;
                  return (
                    <li
                      key={stage}
                      className="relative flex gap-4 pb-7 last:pb-0"
                    >
                      {!isLast && (
                        <span
                          aria-hidden
                          className={cn(
                            "absolute left-[13px] top-7 h-[calc(100%-1rem)] w-px",
                            index < currentIndex
                              ? "bg-bone/25"
                              : "bg-border",
                          )}
                        />
                      )}
                      <span
                        className={cn(
                          "relative z-10 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[0.62rem] font-semibold",
                          isDone && "border-bone/25 bg-bone/10 text-bone",
                          isCurrent &&
                            "border-ember bg-ember text-bg shadow-[0_0_0_4px_rgba(255,106,43,0.12)]",
                          !isDone &&
                            !isCurrent &&
                            "border-border bg-bg text-muted",
                        )}
                      >
                        {isDone ? (
                          <CheckIcon className="h-3.5 w-3.5" />
                        ) : (
                          index + 1
                        )}
                      </span>
                      <div className="min-w-0 pt-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <p
                            className={cn(
                              "text-sm font-medium",
                              isCurrent
                                ? "text-bone"
                                : isDone
                                  ? "text-bone/85"
                                  : "text-muted",
                            )}
                          >
                            {PROCUREMENT_STATUS_LABELS[stage]}
                          </p>
                          {isCurrent && (
                            <span className="rounded-full bg-ember/10 px-2 py-0.5 text-[0.6rem] font-medium uppercase tracking-[0.14em] text-ember">
                              Current
                            </span>
                          )}
                        </div>
                        <p className="mt-1 max-w-md text-[0.8rem] leading-relaxed text-muted">
                          {PROCUREMENT_STATUS_HINTS[stage]}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Card>

          <Card>
            <CardHeader title="Your brief" />
            <div className="space-y-4 p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-muted">Product</p>
                  <p className="mt-1 text-sm text-bone">
                    {request.productName}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted">Quantity</p>
                  <p className="mt-1 text-sm text-bone">
                    {request.quantity}{" "}
                    {request.quantity === 1 ? "unit" : "units"}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-muted">Supplier link</p>
                {request.sourceUrl ? (
                  <a
                    href={request.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex max-w-full items-center gap-1.5 break-all text-sm text-ember underline decoration-ember/30 underline-offset-4 transition hover:decoration-ember"
                  >
                    <span className="truncate">{request.sourceUrl}</span>
                    <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0" />
                  </a>
                ) : (
                  <p className="mt-1 text-sm text-muted">Not provided</p>
                )}
              </div>

              <div>
                <p className="text-xs text-muted">Description</p>
                <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-bone/85">
                  {request.description}
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader title="Request facts" />
            <dl className="divide-y divide-border px-5">
              <FactRow label="Reference">
                <span className="font-mono text-[0.8rem]">
                  {request.requestNumber}
                </span>
              </FactRow>
              <FactRow label="Importer">
                {request.user.fullName ?? request.user.email}
              </FactRow>
              <FactRow label="Status">
                {procurementStatusLabel(request.status)}
              </FactRow>
              <FactRow label="Quote">
                {request.quotedAmount !== null ? (
                  <span className="font-medium text-ember">
                    {formatNaira(request.quotedAmount)}
                  </span>
                ) : (
                  <span className="text-muted">Not quoted yet</span>
                )}
              </FactRow>
              <FactRow label="Last update">
                {formatDateTime(request.updatedAt)}
              </FactRow>
            </dl>
          </Card>

          {request.adminNotes && (
            <Card className="p-5">
              <p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-ember">
                Note from the sourcing team
              </p>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-bone/85">
                {request.adminNotes}
              </p>
            </Card>
          )}

          {request.quotedAmount !== null && (
            <Card className="relative overflow-hidden p-5">
              <span
                aria-hidden
                className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-ember/[0.08] blur-2xl"
              />
              <p className="text-xs text-muted">Current quote</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-ember">
                {formatNaira(request.quotedAmount)}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Reply to the{" "}
                <Link
                  href="/contact"
                  className="text-bone underline decoration-bone/25 underline-offset-2"
                >
                  SendAsap team
                </Link>{" "}
                to approve or ask a question before we order.
              </p>
            </Card>
          )}

          {admin ? (
            <Card className="border-ember/25">
              <CardHeader
                title={
                  <span className="flex items-center gap-2">
                    Staff controls
                    <Badge tone="active">Admin</Badge>
                  </span>
                }
                description="Update the sourcing stage, quote and notes for the importer."
              />
              <div className="p-5">
                <ProcurementStatusForm
                  requestId={request.id}
                  currentStatus={request.status}
                  adminNotes={request.adminNotes}
                  quotedAmount={request.quotedAmount}
                />
              </div>
            </Card>
          ) : (
            <Card className="p-5">
              <div className="flex items-center gap-2 text-sm font-medium text-bone">
                <MapPinIcon className="h-4 w-4 text-ember" />
                Questions on this request?
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                The sourcing team can clarify specs, minimum order quantities or
                shipping estimates.
              </p>
              <Link
                href="/contact"
                className="mt-3 inline-flex text-sm font-medium text-ember underline decoration-ember/30 underline-offset-4 transition hover:decoration-ember"
              >
                Contact the SendAsap team
              </Link>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
