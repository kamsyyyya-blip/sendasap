"use client";

import { useActionState } from "react";

import { SubmitButton } from "@/components/submit-button";
import { Alert, Field, Input } from "@/components/ui";
import {
  changePassword,
  updateNotificationPreferences,
  updateProfile,
} from "@/lib/actions/settings";
import { fieldError, initialFormState } from "@/lib/form-state";

export function ProfileForm({
  fullName,
  phone,
  email,
}: {
  fullName: string;
  phone: string;
  email: string;
}) {
  const [state, action] = useActionState(updateProfile, initialFormState);

  return (
    <form action={action} className="space-y-4" noValidate>
      {state.message && (
        <Alert tone={state.status === "success" ? "success" : "error"}>
          {state.message}
        </Alert>
      )}

      <Field
        label="Email address"
        htmlFor="settings-email"
        hint="Used to sign in. Contact the team to change it."
      >
        <Input
          id="settings-email"
          value={email}
          disabled
          readOnly
          autoComplete="email"
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Full name"
          htmlFor="fullName"
          error={fieldError(state.fieldErrors, "fullName")}
        >
          <Input
            id="fullName"
            name="fullName"
            defaultValue={fullName}
            autoComplete="name"
            required
            aria-invalid={Boolean(fieldError(state.fieldErrors, "fullName"))}
          />
        </Field>

        <Field
          label="Phone number"
          htmlFor="settings-phone"
          hint="Nigerian format."
          error={fieldError(state.fieldErrors, "phone")}
        >
          <Input
            id="settings-phone"
            name="phone"
            type="tel"
            defaultValue={phone}
            autoComplete="tel"
            required
            aria-invalid={Boolean(fieldError(state.fieldErrors, "phone"))}
          />
        </Field>
      </div>

      <SubmitButton label="Save profile" pendingLabel="Saving…" />
    </form>
  );
}

function Preference({
  name,
  title,
  description,
  defaultChecked,
}: {
  name: string;
  title: string;
  description: string;
  defaultChecked: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-md border border-border bg-bg/30 p-3.5 transition hover:border-bone/20">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-border bg-surface accent-ember"
      />
      <span className="min-w-0">
        <span className="block text-sm font-medium text-bone">{title}</span>
        <span className="mt-0.5 block text-xs leading-relaxed text-muted">
          {description}
        </span>
      </span>
    </label>
  );
}

export function NotificationPreferencesForm({
  notifyStatus,
  notifyProcurement,
}: {
  notifyStatus: boolean;
  notifyProcurement: boolean;
}) {
  const [state, action] = useActionState(
    updateNotificationPreferences,
    initialFormState,
  );

  return (
    <form action={action} className="space-y-4">
      {state.message && (
        <Alert tone={state.status === "success" ? "success" : "error"}>
          {state.message}
        </Alert>
      )}

      <div className="space-y-2.5">
        <Preference
          name="notifyStatus"
          title="Shipment status changes"
          description="In-app alerts for transit, customs, Lagos arrival and delivery."
          defaultChecked={notifyStatus}
        />
        <Preference
          name="notifyProcurement"
          title="Sourcing and quotes"
          description="In-app alerts when a sourcing request changes stage or gets a quote."
          defaultChecked={notifyProcurement}
        />
      </div>

      <SubmitButton
        label="Save preferences"
        pendingLabel="Saving…"
        variant="secondary"
      />
    </form>
  );
}

export function PasswordForm() {
  const [state, action] = useActionState(changePassword, initialFormState);

  return (
    <form action={action} className="space-y-4" noValidate>
      {state.message && (
        <Alert tone={state.status === "success" ? "success" : "error"}>
          {state.message}
        </Alert>
      )}

      <Field
        label="Current password"
        htmlFor="currentPassword"
        error={fieldError(state.fieldErrors, "currentPassword")}
      >
        <Input
          id="currentPassword"
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          required
          aria-invalid={Boolean(
            fieldError(state.fieldErrors, "currentPassword"),
          )}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="New password"
          htmlFor="newPassword"
          error={fieldError(state.fieldErrors, "newPassword")}
        >
          <Input
            id="newPassword"
            name="newPassword"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            required
            aria-invalid={Boolean(fieldError(state.fieldErrors, "newPassword"))}
          />
        </Field>

        <Field
          label="Confirm new password"
          htmlFor="confirmNewPassword"
          error={fieldError(state.fieldErrors, "confirmPassword")}
        >
          <Input
            id="confirmNewPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            aria-invalid={Boolean(
              fieldError(state.fieldErrors, "confirmPassword"),
            )}
          />
        </Field>
      </div>

      <SubmitButton
        label="Change password"
        pendingLabel="Updating…"
        variant="secondary"
      />
    </form>
  );
}
