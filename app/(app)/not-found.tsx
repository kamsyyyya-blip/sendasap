import { ButtonLink } from "@/components/ui";

export default function AppNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 py-16 text-center">
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.3em] text-ember">
        404 · Nothing on this route
      </p>
      <h1 className="mt-4 max-w-lg text-balance text-3xl font-semibold tracking-tighter text-bone sm:text-4xl">
        This consignment is not in our records.
      </h1>
      <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-muted">
        The record may have moved, or it may belong to another account. Head
        back to your dashboard to see what is moving.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/dashboard">Go to dashboard</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">
          Contact the team
        </ButtonLink>
      </div>
    </div>
  );
}
