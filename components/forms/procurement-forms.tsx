"use client";

import Link from "next/link";
import { useActionState } from "react";

import { SubmitButton } from "@/components/submit-button";
import { Alert, Field, Input, Select, Textarea } from "@/components/ui";
import {
  createProcurementRequest,
  updateProcurementStatus,
} from "@/lib/actions/procurement";
import { fieldError, initialFormState } from "@/lib/form-state";
import {
  PROCUREMENT_STATUSES,
  PROCUREMENT_STATUS_LABELS,
} from "@/lib/status";

export function NewProcurementForm() {
  const [state, action] = useActionState(
    createProcurementRequest,
    initialFormState,
  );

  return (
    <form action={action} className="space-y-5" noValidate>
      {state.message && state.status === "error" && (
        <Alert tone="error">{state.message}</Alert>
      )}

      <Field
        label="Product name"
        htmlFor="productName"
        hint="What are you trying to buy?"
        error={fieldError(state.fieldErrors, "productName")}
      >
        <Input
          id="productName"
          name="productName"
          placeholder="e.g. Solar-powered LED street light, 60W"
          required
          aria-invalid={Boolean(fieldError(state.fieldErrors, "productName"))}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-[1fr_9rem]">
        <Field
          label="Sourcing URL"
          htmlFor="sourceUrl"
          hint="Optional. A 1688, Alibaba, Taobao or supplier link."
          error={fieldError(state.fieldErrors, "sourceUrl")}
        >
          <Input
            id="sourceUrl"
            name="sourceUrl"
            type="url"
            inputMode="url"
            placeholder="https://detail.1688.com/offer/…"
            aria-invalid={Boolean(fieldError(state.fieldErrors, "sourceUrl"))}
          />
        </Field>

        <Field
          label="Quantity"
          htmlFor="quantity"
          hint="Units"
          error={fieldError(state.fieldErrors, "quantity")}
        >
          <Input
            id="quantity"
            name="quantity"
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            defaultValue={1}
            required
            aria-invalid={Boolean(fieldError(state.fieldErrors, "quantity"))}
          />
        </Field>
      </div>

      <Field
        label="Brief"
        htmlFor="description"
        hint="Specs, colours, sizes, target price, deadlines. The more detail, the better the quote."
        error={fieldError(state.fieldErrors, "description")}
      >
        <Textarea
          id="description"
          name="description"
          rows={6}
          placeholder="Describe the product, the variant you want, and anything a supplier should confirm."
          required
          aria-invalid={Boolean(fieldError(state.fieldErrors, "description"))}
        />
      </Field>

      <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
        <SubmitButton label="Submit request" pendingLabel="Submitting…" />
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

export function ProcurementStatusForm({
  requestId,
  currentStatus,
  adminNotes,
  quotedAmount,
}: {
  requestId: string;
  currentStatus: string;
  adminNotes: string | null;
  quotedAmount: number | null;
}) {
  const [state, action] = useActionState(
    updateProcurementStatus,
    initialFormState,
  );

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="requestId" value={requestId} />

      {state.message && (
        <Alert tone={state.status === "success" ? "success" : "error"}>
          {state.message}
        </Alert>
      )}

      <Field
        label="New status"
        htmlFor="procurement-status"
        error={fieldError(state.fieldErrors, "status")}
      >
        <Select
          id="procurement-status"
          name="status"
          defaultValue={currentStatus}
        >
          {PROCUREMENT_STATUSES.map((value) => (
            <option key={value} value={value}>
              {PROCUREMENT_STATUS_LABELS[value]}
            </option>
          ))}
        </Select>
      </Field>

      <Field
        label="Quote (naira)"
        htmlFor="quotedAmount"
        hint="Optional. Leave blank to keep the current quote."
        error={fieldError(state.fieldErrors, "quotedAmount")}
      >
        <Input
          id="quotedAmount"
          name="quotedAmount"
          type="number"
          inputMode="numeric"
          min={0}
          step={1}
          defaultValue={quotedAmount ?? ""}
          placeholder="e.g. 185000"
          aria-invalid={Boolean(fieldError(state.fieldErrors, "quotedAmount"))}
        />
      </Field>

      <Field
        label="Internal notes"
        htmlFor="adminNotes"
        hint="Shared with the importer on this request."
        error={fieldError(state.fieldErrors, "adminNotes")}
      >
        <Textarea
          id="adminNotes"
          name="adminNotes"
          rows={4}
          defaultValue={adminNotes ?? ""}
          placeholder="Supplier shortlisted, awaiting sample photos…"
        />
      </Field>

      <SubmitButton label="Update request" pendingLabel="Updating…" />
    </form>
  );
}
