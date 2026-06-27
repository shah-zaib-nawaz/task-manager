"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";

import { deleteTask, updateTask } from "@/actions/tasks";
import { TaskForm } from "@/components/tasks/task-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type Task = {
  id: number;
  projectId: number;
  title: string;
  notes: string | null;
  status: "todo" | "in_progress" | "done";
  priority: "low" | "medium" | "high";
};

export function TaskItem({ task }: { task: Task }) {
  const [editOpen, setEditOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const isDone = task.status === "done";

  function handleToggle() {
    startTransition(async () => {
      const nextStatus = isDone ? "todo" : "done";
      
      const result = await updateTask(task.id, task.projectId, {
        title: task.title,
        notes: task.notes,
        priority: task.priority,
        status: nextStatus,
        projectId: task.projectId,
      });

      if (result.success) {
        toast.success(nextStatus === "done" ? "Task completed!" : "Task reopened.");
      } else {
        toast.error(result.error ?? "Could not update status.");
      }
    });
  }

  function handleDelete() {
    startTransition(async () => {
      const result = await deleteTask(task.id, task.projectId);
      if (result.success) toast.success("Task deleted.");
      else toast.error(result.error ?? "Could not delete.");
    });
  }

  return (
    <div className="flex items-start gap-3 rounded border p-3 bg-card shadow-sm">
      <Checkbox
        checked={isDone}
        onCheckedChange={handleToggle}
        disabled={isPending}
        className="mt-1"
      />

      <div className="flex-1">
        <div className={isDone ? "font-medium line-through opacity-60 text-muted-foreground" : "font-medium"}>
          {task.title}
        </div>
        {task.notes && (
          <div className="text-sm text-muted-foreground">{task.notes}</div>
        )}
        <div className="mt-1 text-xs text-muted-foreground capitalize">
          {task.status.replace("_", " ")} · {task.priority} priority
        </div>
      </div>

      <div className="flex gap-2">
        <Button variant="ghost" size="sm" onClick={() => setEditOpen(true)}>
          Edit
        </Button>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20">
              Delete
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete this task?</AlertDialogTitle>
              <AlertDialogDescription>
                &quot;{task.title}&quot; will be permanently removed.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                disabled={isPending}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {/* Edit dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit task</DialogTitle>
          </DialogHeader>
          <TaskForm
            projectId={task.projectId}
            task={task}
            onSuccess={() => setEditOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}