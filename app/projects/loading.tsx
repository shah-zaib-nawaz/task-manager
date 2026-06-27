export default function Loading() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <div className="h-9 w-40 animate-pulse rounded bg-muted" />
      <div className="mt-8 h-40 animate-pulse rounded-lg bg-muted" />
      <div className="mt-10 space-y-4">
        <div className="h-24 animate-pulse rounded-lg bg-muted" />
        <div className="h-24 animate-pulse rounded-lg bg-muted" />
        <div className="h-24 animate-pulse rounded-lg bg-muted" />
      </div>
    </main>
  );
}
