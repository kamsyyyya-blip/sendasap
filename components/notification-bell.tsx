import Link from "next/link";

import { BellIcon } from "@/components/icons";
import {
  MarkAllReadButton,
  MarkNotificationReadButton,
} from "@/components/notification-actions";
import { formatDateTime } from "@/lib/format";

export type NotificationItem = {
  id: string;
  message: string;
  href: string | null;
  readAt: Date | null;
  createdAt: Date;
};

export function NotificationBell({
  notifications,
  unreadCount,
}: {
  notifications: NotificationItem[];
  unreadCount: number;
}) {
  return (
    <>
      <button
        type="button"
        popoverTarget="notifications-panel"
        aria-label={
          unreadCount > 0
            ? `Notifications, ${unreadCount} unread`
            : "Notifications"
        }
        className="relative flex h-10 w-10 items-center justify-center rounded-md border border-border text-bone transition hover:border-bone/25 hover:bg-bone/[0.04]"
      >
        <BellIcon className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-ember px-1 text-[0.62rem] font-semibold leading-none text-bg">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      <div
        id="notifications-panel"
        popover="auto"
        className="fixed inset-auto right-3 top-[4.5rem] m-0 w-[min(22rem,calc(100vw-1.5rem))] overflow-hidden rounded-xl border border-border bg-surface p-0 text-bone shadow-2xl sm:right-6"
      >
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
          <div>
            <p className="text-sm font-medium text-bone">Notifications</p>
            <p className="text-xs text-muted">
              {unreadCount > 0 ? `${unreadCount} unread` : "You are all caught up"}
            </p>
          </div>
          {unreadCount > 0 && <MarkAllReadButton />}
        </div>

        {notifications.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-muted">
            Status updates on your shipments and sourcing requests will appear
            here.
          </p>
        ) : (
          <ul className="max-h-[min(24rem,60vh)] divide-y divide-border overflow-y-auto">
            {notifications.map((notification) => (
              <li
                key={notification.id}
                className="flex items-start gap-2.5 px-4 py-3"
              >
                <span
                  aria-hidden
                  className={
                    notification.readAt
                      ? "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bone/20"
                      : "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember"
                  }
                />
                <div className="min-w-0 flex-1">
                  {notification.href ? (
                    <Link
                      href={notification.href}
                      className={
                        notification.readAt
                          ? "text-[0.82rem] leading-snug text-muted transition hover:text-bone"
                          : "text-[0.82rem] leading-snug text-bone transition hover:text-ember"
                      }
                    >
                      {notification.message}
                    </Link>
                  ) : (
                    <p
                      className={
                        notification.readAt
                          ? "text-[0.82rem] leading-snug text-muted"
                          : "text-[0.82rem] leading-snug text-bone"
                      }
                    >
                      {notification.message}
                    </p>
                  )}
                  <p className="mt-1 text-[0.68rem] text-muted">
                    {formatDateTime(notification.createdAt)}
                  </p>
                </div>
                {!notification.readAt && (
                  <MarkNotificationReadButton
                    notificationId={notification.id}
                  />
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
