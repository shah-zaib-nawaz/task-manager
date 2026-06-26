import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectWithTasks } from "@/db/queries";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Read the id from the URL (it arrives as text, so convert to a number)
  const { id } = await params;
  const projectId = Number(id);

  // If the id isn't a valid number, show the 404 page
  if (Number.isNaN(projectId)) {
    notFound();
  }

  // Fetch this project WITH its tasks (our Day 11 function)
  const project = await getProjectWithTasks(projectId);

  // If no project with that id exists, show the 404 page
  if (!project) {
    notFound();
  }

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

      <h2 className="mt-8 text-xl font-semibold">Tasks</h2>
      <div className="mt-4 space-y-2">
        {project.tasks.length === 0 ? (
          <p className="text-muted-foreground">
            No tasks yet. (We&apos;ll add task creation tomorrow!)
          </p>
        ) : (
          project.tasks.map((task) => (
            <div key={task.id} className="rounded border p-3">
              <div className="font-medium">{task.title}</div>
              <div className="text-sm text-muted-foreground">
                {task.status} · {task.priority}
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
