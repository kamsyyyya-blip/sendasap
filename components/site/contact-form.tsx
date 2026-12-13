"use client";

import { useActionState, useState, type ChangeEvent } from "react";
import { Check } from "lucide-react";

import {
  Field,
  FormError,
  TextArea,
  TextInput,
} from "@/components/site/form-fields";
import { SiteSubmitButton } from "@/components/site/site-submit-button";
import { SiteButton } from "@/components/site/ui";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { fieldError, initialFormState, type FormState } from "@/lib/form-state";
import { submitContactMessage } from "@/lib/site-actions";

function ContactSuccess({ state }: { state: FormState }) {
  return (
    <div
      role="status"
      className="rounded-xl border border-line bg-white p-7 sm:p-9"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-orange text-navy">
        <Check className="h-6 w-6" aria-hidden />
      </span>
      <h2 className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em] text-navy">
        Message sent
      </h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate">
        {state.message}
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <WhatsAppButton variant="navy" label="Message us on WhatsApp" />
        <SiteButton href="/" variant="outline">
          Back to home
        </SiteButton>
      </div>
    </div>
  );
}

export function ContactForm() {
  const [state, action] = useActionState(
    submitContactMessage,
    initialFormState,
  );

  const [values, setValues] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const update = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  if (state.status === "success") return <ContactSuccess state={state} />;

  return (
    <form action={action} noValidate className="space-y-5">
      {state.status === "error" && state.message && (
        <FormError>{state.message}</FormError>
      )}

      <div
        aria-hidden
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Full name"
          htmlFor="contact-name"
          error={fieldError(state.fieldErrors, "fullName")}
        >
          <TextInput
            id="contact-name"
            name="fullName"
            value={values.fullName}
            onChange={update}
            autoComplete="name"
            placeholder="Your name"
            required
          />
        </Field>

        <Field
          label="Email"
          htmlFor="contact-email"
          error={fieldError(state.fieldErrors, "email")}
        >
          <TextInput
            id="contact-email"
            name="email"
            type="email"
            value={values.email}
            onChange={update}
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
          />
        </Field>

        <Field
          label="Phone"
          htmlFor="contact-phone"
          hint="Optional"
          error={fieldError(state.fieldErrors, "phone")}
        >
          <TextInput
            id="contact-phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={update}
            inputMode="tel"
            autoComplete="tel"
            placeholder="0803 123 4567"
          />
        </Field>

        <Field
          label="Subject"
          htmlFor="contact-subject"
          hint="Optional"
          error={fieldError(state.fieldErrors, "subject")}
        >
          <TextInput
            id="contact-subject"
            name="subject"
            value={values.subject}
            onChange={update}
            placeholder="Shipping, sourcing, coaching…"
          />
        </Field>
      </div>

      <Field
        label="Message"
        htmlFor="contact-message"
        error={fieldError(state.fieldErrors, "message")}
      >
        <TextArea
          id="contact-message"
          name="message"
          value={values.message}
          onChange={update}
          rows={6}
          placeholder="Tell us what you need help with."
          required
        />
      </Field>

      <div className="flex flex-wrap items-center gap-4 border-t border-line pt-5">
        <SiteSubmitButton label="Send message" pendingLabel="Sending…" />
        <p className="max-w-xs text-xs leading-relaxed text-slate">
          We only use your details to respond to this enquiry.
        </p>
      </div>
    </form>
  );
}
