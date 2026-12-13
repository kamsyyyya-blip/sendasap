"use client";

import { useFormStatus } from "react-dom";

import { buttonStyles } from "@/components/site/ui";

export function SiteSubmitButton({
  label,
  pendingLabel = "Sending…",
  variant = "primary",
  size = "lg",
  className,
}: {
  label: string;
  pendingLabel?: string;
  variant?: "primary" | "navy" | "outline" | "light" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-disabled={pending}
      className={buttonStyles({ variant, size, className })}
    >
      {pending && (
        <span
          aria-hidden
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {pending ? pendingLabel : label}
    </button>
  );
}
