import type { Metadata } from "next";

import {
  NotificationPreferencesForm,
  PasswordForm,
  ProfileForm,
} from "@/components/forms/settings-forms";
import {
  Badge,
  Card,
  CardHeader,
  SectionHeading,
} from "@/components/ui";
import { formatDate } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await requireUser();

  const [profile, shipmentCount, procurementCount] = await Promise.all([
    prisma.user.findUnique({ where: { id: user.id } }),
    prisma.shipment.count({ where: { userId: user.id } }),
    prisma.procurementRequest.count({ where: { userId: user.id } }),
  ]);

  if (!profile) return null;

  const isAdmin = profile.role === "admin";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <SectionHeading
        eyebrow="Account"
        title="Settings"
        description="Keep your contact details current and choose which status changes should reach you."
      />

      <div className="grid items-start gap-5 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-5">
          <Card>
            <CardHeader
              title="Profile"
              description="We use these details for delivery and shipment contact."
            />
            <div className="p-5">
              <ProfileForm
                fullName={profile.fullName ?? ""}
                phone={profile.phoneNumber ?? ""}
                email={profile.email}
              />
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Notifications"
              description="In-app alerts shown in the bell menu."
            />
            <div className="p-5">
              <NotificationPreferencesForm
                notifyStatus={profile.notifyStatus}
                notifyProcurement={profile.notifyProcurement}
              />
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Password"
              description="Use a unique password for this account."
            />
            <div className="p-5">
              <PasswordForm />
            </div>
          </Card>
        </div>

        <aside className="space-y-4">
          <Card className="p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-bone">Account</p>
              <Badge tone={isAdmin ? "active" : "neutral"}>
                {isAdmin ? "Sendasap staff" : "Importer"}
              </Badge>
            </div>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Email</dt>
                <dd className="min-w-0 truncate text-right text-bone">
                  {profile.email}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Member since</dt>
                <dd className="text-bone">{formatDate(profile.createdAt)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Shipments</dt>
                <dd className="text-bone">{shipmentCount}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Sourcing requests</dt>
                <dd className="text-bone">{procurementCount}</dd>
              </div>
            </dl>
          </Card>

          <Card className="p-5">
            <p className="text-sm font-medium text-bone">Privacy</p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Your shipment and sourcing records are only visible to you and
              Sendasap staff. Your password is stored as a one-way hash.
            </p>
          </Card>
        </aside>
      </div>
    </div>
  );
}
