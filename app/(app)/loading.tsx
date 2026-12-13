export default function AppLoading() {
  return (
    <div aria-busy className="space-y-7">
      <div className="space-y-3">
        <div className="h-3 w-28 animate-pulse rounded-full bg-bone/[0.06]" />
        <div className="h-8 w-64 max-w-full animate-pulse rounded-md bg-bone/[0.07]" />
        <div className="h-3 w-full max-w-md animate-pulse rounded-full bg-bone/[0.05]" />
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-[7.5rem] animate-pulse rounded-xl border border-border bg-surface"
          />
        ))}
      </div>

      <div className="h-11 w-full animate-pulse rounded-md border border-border bg-surface" />

      <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">
        <div className="h-80 animate-pulse rounded-xl border border-border bg-surface" />
        <div className="h-80 animate-pulse rounded-xl border border-border bg-surface" />
      </div>
    </div>
  );
}
