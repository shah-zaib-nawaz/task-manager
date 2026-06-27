"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { tasks } from "@/db/schema";
import { createTaskSchema, updateTaskSchema } from "@/lib/validations";

export type ActionResult = {
  success: boolean;
  error?: string;
};

// CREATE a task
export async function createTask(values: unknown): Promise<ActionResult> {
  const parsed = createTaskSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid input",
    };
  }

  try {
    await db.insert(tasks).values(parsed.data);
  } catch {
    return { success: false, error: "Could not create the task." };
  }

  // Refresh the detail page for this project
  revalidatePath(`/projects/${parsed.data.projectId}`);
  return { success: true };
}

// UPDATE a task
export async function updateTask(
  id: number,
  projectId: number,
  values: unknown
): Promise<ActionResult> {
  const parsed = updateTaskSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid input",
    };
  }

  try {
    await db.update(tasks).set(parsed.data).where(eq(tasks.id, id)); // WHERE!
  } catch {
    return { success: false, error: "Could not update the task." };
  }

  revalidatePath(`/projects/${projectId}`);
  return { success: true };
}

// DELETE a task
export async function deleteTask(
  id: number,
  projectId: number
): Promise<ActionResult> {
  try {
    await db.delete(tasks).where(eq(tasks.id, id)); // WHERE!
  } catch {
    return { success: false, error: "Could not delete the task." };
  }

  revalidatePath(`/projects/${projectId}`);
  return { success: true };
}

// TOGGLE a task's status (quick done/undone)
export async function toggleTaskStatus(
  id: number,
  projectId: number,
  newStatus: "todo" | "in_progress" | "done"
): Promise<ActionResult> {
  try {
    await db
      .update(tasks)
      .set({ status: newStatus })
      .where(eq(tasks.id, id)); // WHERE!
  } catch {
    return { success: false, error: "Could not update the task." };
  }

  revalidatePath(`/projects/${projectId}`);
  return { success: true };
}
