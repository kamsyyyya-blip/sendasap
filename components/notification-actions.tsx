"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { CheckIcon } from "@/components/icons";
import {
  markAllNotificationsRead,
  markNotificationRead,
} from "@/lib/actions/notifications";
import { cn } from "@/lib/cn";

export function MarkAllReadButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  return (
    <button
      type="button"
      disabled={pending}
      onClick={async () => {
        setPending(true);
        try {
          await markAllNotificationsRead();
          router.refresh();
        } finally {
          setPending(false);
        }
      }}
      className="rounded-md px-2 py-1 text-xs font-medium text-ember transition hover:bg-ember/10 disabled:opacity-60"
    >
      {pending ? "Marking…" : "Mark all read"}
    </button>
  );
}

export function MarkNotificationReadButton({
  notificationId,
}: {
  notificationId: string;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  return (
    <button
      type="button"
      disabled={pending}
      aria-label="Mark notification as read"
      title="Mark as read"
      onClick={async () => {
        setPending(true);
        try {
          await markNotificationRead(notificationId);
          router.refresh();
        } finally {
          setPending(false);
        }
      }}
      className={cn(
        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-bone/[0.06] hover:text-bone",
        pending && "opacity-50",
      )}
    >
      <CheckIcon className="h-3.5 w-3.5" />
    </button>
  );
}
