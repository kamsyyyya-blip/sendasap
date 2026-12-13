import { z } from "zod";

import { serviceOptions } from "@/lib/site";
import { phoneSchema } from "@/lib/validation";

function emptyToUndefined(value: unknown) {
  return typeof value === "string" && value.trim() === "" ? undefined : value;
}

const serviceChoice = z
  .string()
  .trim()
  .refine(
    (value) => (serviceOptions as readonly string[]).includes(value),
    "Choose the service you are interested in",
  );

const emailField = z
  .string()
  .trim()
  .min(1, "Enter your email address")
  .email("Enter a valid email address")
  .transform((value) => value.toLowerCase());

export const quoteRequestSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name")
    .max(100, "Keep your name under 100 characters"),
  email: emailField,
  phone: phoneSchema,
  service: serviceChoice,
  productDescription: z
    .string()
    .trim()
    .min(10, "Describe the product in at least 10 characters")
    .max(2000, "Keep the description under 2000 characters"),
  quantity: z
    .string()
    .trim()
    .min(1, "Enter an estimated quantity")
    .max(60, "Keep the quantity short, e.g. 500 pieces"),
  originCountry: z
    .string()
    .trim()
    .min(2, "Enter the origin country")
    .max(80, "Keep the origin under 80 characters"),
  additionalInfo: z.preprocess(
    emptyToUndefined,
    z
      .string()
      .trim()
      .max(2000, "Keep additional information under 2000 characters")
      .optional(),
  ),
  // Hidden honeypot: real visitors never fill this.
  website: z.preprocess(
    emptyToUndefined,
    z.string().max(200).optional(),
  ),
});

export const contactMessageSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name")
    .max(100, "Keep your name under 100 characters"),
  email: emailField,
  phone: z.preprocess(emptyToUndefined, phoneSchema.optional()),
  subject: z.preprocess(
    emptyToUndefined,
    z.string().trim().max(120, "Keep the subject under 120 characters").optional(),
  ),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters)")
    .max(3000, "Keep your message under 3000 characters"),
  website: z.preprocess(
    emptyToUndefined,
    z.string().max(200).optional(),
  ),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
export type ContactMessageInput = z.infer<typeof contactMessageSchema>;
