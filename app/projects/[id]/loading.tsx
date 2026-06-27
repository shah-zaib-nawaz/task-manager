export default function Loading() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <div className="h-4 w-28 animate-pulse rounded bg-muted" />
      <div className="mt-4 h-9 w-56 animate-pulse rounded bg-muted" />
      <div className="mt-8 h-40 animate-pulse rounded-lg bg-muted" />
      <div className="mt-8 space-y-2">
        <div className="h-16 animate-pulse rounded bg-muted" />
        <div className="h-16 animate-pulse rounded bg-muted" />
      </div>
    </main>
  );
}
