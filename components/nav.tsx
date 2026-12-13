"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Brand } from "@/components/brand";
import {
  BoxIcon,
  LayoutIcon,
  LogOutIcon,
  MenuIcon,
  SettingsIcon,
  ShoppingBagIcon,
  XIcon,
} from "@/components/icons";
import { signOutAction } from "@/lib/actions/auth";
import { cn } from "@/lib/cn";

const items = [
  { href: "/dashboard", label: "Overview", icon: LayoutIcon },
  { href: "/shipments/new", label: "Book a shipment", icon: BoxIcon },
  { href: "/procurement/new", label: "Source a product", icon: ShoppingBagIcon },
  { href: "/settings", label: "Settings", icon: SettingsIcon },
] as const;

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <ul className="space-y-1">
      {items.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-bone/[0.07] text-bone"
                  : "text-muted hover:bg-bone/[0.04] hover:text-bone",
              )}
            >
              <Icon
                className={cn(
                  "h-[18px] w-[18px] shrink-0",
                  active ? "text-ember" : "text-bone/40 group-hover:text-bone/70",
                )}
              />
              <span className="truncate">{label}</span>
              {active && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-ember" />
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function MobileNav({
  name,
  email,
  isAdmin,
}: {
  name: string;
  email: string;
  isAdmin: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label="Open navigation menu"
        aria-haspopup="dialog"
        className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-bone transition hover:border-bone/25 hover:bg-bone/[0.04] lg:hidden"
      >
        <MenuIcon className="h-5 w-5" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Navigation menu"
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[min(19rem,86vw)] max-w-none border-r border-border bg-surface p-0 text-bone"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center justify-between border-b border-border px-4">
            <Brand href="/dashboard" />
            <button
              type="button"
              onClick={close}
              aria-label="Close navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-md text-muted transition hover:bg-bone/[0.05] hover:text-bone"
            >
              <XIcon className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Portal" className="flex-1 overflow-y-auto p-3">
            <NavLinks onNavigate={close} />
          </nav>

          <div className="border-t border-border p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-bg text-xs font-semibold text-bone">
                {name
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((part) => part[0]?.toUpperCase() ?? "")
                  .join("") || "S"}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-bone">
                  {name}
                  {isAdmin && (
                    <span className="ml-2 rounded-full border border-ember/40 px-1.5 py-0.5 text-[0.6rem] uppercase tracking-wide text-ember">
                      Admin
                    </span>
                  )}
                </p>
                <p className="truncate text-xs text-muted">{email}</p>
              </div>
            </div>
            <form action={signOutAction} className="mt-3">
              <button
                type="submit"
                className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-muted transition hover:bg-bone/[0.05] hover:text-bone"
              >
                <LogOutIcon className="h-4 w-4" />
                Sign out
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </>
  );
}
