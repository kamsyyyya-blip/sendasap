import {
  cloneElement,
  isValidElement,
  type ComponentProps,
  type ReactNode,
} from "react";

import { cn } from "@/lib/cn";

type ControlProps = {
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
};

export function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
  className,
}: {
  label: ReactNode;
  htmlFor: string;
  hint?: ReactNode;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  const describedBy =
    [
      hint ? `${htmlFor}-hint` : null,
      error ? `${htmlFor}-error` : null,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  const control = isValidElement<ControlProps>(children)
    ? cloneElement(children, {
        "aria-describedby": describedBy,
        "aria-invalid": error ? true : undefined,
      })
    : children;

  return (
    <div className={cn("min-w-0", className)}>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 flex items-baseline justify-between gap-3 text-[0.8rem] font-semibold text-navy"
      >
        <span>{label}</span>
        {hint && (
          <span
            id={`${htmlFor}-hint`}
            className="text-right text-[0.68rem] font-normal leading-snug text-slate"
          >
            {hint}
          </span>
        )}
      </label>
      {control}
      {error && (
        <p
          id={`${htmlFor}-error`}
          className="mt-1.5 text-xs leading-relaxed text-orange-700"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function TextInput({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-md border border-line bg-white px-3.5 text-sm text-navy transition placeholder:text-slate/55 hover:border-navy/25 focus:border-navy focus:outline-none focus:ring-2 focus:ring-orange/25 aria-[invalid=true]:border-orange-600",
        className,
      )}
      {...props}
    />
  );
}

export function TextArea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "w-full rounded-md border border-line bg-white px-3.5 py-3 text-sm leading-relaxed text-navy transition placeholder:text-slate/55 hover:border-navy/25 focus:border-navy focus:outline-none focus:ring-2 focus:ring-orange/25 aria-[invalid=true]:border-orange-600",
        className,
      )}
      {...props}
    />
  );
}

export function SelectInput({ className, ...props }: ComponentProps<"select">) {
  return (
    <select
      className={cn(
        "h-11 w-full rounded-md border border-line bg-white px-3.5 text-sm text-navy transition hover:border-navy/25 focus:border-navy focus:outline-none focus:ring-2 focus:ring-orange/25 aria-[invalid=true]:border-orange-600",
        className,
      )}
      {...props}
    />
  );
}

export function FormError({ children }: { children?: ReactNode }) {
  if (!children) return null;
  return (
    <div
      role="alert"
      className="rounded-md border border-orange/40 bg-orange-50 px-4 py-3 text-sm leading-relaxed text-navy"
    >
      {children}
    </div>
  );
}
