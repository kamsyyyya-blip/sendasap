import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/cn";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10", className)}
      {...props}
    />
  );
}

export function Eyebrow({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.24em]",
        tone === "light" ? "text-white/70" : "text-slate",
        className,
      )}
    >
      <span aria-hidden className="h-px w-6 bg-orange" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
  titleClassName,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <Eyebrow
          tone={tone}
          className={align === "center" ? "justify-center" : undefined}
        >
          {eyebrow}
        </Eyebrow>
      )}
      <h2
        className={cn(
          "mt-4 text-balance font-display text-3xl font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.07]",
          tone === "light" ? "text-white" : "text-navy",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-pretty text-[0.95rem] leading-relaxed sm:text-base",
            tone === "light" ? "text-white/65" : "text-slate",
            align === "center" && "mx-auto max-w-2xl",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

type ButtonVariant = "primary" | "navy" | "outline" | "light" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-60";
  const variants: Record<ButtonVariant, string> = {
    primary: "bg-orange text-navy hover:bg-orange-600",
    navy: "bg-navy text-white hover:bg-navy-800",
    outline:
      "border border-navy/20 bg-transparent text-navy hover:border-navy/40 hover:bg-navy/[0.04]",
    light:
      "border border-white/25 bg-transparent text-white hover:border-white/45 hover:bg-white/10",
    ghost: "text-navy hover:bg-navy/[0.05]",
  };
  const sizes: Record<ButtonSize, string> = {
    sm: "h-9 px-3.5 text-[0.8rem]",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-6 text-[0.95rem]",
  };
  return cn(base, variants[variant], sizes[size], className);
}

export function SiteButton({
  href,
  variant,
  size,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <Link
      href={href}
      className={buttonStyles({ variant, size, className })}
      {...props}
    >
      {children}
    </Link>
  );
}
