import { useId } from "react";

import { cn } from "@/lib/cn";

/**
 * SendAsap "S" mark: an orange route crescent, a two-tone S and a destination
 * dot. Recreated as vector art so it stays crisp and works on light or dark
 * surfaces. Swap in the official SVG here if one becomes available.
 */
export function LogoMark({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const rawId = useId();
  const gradientId = `sendasap-s-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const primary = tone === "light" ? "#FFFFFF" : "#0A1B2A";

  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden
      className={cn("h-10 w-10 shrink-0", className)}
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="16"
          x2="0"
          y2="54"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.5" stopColor={primary} />
          <stop offset="0.5" stopColor="#F26A21" />
        </linearGradient>
      </defs>

      <path
        d="M38 13C23 9 10 19 10 33s11 22 26 19"
        fill="none"
        stroke="#F26A21"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M45 18H31a8.5 8.5 0 0 0 0 17h2a8.5 8.5 0 0 1 0 17H19"
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="46" cy="15" r="4.5" fill={primary} />
    </svg>
  );
}
