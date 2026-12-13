import { CheckIcon } from "@/components/icons";
import { formatDateTime } from "@/lib/format";
import {
  SHIPMENT_STATUSES,
  SHIPMENT_STATUS_HINTS,
  SHIPMENT_STATUS_LABELS,
  shipmentStatusIndex,
  shipmentStatusLabel,
} from "@/lib/status";
import { cn } from "@/lib/cn";

export type ShipmentEventView = {
  id: string;
  status: string;
  note: string | null;
  createdAt: Date;
  createdBy?: { fullName: string | null } | null;
};

export function ShipmentTimeline({
  status,
  events,
}: {
  status: string;
  events: ShipmentEventView[];
}) {
  const currentIndex = shipmentStatusIndex(status);

  const latestByStatus = new Map<string, ShipmentEventView>();
  for (const event of events) {
    if (!latestByStatus.has(event.status)) latestByStatus.set(event.status, event);
  }

  return (
    <div>
      <ol>
        {SHIPMENT_STATUSES.map((stage, index) => {
          const isDone = index < currentIndex;
          const isCurrent = index === currentIndex;
          const isLast = index === SHIPMENT_STATUSES.length - 1;
          const event = latestByStatus.get(stage);

          return (
            <li key={stage} className="relative flex gap-4 pb-7 last:pb-0">
              {!isLast && (
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-[13px] top-7 h-[calc(100%-1rem)] w-px",
                    index < currentIndex ? "bg-bone/25" : "bg-border",
                  )}
                />
              )}
              <span
                className={cn(
                  "relative z-10 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[0.62rem] font-semibold",
                  isDone &&
                    "border-bone/25 bg-bone/10 text-bone",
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
                    {SHIPMENT_STATUS_LABELS[stage]}
                  </p>
                  {isCurrent && (
                    <span className="rounded-full bg-ember/10 px-2 py-0.5 text-[0.6rem] font-medium uppercase tracking-[0.14em] text-ember">
                      Current
                    </span>
                  )}
                </div>
                <p className="mt-1 max-w-md text-[0.8rem] leading-relaxed text-muted">
                  {SHIPMENT_STATUS_HINTS[stage]}
                </p>
                {event && (
                  <p className="mt-1 text-[0.7rem] text-muted">
                    {formatDateTime(event.createdAt)}
                    {event.createdBy?.fullName
                      ? ` · ${event.createdBy.fullName}`
                      : ""}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {events.length > 0 && (
        <div className="mt-4 border-t border-border pt-5">
          <p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-muted">
            Activity log
          </p>
          <ul className="mt-3 space-y-3">
            {events.map((event) => (
              <li key={event.id} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-bone/25"
                />
                <div className="min-w-0">
                  <p className="text-[0.82rem] leading-snug text-bone/90">
                    {shipmentStatusLabel(event.status)}
                    {event.note ? (
                      <span className="text-muted"> · {event.note}</span>
                    ) : null}
                  </p>
                  <p className="mt-0.5 text-[0.7rem] text-muted">
                    {formatDateTime(event.createdAt)} ·{" "}
                    {event.createdBy?.fullName ?? "Sendasap system"}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
