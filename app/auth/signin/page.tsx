import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { AuthFooterLinks, SignInForm } from "@/components/forms/auth-forms";
import { Alert } from "@/components/ui";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Sign in" };

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ registered?: string; expired?: string }>;
}) {
  const session = await auth();
  if (session?.user?.id) {
    // A JWT can outlive its database user. Only bounce real accounts back to
    // the dashboard, otherwise we would loop between here and the app shell.
    const exists = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { id: true },
    });
    if (exists) redirect("/dashboard");
  }

  const { registered, expired } = await searchParams;

  return (
    <div className="w-full max-w-sm animate-fade-up">
      <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-ember">
        Welcome back
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tighter text-bone">
        Sign in to your portal
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Track freight, follow sourcing requests and keep delivery details in
        one place.
      </p>

      {registered && (
        <Alert tone="success" className="mt-5">
          Account created. Sign in with your email and password.
        </Alert>
      )}

      {expired && !registered && (
        <Alert tone="error" className="mt-5">
          Your session is no longer valid. Please sign in again.
        </Alert>
      )}

      <SignInForm />
      <AuthFooterLinks mode="signin" />
    </div>
  );
}
