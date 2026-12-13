"use server";

import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { notificationIdSchema } from "@/lib/validation";

export async function markNotificationRead(
  notificationId: string,
): Promise<void> {
  const user = await requireUser();
  const parsed = notificationIdSchema.safeParse({ notificationId });
  if (!parsed.success) return;

  await prisma.notification.updateMany({
    where: { id: parsed.data.notificationId, userId: user.id, readAt: null },
    data: { readAt: new Date() },
  });

  revalidatePath("/", "layout");
}

export async function markAllNotificationsRead(): Promise<void> {
  const user = await requireUser();

  await prisma.notification.updateMany({
    where: { userId: user.id, readAt: null },
    data: { readAt: new Date() },
  });

  revalidatePath("/", "layout");
}
