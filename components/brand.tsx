import Link from "next/link";

import { LogoMark } from "@/components/logo-mark";
import { cn } from "@/lib/cn";

export function BrandMark({ className }: { className?: string }) {
  return <LogoMark tone="light" className={className} />;
}

export function Brand({
  className,
  href = "/",
  compact = false,
}: {
  className?: string;
  href?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-md",
        className,
      )}
    >
      <BrandMark />
      {!compact && (
        <span className="flex items-baseline gap-1.5">
          <span className="text-[1.05rem] font-semibold tracking-tighter text-bone">
            sendasap
          </span>
          <span className="text-[0.6rem] font-medium uppercase tracking-[0.28em] text-muted">
            logistics
          </span>
        </span>
      )}
    </Link>
  );
}
