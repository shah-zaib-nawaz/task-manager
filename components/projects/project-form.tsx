"use client";

import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { createProject, updateProject } from "@/actions/projects";
import {
  createProjectSchema,
  type CreateProjectInput,
} from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

type ProjectFormProps = {
  // If editing, pass the existing project; if creating, leave it out
  project?: { id: number; name: string; description: string | null };
  onSuccess?: () => void; // optional: called after a successful save
};

export function ProjectForm({ project, onSuccess }: ProjectFormProps) {
  const [isPending, startTransition] = useTransition();
  const isEditing = !!project;

  const form = useForm<CreateProjectInput>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      name: project?.name ?? "",
      description: project?.description ?? "",
    },
  });

  function onSubmit(values: CreateProjectInput) {
    startTransition(async () => {
      // Choose the right action based on whether we're editing
      const result = isEditing
        ? await updateProject(project.id, values)
        : await createProject(values);

      if (result.success) {
        toast.success(isEditing ? "Project updated!" : "Project created!");
        if (!isEditing) form.reset(); // clear only when creating
        onSuccess?.(); // close the dialog, if a callback was given
      } else {
        toast.error(result.error ?? "Something went wrong.");
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project name</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Build my website" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description (optional)</FormLabel>
              <FormControl>
                <Textarea placeholder="What is this about?" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isPending}>
          {isPending
            ? "Saving..."
            : isEditing
            ? "Save changes"
            : "Create project"}
        </Button>
      </form>
    </Form>
  );
}
