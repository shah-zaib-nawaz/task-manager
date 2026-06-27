import Link from "next/link";
import { FolderKanban, CheckCircle2, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function HomePage() {
  return (
    <main className="container mx-auto px-6 py-20">
      {/* Hero */}
      <section className="mx-auto max-w-4xl text-center">
        <div className="mb-4 inline-flex items-center rounded-full border px-4 py-1 text-sm text-muted-foreground">
          🚀 Full-Stack Task Management with Next.js
        </div>

        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          Organize your projects and tasks in one place
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Create projects, manage tasks, track progress, and stay productive
          with a clean and modern interface built with Next.js, Drizzle, and
          PostgreSQL.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button
            asChild
            className="h-16 rounded-2xl px-8 text-xl font-bold shadow-xl hover:scale-105 transition-all"
          >
            <Link href="/projects">Create Your First Project</Link>
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="mt-24 grid gap-6 md:grid-cols-3">
        <Card>
          <CardContent className="space-y-4 p-6">
            <FolderKanban className="h-10 w-10" />

            <h2 className="text-xl font-semibold">Project Management</h2>

            <p className="text-muted-foreground">
              Group tasks into projects and keep everything organized with a
              clean dashboard.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-4 p-6">
            <CheckCircle2 className="h-10 w-10" />

            <h2 className="text-xl font-semibold">Task Tracking</h2>

            <p className="text-muted-foreground">
              Mark tasks as todo, in progress, or completed with instant UI
              updates.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-4 p-6">
            <Zap className="h-10 w-10" />

            <h2 className="text-xl font-semibold">Fast & Modern</h2>

            <p className="text-muted-foreground">
              Built using Next.js Server Actions, Drizzle ORM, Neon, and
              Tailwind CSS.
            </p>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
