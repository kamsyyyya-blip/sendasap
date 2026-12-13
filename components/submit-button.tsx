"use client";

import { useFormStatus } from "react-dom";

import { buttonClasses } from "@/components/ui";

export function SubmitButton({
  label,
  pendingLabel = "Working…",
  variant = "primary",
  size = "md",
  className,
}: {
  label: string;
  pendingLabel?: string;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-disabled={pending}
      className={buttonClasses({ variant, size, className })}
    >
      {pending && (
        <span
          aria-hidden
          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      <span>{pending ? pendingLabel : label}</span>
    </button>
  );
}
