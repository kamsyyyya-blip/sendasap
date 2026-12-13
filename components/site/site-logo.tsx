import Link from "next/link";

import { LogoMark } from "@/components/logo-mark";
import { cn } from "@/lib/cn";

export function SiteLogo({
  href = "/",
  tone = "dark",
  className,
}: {
  href?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <LogoMark tone={tone} className="h-10 w-10" />
      <span aria-hidden className="h-9 w-px bg-orange/80" />
      <span className="flex flex-col">
        <span
          className={cn(
            "font-display text-[1.02rem] font-extrabold uppercase leading-none tracking-[0.14em]",
            tone === "light" ? "text-white" : "text-navy",
          )}
        >
          SendAsap
          <span
            aria-hidden
            className="ml-0.5 align-super text-[0.42rem] font-semibold tracking-normal text-orange"
          >
            TM
          </span>
        </span>
        <span
          className={cn(
            "mt-1 text-[0.48rem] font-semibold uppercase tracking-[0.34em]",
            tone === "light" ? "text-white/55" : "text-slate",
          )}
        >
          Logistics
        </span>
      </span>
    </Link>
  );
}
