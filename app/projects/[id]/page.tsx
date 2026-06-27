// src/app/projects/[id]/page.tsx
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectWithTasks } from "@/db/queries";
import { TaskForm } from "@/components/tasks/task-form";
import { TaskSection } from "@/components/tasks/task-section"; // 1. Import TaskSection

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
    <main className="mx-auto max-w-2xl px-6 py-12">
      <Link
        href="/projects"
        className="text-sm text-muted-foreground hover:underline"
      >
        ← Back to projects
      </Link>

      <h1 className="mt-4 text-3xl font-bold">{project.name}</h1>
      {project.description && (
        <p className="mt-2 text-muted-foreground">{project.description}</p>
      )}

      {/* Add a task */}
      <div className="mt-8 rounded-lg border p-6">
        <h2 className="mb-4 text-lg font-semibold">Add a task</h2>
        <TaskForm projectId={project.id} />
      </div>

      {/* Task list section */}
      <h2 className="mt-8 text-xl font-semibold mb-4">Tasks</h2>
      
      {/* 2. Swap the manual .map rendering loop for your client filter component */}
      <TaskSection tasks={project.tasks} />
    </main>
  );
}