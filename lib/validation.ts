import { z } from "zod";

import {
  FREIGHT_TYPES,
  PROCUREMENT_STATUSES,
  SHIPMENT_STATUSES,
} from "@/lib/status";

/* -------------------------------------------------------------------------- */
/* Shared primitives                                                          */
/* -------------------------------------------------------------------------- */

export const NIGERIAN_PHONE_PATTERN = /^(?:\+234|0)[789][01]\d{8}$/;

/** Strips spaces, dashes, dots and parentheses; normalises 234… to +234…. */
export function normalizeNigerianPhone(raw: string): string {
  const compact = raw.replace(/[\s().-]/g, "");
  if (compact.startsWith("234")) return `+${compact}`;
  return compact;
}

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Enter your email address")
  .email("Enter a valid email address")
  .transform((value) => value.toLowerCase());

export const phoneSchema = z
  .string()
  .trim()
  .min(1, "Enter your phone number")
  .transform(normalizeNigerianPhone)
  .refine(
    (value) => NIGERIAN_PHONE_PATTERN.test(value),
    "Use a Nigerian number, e.g. 0803 123 4567 or +234 803 123 4567",
  );

export const passwordSchema = z
  .string()
  .min(8, "Use at least 8 characters")
  .max(72, "Keep the password under 72 characters");

function emptyToUndefined(value: unknown) {
  return typeof value === "string" && value.trim() === "" ? undefined : value;
}

const optionalText = (max: number, message?: string) =>
  z.preprocess(
    emptyToUndefined,
    z.string().trim().max(max, message ?? `Keep this under ${max} characters`).optional(),
  );

const optionalHttpUrl = z.preprocess(
  emptyToUndefined,
  z
    .string()
    .trim()
    .url("Enter a valid URL, e.g. https://detail.1688.com/offer/123.html")
    .refine(
      (value) => /^https?:\/\//i.test(value),
      "Only http(s) links are accepted",
    )
    .optional(),
);

/* -------------------------------------------------------------------------- */
/* Auth                                                                       */
/* -------------------------------------------------------------------------- */

export const signInSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password"),
});

export const signUpSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Enter your full name")
      .max(100, "Keep your name under 100 characters"),
    email: emailSchema,
    phone: phoneSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const profileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name")
    .max(100, "Keep your name under 100 characters"),
  phone: phoneSchema,
});

export const notificationPreferencesSchema = z.object({
  notifyStatus: z.preprocess(
    (value) => value === "on" || value === "true",
    z.boolean(),
  ),
  notifyProcurement: z.preprocess(
    (value) => value === "on" || value === "true",
    z.boolean(),
  ),
});

export const passwordChangeSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password"),
    newPassword: passwordSchema,
    confirmPassword: z.string().min(1, "Confirm the new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    message: "Choose a password different from your current one",
    path: ["newPassword"],
  });

/* -------------------------------------------------------------------------- */
/* Shipments                                                                  */
/* -------------------------------------------------------------------------- */

export const shipmentSchema = z.object({
  origin: z
    .string()
    .trim()
    .min(2, "Enter the origin city, e.g. Guangzhou")
    .max(80, "Keep the origin under 80 characters"),
  destination: z
    .string()
    .trim()
    .min(2, "Enter the destination")
    .max(120, "Keep the destination under 120 characters")
    .default("Lagos, Nigeria"),
  freightType: z.enum(FREIGHT_TYPES, {
    required_error: "Choose a freight type",
    invalid_type_error: "Choose a freight type",
  }),
});

export const shipmentStatusSchema = z.object({
  shipmentId: z.string().uuid("Shipment not found"),
  status: z.enum(SHIPMENT_STATUSES, {
    required_error: "Choose a status",
    invalid_type_error: "Choose a status",
  }),
  note: optionalText(500),
  customsNotes: optionalText(1000),
});

/* -------------------------------------------------------------------------- */
/* Procurement                                                                */
/* -------------------------------------------------------------------------- */

export const procurementSchema = z.object({
  productName: z
    .string()
    .trim()
    .min(2, "Enter the product name")
    .max(120, "Keep the product name under 120 characters"),
  sourceUrl: optionalHttpUrl,
  quantity: z.coerce
    .number({ invalid_type_error: "Enter a quantity" })
    .int("Use a whole number")
    .min(1, "Order at least 1 unit")
    .max(100_000, "Contact us directly for orders above 100,000 units"),
  description: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters)")
    .max(2000, "Keep the brief under 2000 characters"),
});

export const procurementStatusSchema = z.object({
  requestId: z.string().uuid("Request not found"),
  status: z.enum(PROCUREMENT_STATUSES, {
    required_error: "Choose a status",
    invalid_type_error: "Choose a status",
  }),
  adminNotes: optionalText(1000),
  quotedAmount: z.preprocess(
    emptyToUndefined,
    z.coerce
      .number({ invalid_type_error: "Enter an amount in naira" })
      .int("Use a whole naira amount")
      .min(0, "Amount cannot be negative")
      .max(1_000_000_000, "Amount is too large")
      .optional(),
  ),
});

/* -------------------------------------------------------------------------- */
/* Notifications                                                              */
/* -------------------------------------------------------------------------- */

export const notificationIdSchema = z.object({
  notificationId: z.string().uuid("Notification not found"),
});
