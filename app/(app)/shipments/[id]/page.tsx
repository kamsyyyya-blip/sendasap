import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ShipmentStatusForm } from "@/components/forms/shipment-forms";
import { ShipmentTimeline } from "@/components/shipment-timeline";
import { ShipmentStatusBadge } from "@/components/status-badge";
import { Alert, Badge, Card, CardHeader } from "@/components/ui";
import { formatDateTime } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { isAdmin, requireUser } from "@/lib/session";
import {
  freightTypeLabel,
} from "@/lib/status";

export const metadata: Metadata = { title: "Shipment tracking" };

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <dt className="shrink-0 text-xs text-muted">{label}</dt>
      <dd className="min-w-0 text-right text-sm text-bone">{children}</dd>
    </div>
  );
}

export default async function ShipmentDetailPage({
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

  const shipment = await prisma.shipment.findFirst({
    where: {
      id,
      ...(admin ? {} : { userId: user.id }),
    },
    include: {
      user: {
        select: { fullName: true, email: true, phoneNumber: true },
      },
      events: {
        orderBy: { createdAt: "desc" },
        include: { createdBy: { select: { fullName: true } } },
      },
    },
  });

  if (!shipment) notFound();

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
              Tracking ID
            </p>
            <h1 className="mt-1 break-all font-mono text-2xl font-semibold tracking-tight text-bone sm:text-3xl">
              {shipment.trackingNumber}
            </h1>
            <p className="mt-2 text-sm text-muted">
              {shipment.origin}{" "}
              <span aria-hidden className="text-muted">
                →
              </span>{" "}
              {shipment.destination} · booked {formatDateTime(shipment.createdAt)}
            </p>
          </div>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <ShipmentStatusBadge status={shipment.status} />
          </div>
        </div>
      </div>

      {created && (
        <Alert tone="success">
          Shipment booked. Your tracking ID is{" "}
          <span className="font-mono">{shipment.trackingNumber}</span>. We will
          update the status as it moves.
        </Alert>
      )}

      <div className="grid items-start gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <CardHeader
            title="Journey"
            description="Every milestone from booking to delivery."
          />
          <div className="p-5">
            <ShipmentTimeline
              status={shipment.status}
              events={shipment.events}
            />
          </div>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader title="Shipment facts" />
            <dl className="divide-y divide-border px-5">
              <DetailRow label="Freight">
                {freightTypeLabel(shipment.freightType)}
              </DetailRow>
              <DetailRow label="Origin">{shipment.origin}</DetailRow>
              <DetailRow label="Destination">
                {shipment.destination}
              </DetailRow>
              <DetailRow label="Importer">
                {shipment.user.fullName ?? shipment.user.email}
              </DetailRow>
              {shipment.user.phoneNumber && (
                <DetailRow label="Phone">
                  {shipment.user.phoneNumber}
                </DetailRow>
              )}
              <DetailRow label="Last update">
                {formatDateTime(shipment.updatedAt)}
              </DetailRow>
            </dl>

            {shipment.customsNotes && (
              <div className="border-t border-border p-5">
                <p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-ember">
                  Customs notes
                </p>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-bone/85">
                  {shipment.customsNotes}
                </p>
              </div>
            )}
          </Card>

          {admin ? (
            <Card className="border-ember/25">
              <CardHeader
                title={
                  <span className="flex items-center gap-2">
                    Staff controls
                    <Badge tone="active">Admin</Badge>
                  </span>
                }
                description="Update the status, leave customs notes and notify the importer."
              />
              <div className="p-5">
                <ShipmentStatusForm
                  shipmentId={shipment.id}
                  currentStatus={shipment.status}
                  customsNotes={shipment.customsNotes}
                />
              </div>
            </Card>
          ) : (
            <Card className="p-5">
              <p className="text-sm font-medium text-bone">
                Need something changed?
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Contact the team with your tracking number and we will check
                the file.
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
