"use client";

import Link from "next/link";
import { useActionState } from "react";

import { SubmitButton } from "@/components/submit-button";
import {
  Alert,
  Field,
  Input,
  Select,
  Textarea,
} from "@/components/ui";
import {
  createShipment,
  updateShipmentStatus,
} from "@/lib/actions/shipments";
import { fieldError, initialFormState } from "@/lib/form-state";
import {
  FREIGHT_TYPES,
  FREIGHT_TYPE_HINTS,
  FREIGHT_TYPE_LABELS,
  SHIPMENT_STATUSES,
  SHIPMENT_STATUS_LABELS,
} from "@/lib/status";

export function NewShipmentForm() {
  const [state, action] = useActionState(createShipment, initialFormState);

  return (
    <form action={action} className="space-y-5" noValidate>
      {state.message && state.status === "error" && (
        <Alert tone="error">{state.message}</Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Origin"
          htmlFor="origin"
          hint="City or port, e.g. Guangzhou or Istanbul."
          error={fieldError(state.fieldErrors, "origin")}
        >
          <Input
            id="origin"
            name="origin"
            placeholder="Guangzhou, China"
            autoComplete="off"
            required
            aria-invalid={Boolean(fieldError(state.fieldErrors, "origin"))}
          />
        </Field>

        <Field
          label="Destination"
          htmlFor="destination"
          hint="Where the goods should end up."
          error={fieldError(state.fieldErrors, "destination")}
        >
          <Input
            id="destination"
            name="destination"
            defaultValue="Lagos, Nigeria"
            required
            aria-invalid={Boolean(fieldError(state.fieldErrors, "destination"))}
          />
        </Field>
      </div>

      <fieldset>
        <legend className="mb-1.5 text-[0.8rem] font-medium text-bone/90">
          Freight type
        </legend>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {FREIGHT_TYPES.map((type, index) => (
            <label key={type} className="cursor-pointer">
              <input
                type="radio"
                name="freightType"
                value={type}
                defaultChecked={index === 0}
                className="peer sr-only"
              />
              <span className="flex h-full flex-col rounded-md border border-border bg-surface p-3.5 transition peer-checked:border-ember peer-checked:bg-ember/[0.06] peer-focus-visible:ring-2 peer-focus-visible:ring-ember peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-bg hover:border-bone/20">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-bone">
                    {FREIGHT_TYPE_LABELS[type]}
                  </span>
                  <span
                    aria-hidden
                    className="h-2.5 w-2.5 rounded-full border border-muted"
                  />
                </span>
                <span className="mt-1 text-xs leading-relaxed text-muted">
                  {FREIGHT_TYPE_HINTS[type]}
                </span>
              </span>
            </label>
          ))}
        </div>
        {fieldError(state.fieldErrors, "freightType") && (
          <p className="mt-1.5 text-xs text-ember">
            {fieldError(state.fieldErrors, "freightType")}
          </p>
        )}
      </fieldset>

      <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
        <SubmitButton label="Book shipment" pendingLabel="Booking…" />
        <Link
          href="/dashboard"
          className="rounded-md px-3 py-2 text-sm text-muted transition hover:text-bone"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}

export function ShipmentStatusForm({
  shipmentId,
  currentStatus,
  customsNotes,
}: {
  shipmentId: string;
  currentStatus: string;
  customsNotes: string | null;
}) {
  const [state, action] = useActionState(
    updateShipmentStatus,
    initialFormState,
  );

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="shipmentId" value={shipmentId} />

      {state.message && (
        <Alert tone={state.status === "success" ? "success" : "error"}>
          {state.message}
        </Alert>
      )}

      <Field
        label="New status"
        htmlFor="status"
        error={fieldError(state.fieldErrors, "status")}
      >
        <Select id="status" name="status" defaultValue={currentStatus}>
          {SHIPMENT_STATUSES.map((value) => (
            <option key={value} value={value}>
              {SHIPMENT_STATUS_LABELS[value]}
            </option>
          ))}
        </Select>
      </Field>

      <Field
        label="Status note"
        htmlFor="note"
        hint="Optional. Added to the customer's activity log."
        error={fieldError(state.fieldErrors, "note")}
      >
        <Textarea
          id="note"
          name="note"
          rows={3}
          placeholder="e.g. Cleared at Apapa port, moving to the Ipaja hub."
        />
      </Field>

      <Field
        label="Customs notes"
        htmlFor="customsNotes"
        hint="Visible to the customer on this shipment."
        error={fieldError(state.fieldErrors, "customsNotes")}
      >
        <Textarea
          id="customsNotes"
          name="customsNotes"
          rows={3}
          defaultValue={customsNotes ?? ""}
          placeholder="Duties assessed, documentation pending…"
        />
      </Field>

      <SubmitButton label="Update status" pendingLabel="Updating…" />
    </form>
  );
}
