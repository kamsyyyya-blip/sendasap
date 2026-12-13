"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  formError,
  formSuccess,
  fromZodError,
  type FormState,
} from "@/lib/form-state";
import { generateRequestNumber } from "@/lib/ids";
import { prisma } from "@/lib/prisma";
import { isAdmin, requireUser } from "@/lib/session";
import {
  PROCUREMENT_STATUS_LABELS,
  type ProcurementStatus,
} from "@/lib/status";
import {
  procurementSchema,
  procurementStatusSchema,
} from "@/lib/validation";

export async function createProcurementRequest(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();

  const parsed = procurementSchema.safeParse({
    productName: formData.get("productName"),
    sourceUrl: formData.get("sourceUrl"),
    quantity: formData.get("quantity"),
    description: formData.get("description"),
  });
  if (!parsed.success) return fromZodError(parsed.error);

  const request = await prisma.procurementRequest.create({
    data: {
      userId: user.id,
      requestNumber: generateRequestNumber(),
      productName: parsed.data.productName,
      sourceUrl: parsed.data.sourceUrl,
      quantity: parsed.data.quantity,
      description: parsed.data.description,
      status: "sourcing",
    },
    select: { id: true },
  });

  revalidatePath("/dashboard");
  redirect(`/procurement/${request.id}?created=1`);
}

export async function updateProcurementStatus(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();
  if (!isAdmin(user)) {
    return formError("Only Sendasap staff can update sourcing requests.");
  }

  const parsed = procurementStatusSchema.safeParse({
    requestId: formData.get("requestId"),
    status: formData.get("status"),
    adminNotes: formData.get("adminNotes"),
    quotedAmount: formData.get("quotedAmount"),
  });
  if (!parsed.success) return fromZodError(parsed.error);

  const { requestId, status, adminNotes, quotedAmount } = parsed.data;
  const request = await prisma.procurementRequest.findUnique({
    where: { id: requestId },
    include: { user: { select: { notifyProcurement: true } } },
  });
  if (!request) return formError("Procurement request not found.");

  if (
    request.status === status &&
    adminNotes === undefined &&
    quotedAmount === undefined
  ) {
    return formSuccess("No changes to apply.");
  }

  await prisma.$transaction(async (tx) => {
    await tx.procurementRequest.update({
      where: { id: request.id },
      data: {
        status,
        ...(adminNotes !== undefined ? { adminNotes } : {}),
        ...(quotedAmount !== undefined ? { quotedAmount } : {}),
      },
    });

    if (request.user.notifyProcurement) {
      await tx.notification.create({
        data: {
          userId: request.userId,
          message: `Procurement ${request.requestNumber} (${request.productName}) is now "${PROCUREMENT_STATUS_LABELS[status as ProcurementStatus]}".`,
          href: `/procurement/${request.id}`,
        },
      });
    }
  });

  revalidatePath("/dashboard");
  revalidatePath(`/procurement/${request.id}`);
  return formSuccess("Request updated and the importer was notified.");
}
