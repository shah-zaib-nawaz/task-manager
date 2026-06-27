import { notFound } from "next/navigation";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { getProjectWithTasks } from "@/db/queries";
import { TaskForm } from "@/components/tasks/task-form";
import { TaskItem } from "@/components/tasks/task-item";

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

      {/* Task list */}
      <h2 className="mt-8 text-xl font-semibold">
        Tasks ({project.tasks.length})
      </h2>
      <div className="mt-4 space-y-2">
        {project.tasks.length === 0 ? (
          <p className="text-muted-foreground">No tasks yet. Add one above!</p>
        ) : (
          project.tasks.map((task) => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onToggle={async () => {
                "use server";
                revalidatePath(`/projects/${projectId}`);
              }}
            />
          ))
        )}
      </div>
    </main>
  );
}