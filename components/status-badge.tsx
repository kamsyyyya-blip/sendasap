import { Badge } from "@/components/ui";
import {
  procurementStatusLabel,
  procurementTone,
  shipmentStatusLabel,
  shipmentTone,
} from "@/lib/status";
import { cn } from "@/lib/cn";

function Dot({ pulse }: { pulse?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "h-1.5 w-1.5 rounded-full bg-current",
        pulse && "animate-soft-pulse",
      )}
    />
  );
}

export function ShipmentStatusBadge({ status }: { status: string }) {
  const tone = shipmentTone(status);
  return (
    <Badge tone={tone}>
      <Dot pulse={tone === "active" || tone === "attention"} />
      {shipmentStatusLabel(status)}
    </Badge>
  );
}

export function ProcurementStatusBadge({ status }: { status: string }) {
  const tone = procurementTone(status);
  return (
    <Badge tone={tone}>
      <Dot pulse={tone === "active" || tone === "attention"} />
      {procurementStatusLabel(status)}
    </Badge>
  );
}
