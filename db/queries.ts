import { db } from "@/db";
import { projects, tasks } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

// Get ALL projects, newest first
export async function getProjects() {
  return await db
    .select()
    .from(projects)
    .orderBy(desc(projects.createdAt));
}

// Get ONE project along with all of its tasks
export async function getProjectWithTasks(projectId: number) {
  return await db.query.projects.findFirst({
    where: eq(projects.id, projectId),
    with: {
      tasks: {
        orderBy: desc(tasks.createdAt),
      },
    },
  });
}

// Get all tasks for a specific project
export async function getTasksByProject(projectId: number) {
  return await db
    .select()
    .from(tasks)
    .where(eq(tasks.projectId, projectId))
    .orderBy(desc(tasks.createdAt));
}
