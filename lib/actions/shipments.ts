"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  formError,
  formSuccess,
  fromZodError,
  type FormState,
} from "@/lib/form-state";
import { generateTrackingNumber } from "@/lib/ids";
import { prisma } from "@/lib/prisma";
import { isAdmin, requireUser } from "@/lib/session";
import {
  SHIPMENT_STATUS_LABELS,
  type ShipmentStatus,
} from "@/lib/status";
import { shipmentSchema, shipmentStatusSchema } from "@/lib/validation";

export async function createShipment(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();

  const parsed = shipmentSchema.safeParse({
    origin: formData.get("origin"),
    destination: formData.get("destination"),
    freightType: formData.get("freightType"),
  });
  if (!parsed.success) return fromZodError(parsed.error);

  const shipment = await prisma.shipment.create({
    data: {
      userId: user.id,
      trackingNumber: generateTrackingNumber(),
      origin: parsed.data.origin,
      destination: parsed.data.destination,
      freightType: parsed.data.freightType,
      status: "PENDING",
      events: {
        create: {
          status: "PENDING",
          note: "Shipment booked. Awaiting freight handover.",
          createdById: user.id,
        },
      },
    },
    select: { id: true },
  });

  revalidatePath("/dashboard");
  redirect(`/shipments/${shipment.id}?created=1`);
}

export async function updateShipmentStatus(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();
  if (!isAdmin(user)) {
    return formError("Only Sendasap staff can update shipment status.");
  }

  const parsed = shipmentStatusSchema.safeParse({
    shipmentId: formData.get("shipmentId"),
    status: formData.get("status"),
    note: formData.get("note"),
    customsNotes: formData.get("customsNotes"),
  });
  if (!parsed.success) return fromZodError(parsed.error);

  const { shipmentId, status, note, customsNotes } = parsed.data;
  const shipment = await prisma.shipment.findUnique({
    where: { id: shipmentId },
    include: { user: { select: { notifyStatus: true } } },
  });
  if (!shipment) return formError("Shipment not found.");

  if (shipment.status === status && !note && customsNotes === undefined) {
    return formSuccess("No changes to apply.");
  }

  await prisma.$transaction(async (tx) => {
    await tx.shipment.update({
      where: { id: shipment.id },
      data: {
        status,
        ...(customsNotes !== undefined ? { customsNotes } : {}),
      },
    });

    await tx.shipmentStatusEvent.create({
      data: {
        shipmentId: shipment.id,
        status,
        note:
          note ??
          `Status moved to ${SHIPMENT_STATUS_LABELS[status as ShipmentStatus]}.`,
        createdById: user.id,
      },
    });

    if (shipment.user.notifyStatus) {
      await tx.notification.create({
        data: {
          userId: shipment.userId,
          message: `Shipment ${shipment.trackingNumber} is now "${SHIPMENT_STATUS_LABELS[status as ShipmentStatus]}".`,
          href: `/shipments/${shipment.id}`,
        },
      });
    }
  });

  revalidatePath("/dashboard");
  revalidatePath(`/shipments/${shipment.id}`);
  return formSuccess("Status updated and the customer was notified.");
}
