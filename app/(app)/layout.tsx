import Link from "next/link";
import { redirect } from "next/navigation";

import { Brand } from "@/components/brand";
import { LogOutIcon } from "@/components/icons";
import { MobileNav, NavLinks } from "@/components/nav";
import { NotificationBell } from "@/components/notification-bell";
import { signOutAction } from "@/lib/actions/auth";
import { initials } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const sessionUser = await requireUser();

  const [profile, notifications, unreadCount] = await Promise.all([
    prisma.user.findUnique({ where: { id: sessionUser.id } }),
    prisma.notification.findMany({
      where: { userId: sessionUser.id },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
    prisma.notification.count({
      where: { userId: sessionUser.id, readAt: null },
    }),
  ]);

  if (!profile) redirect("/auth/signin?expired=1");

  const name = profile.fullName ?? profile.email;
  const isAdmin = profile.role === "admin";

  return (
    <div className="min-h-dvh">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] flex-col border-r border-border bg-surface/40 lg:flex">
        <div className="flex h-16 items-center border-b border-border px-5">
          <Brand href="/dashboard" />
        </div>

        <nav aria-label="Portal" className="flex-1 overflow-y-auto p-3">
          <p className="px-3 pb-2 pt-3 text-[0.62rem] font-medium uppercase tracking-[0.24em] text-muted">
            Workspace
          </p>
          <NavLinks />
        </nav>

        <div className="border-t border-border p-3">
          <div className="flex items-center gap-3 rounded-md px-2 py-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-bg text-xs font-semibold text-bone">
              {initials(profile.fullName)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-bone">
                {name}
              </p>
              <p className="truncate text-xs text-muted">
                {isAdmin ? "Sendasap staff" : "Importer account"}
              </p>
            </div>
          </div>
          <form action={signOutAction}>
            <button
              type="submit"
              className="mt-1 flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-muted transition hover:bg-bone/[0.05] hover:text-bone"
            >
              <LogOutIcon className="h-4 w-4" />
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <div className="flex min-h-dvh flex-col lg:pl-[260px]">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-bg/85 px-4 backdrop-blur-md sm:px-6">
          <MobileNav
            name={name}
            email={profile.email}
            isAdmin={isAdmin}
          />

          <p className="hidden text-sm text-muted sm:block">
            Importer portal
          </p>

          <div className="ml-auto flex items-center gap-2">
            <NotificationBell
              notifications={notifications.map((notification) => ({
                id: notification.id,
                message: notification.message,
                href: notification.href,
                readAt: notification.readAt,
                createdAt: notification.createdAt,
              }))}
              unreadCount={unreadCount}
            />
            <Link
              href="/settings"
              title="Open settings"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-xs font-semibold text-bone transition hover:border-bone/30"
            >
              {initials(profile.fullName)}
              <span className="sr-only">Open settings</span>
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>

        <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 pb-6 text-[0.7rem] text-muted sm:px-6 lg:px-8">
          <span>SendAsap · Ipaja, Lagos</span>
          <span>Procurement · Freight · Delivery</span>
        </footer>
      </div>
    </div>
  );
}
