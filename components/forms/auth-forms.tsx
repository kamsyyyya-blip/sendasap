"use client";

import Link from "next/link";
import { useActionState } from "react";

import { SubmitButton } from "@/components/submit-button";
import { Alert, Field, Input } from "@/components/ui";
import { authenticate, registerUser } from "@/lib/actions/auth";
import { fieldError, initialFormState } from "@/lib/form-state";

export function SignInForm() {
  const [state, action] = useActionState(authenticate, initialFormState);

  return (
    <form action={action} className="mt-7 space-y-4" noValidate>
      {state.message && state.status === "error" && (
        <Alert tone="error">{state.message}</Alert>
      )}

      <Field
        label="Email address"
        htmlFor="email"
        error={fieldError(state.fieldErrors, "email")}
      >
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@company.com"
          required
          aria-invalid={Boolean(fieldError(state.fieldErrors, "email"))}
          aria-describedby={
            fieldError(state.fieldErrors, "email") ? "email-error" : undefined
          }
        />
      </Field>

      <Field
        label="Password"
        htmlFor="password"
        error={fieldError(state.fieldErrors, "password")}
      >
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Your password"
          required
          aria-invalid={Boolean(fieldError(state.fieldErrors, "password"))}
          aria-describedby={
            fieldError(state.fieldErrors, "password")
              ? "password-error"
              : undefined
          }
        />
      </Field>

      <SubmitButton
        label="Sign in"
        pendingLabel="Signing in…"
        className="mt-2 w-full"
        size="lg"
      />
    </form>
  );
}

export function SignUpForm() {
  const [state, action] = useActionState(registerUser, initialFormState);

  return (
    <form action={action} className="mt-7 space-y-4" noValidate>
      {state.message && state.status === "error" && (
        <Alert tone="error">{state.message}</Alert>
      )}

      <Field
        label="Full name"
        htmlFor="fullName"
        error={fieldError(state.fieldErrors, "fullName")}
      >
        <Input
          id="fullName"
          name="fullName"
          autoComplete="name"
          placeholder="Adaeze Okonkwo"
          required
          aria-invalid={Boolean(fieldError(state.fieldErrors, "fullName"))}
        />
      </Field>

      <Field
        label="Email address"
        htmlFor="signup-email"
        error={fieldError(state.fieldErrors, "email")}
      >
        <Input
          id="signup-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@company.com"
          required
          aria-invalid={Boolean(fieldError(state.fieldErrors, "email"))}
        />
      </Field>

      <Field
        label="Phone number"
        htmlFor="phone"
        hint="Nigerian format, e.g. 0803 123 4567 or +234 803 123 4567."
        error={fieldError(state.fieldErrors, "phone")}
      >
        <Input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="0803 123 4567"
          required
          aria-invalid={Boolean(fieldError(state.fieldErrors, "phone"))}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Password"
          htmlFor="signup-password"
          error={fieldError(state.fieldErrors, "password")}
        >
          <Input
            id="signup-password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            required
            aria-invalid={Boolean(fieldError(state.fieldErrors, "password"))}
          />
        </Field>

        <Field
          label="Confirm password"
          htmlFor="confirmPassword"
          error={fieldError(state.fieldErrors, "confirmPassword")}
        >
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="Repeat password"
            required
            aria-invalid={Boolean(
              fieldError(state.fieldErrors, "confirmPassword"),
            )}
          />
        </Field>
      </div>

      <SubmitButton
        label="Create account"
        pendingLabel="Creating account…"
        className="mt-2 w-full"
        size="lg"
      />
    </form>
  );
}

export function AuthFooterLinks({
  mode,
}: {
  mode: "signin" | "signup";
}) {
  return (
    <p className="mt-6 text-center text-sm text-muted">
      {mode === "signin" ? (
        <>
          New to Sendasap?{" "}
          <Link
            href="/auth/signup"
            className="font-medium text-bone underline decoration-bone/25 underline-offset-4 transition hover:text-ember hover:decoration-ember/60"
          >
            Create an account
          </Link>
        </>
      ) : (
        <>
          Already have an account?{" "}
          <Link
            href="/auth/signin"
            className="font-medium text-bone underline decoration-bone/25 underline-offset-4 transition hover:text-ember hover:decoration-ember/60"
          >
            Sign in
          </Link>
        </>
      )}
    </p>
  );
}
