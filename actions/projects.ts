"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { createProjectSchema } from "@/lib/validations";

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