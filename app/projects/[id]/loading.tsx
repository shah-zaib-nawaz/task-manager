export default function Loading() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      {/* Back button */}
      <div className="h-5 w-32 animate-pulse rounded bg-muted" />

      {/* Hero */}
      <section className="mt-6 rounded-3xl border p-8">
        <div className="h-12 w-80 animate-pulse rounded bg-muted" />

        <div className="mt-4 h-5 w-full max-w-2xl animate-pulse rounded bg-muted" />

        <div className="mt-2 h-5 w-3/4 max-w-xl animate-pulse rounded bg-muted" />

        <div className="mt-6 h-10 w-28 animate-pulse rounded-full bg-muted" />
      </section>

      {/* Content */}
      <div className="mt-10 grid gap-8 lg:grid-cols-[350px_1fr]">
        {/* Add Task Card */}
        <div className="rounded-xl border p-6">
          <div className="h-7 w-40 animate-pulse rounded bg-muted" />

          <div className="mt-3 h-4 w-56 animate-pulse rounded bg-muted" />

          <div className="mt-6 space-y-4">
            <div className="h-10 animate-pulse rounded bg-muted" />

            <div className="h-24 animate-pulse rounded bg-muted" />

            <div className="h-10 animate-pulse rounded bg-muted" />

            <div className="h-10 w-28 animate-pulse rounded bg-muted" />
          </div>
        </div>

        {/* Tasks Section */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <div className="h-8 w-32 animate-pulse rounded bg-muted" />

            <div className="h-8 w-20 animate-pulse rounded-full bg-muted" />
          </div>

          {/* Filter buttons */}
          <div className="mb-6 flex gap-2">
            <div className="h-9 w-16 animate-pulse rounded-md bg-muted" />
            <div className="h-9 w-20 animate-pulse rounded-md bg-muted" />
            <div className="h-9 w-28 animate-pulse rounded-md bg-muted" />
            <div className="h-9 w-20 animate-pulse rounded-md bg-muted" />
          </div>

          {/* Task cards */}
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="rounded-xl border p-5"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1 h-5 w-5 animate-pulse rounded bg-muted" />

                  <div className="flex-1 space-y-3">
                    <div className="h-5 w-48 animate-pulse rounded bg-muted" />

                    <div className="h-4 w-full animate-pulse rounded bg-muted" />

                    <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
                  </div>

                  <div className="h-8 w-8 animate-pulse rounded bg-muted" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}