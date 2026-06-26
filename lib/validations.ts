import { z } from "zod";

// ---------- PROJECT RULES ----------

// Rules for CREATING a new project
export const createProjectSchema = z.object({
  name: z
    .string()
    .min(1, "Project name is required")
    .max(100, "Name must be 100 characters or fewer"),
  description: z
    .string()
    .max(500, "Description must be 500 characters or fewer")
    .optional(),
});

// Rules for UPDATING a project (same shape as create)
export const updateProjectSchema = createProjectSchema;

// ---------- TASK RULES ----------

// Rules for CREATING a new task
export const createTaskSchema = z.object({
  projectId: z.coerce.number().int().positive("A project is required"),
  title: z
    .string()
    .min(1, "Task title is required")
    .max(200, "Title must be 200 characters or fewer"),
  notes: z
    .string()
    .max(1000, "Notes must be 1000 characters or fewer")
    .optional(),
  status: z.enum(["todo", "in_progress", "done"]).default("todo"),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
});

// Rules for UPDATING a task — all fields optional (you might change just one)
export const updateTaskSchema = createTaskSchema.partial();

// TypeScript types derived from the rules above
export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;