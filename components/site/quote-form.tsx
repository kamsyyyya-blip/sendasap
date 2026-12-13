"use client";

import { useActionState, useEffect, useState, type ChangeEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";

import {
  Field,
  FormError,
  SelectInput,
  TextArea,
  TextInput,
} from "@/components/site/form-fields";
import { SiteSubmitButton } from "@/components/site/site-submit-button";
import { SiteButton } from "@/components/site/ui";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { fieldError, initialFormState, type FormState } from "@/lib/form-state";
import { serviceOptions } from "@/lib/site";
import { submitQuoteRequest } from "@/lib/site-actions";

function QuoteSuccess({ state }: { state: FormState }) {
  return (
    <div
      role="status"
      className="rounded-xl border border-line bg-white p-7 sm:p-9"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-orange text-navy">
        <Check className="h-6 w-6" aria-hidden />
      </span>
      <h2 className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em] text-navy">
        Quote request received
      </h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate">
        {state.message}
      </p>
      {state.reference && (
        <p className="mt-5 inline-flex items-center gap-2 rounded-md border border-line bg-paper px-3.5 py-2 text-xs text-slate">
          Reference
          <span className="font-mono text-[0.8rem] font-medium text-navy">
            {state.reference}
          </span>
        </p>
      )}
      <div className="mt-7 flex flex-wrap gap-3">
        <WhatsAppButton variant="navy" label="Message us on WhatsApp" />
        <SiteButton href="/" variant="outline">
          Back to home
        </SiteButton>
      </div>
    </div>
  );
}

export function QuoteForm() {
  const [state, action] = useActionState(submitQuoteRequest, initialFormState);
  const searchParams = useSearchParams();

  const [values, setValues] = useState({
    fullName: "",
    email: "",
    phone: "",
    originCountry: "",
    service: serviceOptions[0],
    quantity: "",
    productDescription: "",
    additionalInfo: "",
  });

  useEffect(() => {
    const requested = searchParams.get("service");
    if (!requested) return;
    if (!(serviceOptions as readonly string[]).includes(requested)) return;
    setValues((current) =>
      current.service === requested
        ? current
        : { ...current, service: requested },
    );
  }, [searchParams]);

  const update = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  if (state.status === "success") return <QuoteSuccess state={state} />;

  return (
    <form action={action} noValidate className="space-y-5">
      {state.status === "error" && state.message && (
        <FormError>{state.message}</FormError>
      )}

      <div
        aria-hidden
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="quote-website">Website</label>
        <input
          id="quote-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Full name"
          htmlFor="fullName"
          error={fieldError(state.fieldErrors, "fullName")}
        >
          <TextInput
            id="fullName"
            name="fullName"
            value={values.fullName}
            onChange={update}
            autoComplete="name"
            placeholder="Adaeze Okonkwo"
            required
          />
        </Field>

        <Field
          label="Email"
          htmlFor="email"
          error={fieldError(state.fieldErrors, "email")}
        >
          <TextInput
            id="email"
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
          label="Phone number"
          htmlFor="phone"
          hint="Nigerian format"
          error={fieldError(state.fieldErrors, "phone")}
        >
          <TextInput
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={update}
            inputMode="tel"
            autoComplete="tel"
            placeholder="0803 123 4567"
            required
          />
        </Field>

        <Field
          label="Origin country"
          htmlFor="originCountry"
          error={fieldError(state.fieldErrors, "originCountry")}
        >
          <TextInput
            id="originCountry"
            name="originCountry"
            value={values.originCountry}
            onChange={update}
            placeholder="China, Turkey, USA, UK, Vietnam"
            required
          />
        </Field>

        <Field
          label="Service required"
          htmlFor="service"
          error={fieldError(state.fieldErrors, "service")}
        >
          <SelectInput
            id="service"
            name="service"
            value={values.service}
            onChange={update}
            required
          >
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </SelectInput>
        </Field>

        <Field
          label="Estimated quantity"
          htmlFor="quantity"
          error={fieldError(state.fieldErrors, "quantity")}
        >
          <TextInput
            id="quantity"
            name="quantity"
            value={values.quantity}
            onChange={update}
            placeholder="e.g. 500 pieces"
            required
          />
        </Field>
      </div>

      <Field
        label="Product description"
        htmlFor="productDescription"
        error={fieldError(state.fieldErrors, "productDescription")}
      >
        <TextArea
          id="productDescription"
          name="productDescription"
          value={values.productDescription}
          onChange={update}
          rows={4}
          placeholder="What are you sourcing? Include model, size, colour or any specification that matters."
          required
        />
      </Field>

      <Field
        label="Additional information"
        htmlFor="additionalInfo"
        hint="Optional"
        error={fieldError(state.fieldErrors, "additionalInfo")}
      >
        <TextArea
          id="additionalInfo"
          name="additionalInfo"
          value={values.additionalInfo}
          onChange={update}
          rows={3}
          placeholder="Supplier link, target budget, deadline, delivery area…"
        />
      </Field>

      <div className="flex flex-wrap items-center gap-4 border-t border-line pt-5">
        <SiteSubmitButton
          label="Submit quote request"
          pendingLabel="Sending request…"
        />
        <p className="max-w-xs text-xs leading-relaxed text-slate">
          We only use your details to respond to this enquiry.
        </p>
      </div>
    </form>
  );
}
