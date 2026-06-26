"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { createProjectSchema } from "@/lib/validations";
import { updateProjectSchema } from "@/lib/validations";
import { eq } from "drizzle-orm";

// A standard shape for what every action returns
export type ActionResult = {
  success: boolean;
  error?: string;
};

export async function createProject(
  values: unknown
): Promise<ActionResult> {
  // 1. Validate the incoming data with our Zod rules
  const parsed = createProjectSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid input",
    };
  }

  // 2. Save the validated data to the database
  try {
    await db.insert(projects).values(parsed.data);
  } catch {
    return { success: false, error: "Could not create the project." };
  }

  // 3. Refresh the projects page so the new one shows up
  revalidatePath("/projects");
  return { success: true };
}

// UPDATE an existing project
export async function updateProject(
  id: number,
  values: unknown
): Promise<ActionResult> {
  // 1. Validate the new data
  const parsed = updateProjectSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid input",
    };
  }

  // 2. Update the matching row in the database
  try {
    await db
      .update(projects)
      .set(parsed.data)
      .where(eq(projects.id, id));   // ← the WHERE is critical!
  } catch {
    return { success: false, error: "Could not update the project." };
  }

  // 3. Refresh
  revalidatePath("/projects");
  return { success: true };
}

// DELETE a project
export async function deleteProject(id: number): Promise<ActionResult> {
  try {
    await db.delete(projects).where(eq(projects.id, id)); // ← WHERE critical!
  } catch {
    return { success: false, error: "Could not delete the project." };
  }

  revalidatePath("/projects");
  return { success: true };
}