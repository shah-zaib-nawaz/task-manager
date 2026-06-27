"use client";
import { useState } from "react";
import { TaskList } from "@/components/tasks/task-list";
import { Button } from "@/components/ui/button";

type Task = {
  id: number;
  title: string;
  notes: string | null;
  status: "todo" | "in_progress" | "done";
  priority: "low" | "medium" | "high";
  projectId: number;
};

const filters = [
  { key: "all", label: "All" },
  { key: "todo", label: "To do" },
  { key: "in_progress", label: "In progress" },
  { key: "done", label: "Done" },
] as const;

const priorityRank = { high: 0, medium: 1, low: 2 };

export function TaskSection({ tasks }: { tasks: Task[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]["key"]>("all");

  const counts = {
    all: tasks.length,
    todo: tasks.filter((t) => t.status === "todo").length,
    in_progress: tasks.filter((t) => t.status === "in_progress").length,
    done: tasks.filter((t) => t.status === "done").length,
  };

  const visible = tasks
    .filter((t) => filter === "all" || t.status === filter)
    .sort((a, b) => priorityRank[a.priority] - priorityRank[b.priority]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        {filters.map((f) => (
          <Button
            key={f.key}
            variant={filter === f.key ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(f.key)}
          >
            {f.label} ({counts[f.key]})
          </Button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="text-muted-foreground text-sm">No tasks in this view.</p>
      ) : (
        <TaskList tasks={visible} />
      )}
    </div>
  );
}
