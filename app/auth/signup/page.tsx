import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { AuthFooterLinks, SignUpForm } from "@/components/forms/auth-forms";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Create account" };

export default async function SignUpPage() {
  const session = await auth();
  if (session?.user?.id) {
    const exists = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { id: true },
    });
    if (exists) redirect("/dashboard");
  }

  return (
    <div className="w-full max-w-md animate-fade-up">
      <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-ember">
        Get started
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tighter text-bone">
        Create your importer account
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Book shipments, request international sourcing and follow every status
        change.
      </p>

      <SignUpForm />
      <AuthFooterLinks mode="signup" />
    </div>
  );
}
