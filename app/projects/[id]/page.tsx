// src/app/projects/[id]/page.tsx

import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, PlusCircle, ListTodo } from "lucide-react";

import { getProjectWithTasks } from "@/db/queries";
import { TaskForm } from "@/components/tasks/task-form";
import { TaskSection } from "@/components/tasks/task-section";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const projectId = Number(id);

  if (Number.isNaN(projectId)) notFound();

  const project = await getProjectWithTasks(projectId);

  if (!project) notFound();

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      {/* Back button */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to projects
      </Link>

      {/* Hero */}
      <section className="mt-6 rounded-3xl border bg-muted/30 p-8">
        <h1 className="text-4xl font-bold tracking-tight">
          {project.name}
        </h1>

        {project.description && (
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            {project.description}
          </p>
        )}

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm">
          <ListTodo className="h-4 w-4" />
          {project.tasks.length} Tasks
        </div>
      </section>

      {/* Content */}
      <div className="mt-10 grid gap-8 lg:grid-cols-[350px_1fr]">
        {/* Add Task */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PlusCircle className="h-5 w-5" />
              Add a Task
            </CardTitle>

            <p className="text-sm text-muted-foreground">
              Create a new task for this project.
            </p>
          </CardHeader>

          <CardContent>
            <TaskForm projectId={project.id} />
          </CardContent>
        </Card>

        {/* Tasks */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-semibold">
              Tasks
            </h2>

            <span className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">
              {project.tasks.length} total
            </span>
          </div>

          <TaskSection tasks={project.tasks} />
        </section>
      </div>
    </main>
  );
}