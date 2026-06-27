export default function Loading() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      {/* Hero */}
      <section className="mb-12 text-center">
        <div className="mx-auto h-7 w-32 animate-pulse rounded-full bg-muted" />

        <div className="mx-auto mt-4 h-12 w-72 animate-pulse rounded bg-muted" />

        <div className="mx-auto mt-3 h-5 w-full max-w-xl animate-pulse rounded bg-muted" />
      </section>

      {/* Create Project Card */}
      <div className="mb-12 rounded-xl border p-6 shadow-sm">
        <div className="h-8 w-56 animate-pulse rounded bg-muted" />

        <div className="mt-3 h-4 w-80 animate-pulse rounded bg-muted" />

        <div className="mt-6 space-y-4">
          <div className="h-10 animate-pulse rounded bg-muted" />
          <div className="h-24 animate-pulse rounded bg-muted" />
          <div className="h-10 w-32 animate-pulse rounded bg-muted" />
        </div>
      </div>

      {/* Projects Section */}
      <section>
        <div className="mb-6 h-8 w-48 animate-pulse rounded bg-muted" />

        <div className="grid gap-6 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="rounded-xl border p-6"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-3 flex-1">
                  <div className="h-6 w-40 animate-pulse rounded bg-muted" />

                  <div className="h-4 w-full animate-pulse rounded bg-muted" />

                  <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
                </div>

                <div className="ml-4 h-8 w-8 animate-pulse rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}