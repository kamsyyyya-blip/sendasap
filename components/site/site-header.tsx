"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MapPin, Menu, X } from "lucide-react";

import { SiteLogo } from "@/components/site/site-logo";
import { buttonStyles } from "@/components/site/ui";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { cn } from "@/lib/cn";
import { primaryNav, siteConfig } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const close = () => dialogRef.current?.close();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        <SiteLogo />

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {primaryNav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-2 text-[0.82rem] font-medium text-navy/65 transition hover:text-navy",
                  active && "text-navy",
                )}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-orange"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/quote"
            className={buttonStyles({
              size: "sm",
              className: "hidden sm:inline-flex",
            })}
          >
            Get a Quote
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-line text-navy transition hover:border-navy/25 hover:bg-navy/[0.03] lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-white p-0 text-navy"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-20 items-center justify-between border-b border-line px-5">
            <SiteLogo />
            <button
              type="button"
              onClick={close}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-line text-navy transition hover:bg-navy/[0.03]"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <nav
            aria-label="Mobile"
            className="flex-1 overflow-y-auto px-5 py-6"
          >
            <ul>
              {primaryNav.map((item, index) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    className="flex items-center justify-between border-b border-line/80 py-4 font-display text-xl font-semibold tracking-[-0.02em] text-navy"
                  >
                    {item.label}
                    <span className="font-sans text-[0.62rem] font-medium tracking-[0.18em] text-slate">
                      0{index + 1}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-3">
              <Link
                href="/quote"
                onClick={close}
                className={buttonStyles({ size: "lg" })}
              >
                Get a Quote
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <WhatsAppButton variant="outline" size="lg" />
            </div>

            <p className="mt-8 flex items-start gap-2.5 text-sm leading-relaxed text-slate">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                aria-hidden
              />
              <span>
                {siteConfig.location.address}
                <br />
                {siteConfig.location.landmark}
              </span>
            </p>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
