"use server";

import {
  formError,
  formSuccess,
  fromZodError,
  type FormState,
} from "@/lib/form-state";
import { generateQuoteReference } from "@/lib/ids";
import { prisma } from "@/lib/prisma";
import {
  contactMessageSchema,
  quoteRequestSchema,
} from "@/lib/site-validation";

export async function submitQuoteRequest(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = quoteRequestSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    service: formData.get("service"),
    productDescription: formData.get("productDescription"),
    quantity: formData.get("quantity"),
    originCountry: formData.get("originCountry"),
    additionalInfo: formData.get("additionalInfo"),
    website: formData.get("website"),
  });
  if (!parsed.success) return fromZodError(parsed.error);

  const { website, ...data } = parsed.data;
  // Honeypot: silently accept bot submissions without storing them.
  if (website) {
    return formSuccess("Thank you. Your request has been received.");
  }

  const reference = generateQuoteReference();

  try {
    await prisma.quoteRequest.create({
      data: { reference, ...data },
    });
  } catch (error) {
    console.error("Unable to save quote request", error);
    return formError(
      "We could not save your request right now. Please try again, or message us on WhatsApp.",
    );
  }

  return {
    status: "success",
    reference,
    message:
      "Our team will review your request and reach out using the contact details you provided.",
  };
}

export async function submitContactMessage(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = contactMessageSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    website: formData.get("website"),
  });
  if (!parsed.success) return fromZodError(parsed.error);

  const { website, ...data } = parsed.data;
  if (website) {
    return formSuccess("Thank you for reaching out.");
  }

  try {
    await prisma.contactMessage.create({ data });
  } catch (error) {
    console.error("Unable to save contact message", error);
    return formError(
      "We could not send your message right now. Please try again, or message us on WhatsApp.",
    );
  }

  return formSuccess(
    "Thank you for reaching out. Our team will get back to you using the contact details you provided.",
  );
}
