export const SHIPMENT_STATUSES = [
  "PENDING",
  "IN_TRANSIT",
  "CUSTOMS_CLEARANCE",
  "ARRIVED_LAGOS",
  "DELIVERED",
] as const;

export type ShipmentStatus = (typeof SHIPMENT_STATUSES)[number];

export const SHIPMENT_STATUS_LABELS: Record<ShipmentStatus, string> = {
  PENDING: "Pending pickup",
  IN_TRANSIT: "In transit",
  CUSTOMS_CLEARANCE: "Customs clearance",
  ARRIVED_LAGOS: "Arrived in Lagos",
  DELIVERED: "Delivered",
};

export const SHIPMENT_STATUS_HINTS: Record<ShipmentStatus, string> = {
  PENDING: "We have your booking and are preparing the freight handover.",
  IN_TRANSIT: "Your consignment is moving between origin and Lagos.",
  CUSTOMS_CLEARANCE: "Your goods are with our clearing team at the port or airport.",
  ARRIVED_LAGOS: "Cleared and at our Lagos hub, ready for final dispatch.",
  DELIVERED: "Delivered to the destination on record. Journey complete.",
};

export const FREIGHT_TYPES = ["express", "ground", "cargo"] as const;
export type FreightType = (typeof FREIGHT_TYPES)[number];

export const FREIGHT_TYPE_LABELS: Record<FreightType, string> = {
  express: "Express air",
  ground: "Ground / local",
  cargo: "Sea cargo",
};

export const FREIGHT_TYPE_HINTS: Record<FreightType, string> = {
  express: "Fast air freight for smaller, urgent consignments.",
  ground: "Same-day and interstate delivery within Nigeria.",
  cargo: "Consolidated sea cargo for bulky shipments.",
};

export const PROCUREMENT_STATUSES = [
  "sourcing",
  "quoted",
  "ordered",
  "completed",
] as const;

export type ProcurementStatus = (typeof PROCUREMENT_STATUSES)[number];

export const PROCUREMENT_STATUS_LABELS: Record<ProcurementStatus, string> = {
  sourcing: "Sourcing",
  quoted: "Quote ready",
  ordered: "Ordered with supplier",
  completed: "Completed",
};

export const PROCUREMENT_STATUS_HINTS: Record<ProcurementStatus, string> = {
  sourcing: "Our sourcing team is matching your brief with verified suppliers.",
  quoted: "A quote is ready for your review. Check your notifications.",
  ordered: "Your supplier order is placed and heading into freight.",
  completed: "Sourced, shipped and closed out. Thank you for the business.",
};

export function isShipmentStatus(value: string): value is ShipmentStatus {
  return (SHIPMENT_STATUSES as readonly string[]).includes(value);
}

export function isProcurementStatus(value: string): value is ProcurementStatus {
  return (PROCUREMENT_STATUSES as readonly string[]).includes(value);
}

export function isFreightType(value: string): value is FreightType {
  return (FREIGHT_TYPES as readonly string[]).includes(value);
}

export function shipmentStatusIndex(status: string): number {
  return isShipmentStatus(status)
    ? SHIPMENT_STATUSES.indexOf(status)
    : 0;
}

export function shipmentStatusLabel(status: string): string {
  return isShipmentStatus(status)
    ? SHIPMENT_STATUS_LABELS[status]
    : "Pending pickup";
}

export function procurementStatusLabel(status: string): string {
  return isProcurementStatus(status)
    ? PROCUREMENT_STATUS_LABELS[status]
    : "Sourcing";
}

export function freightTypeLabel(type: string): string {
  return isFreightType(type) ? FREIGHT_TYPE_LABELS[type] : type;
}

export type StatusTone = "neutral" | "active" | "attention" | "done";

export function shipmentTone(status: string): StatusTone {
  switch (status) {
    case "IN_TRANSIT":
    case "ARRIVED_LAGOS":
      return "active";
    case "CUSTOMS_CLEARANCE":
      return "attention";
    case "DELIVERED":
      return "done";
    default:
      return "neutral";
  }
}

export function procurementTone(status: string): StatusTone {
  switch (status) {
    case "quoted":
      return "attention";
    case "ordered":
      return "active";
    case "completed":
      return "done";
    default:
      return "neutral";
  }
}
