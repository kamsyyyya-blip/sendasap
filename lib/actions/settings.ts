"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";

import {
  formError,
  formSuccess,
  fromZodError,
  type FormState,
} from "@/lib/form-state";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import {
  notificationPreferencesSchema,
  passwordChangeSchema,
  profileSchema,
} from "@/lib/validation";

export async function updateProfile(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();

  const parsed = profileSchema.safeParse({
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
  });
  if (!parsed.success) return fromZodError(parsed.error);

  await prisma.user.update({
    where: { id: user.id },
    data: {
      fullName: parsed.data.fullName,
      phoneNumber: parsed.data.phone,
    },
  });

  revalidatePath("/settings");
  revalidatePath("/dashboard");
  return formSuccess("Profile updated.");
}

export async function updateNotificationPreferences(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();

  const parsed = notificationPreferencesSchema.safeParse({
    notifyStatus: formData.get("notifyStatus") ?? undefined,
    notifyProcurement: formData.get("notifyProcurement") ?? undefined,
  });
  if (!parsed.success) return fromZodError(parsed.error);

  await prisma.user.update({
    where: { id: user.id },
    data: {
      notifyStatus: parsed.data.notifyStatus,
      notifyProcurement: parsed.data.notifyProcurement,
    },
  });

  revalidatePath("/settings");
  return formSuccess("Notification preferences saved.");
}

export async function changePassword(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();

  const parsed = passwordChangeSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) return fromZodError(parsed.error);

  const profile = await prisma.user.findUnique({ where: { id: user.id } });
  if (!profile) return formError("Account not found.");

  const valid = await bcrypt.compare(
    parsed.data.currentPassword,
    profile.passwordHash,
  );
  if (!valid) {
    return {
      status: "error",
      fieldErrors: { currentPassword: ["That password is incorrect."] },
    };
  }

  await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordHash: await bcrypt.hash(parsed.data.newPassword, 10),
    },
  });

  return formSuccess("Password changed.");
}
