"use client";

export type Task = {
  id: number;
  projectId: number;
  title: string;
  notes: string | null;
  status: "todo" | "in_progress" | "done";
  priority: "low" | "medium" | "high";
};

// 1. Define props for the wrapper TaskList component
interface TaskListProps {
  tasks: Task[];
  onToggleTask?: (id: number) => void;
}

export function TaskList({ tasks, onToggleTask }: TaskListProps) {
  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <TaskItem 
          key={task.id} 
          task={task} 
          onToggle={onToggleTask ? () => onToggleTask(task.id) : undefined}
        />
      ))}
    </div>
  );
}

interface TaskItemProps {
  task: Task;
  onToggle?: () => void;
}

export function TaskItem({ task, onToggle }: TaskItemProps) {
  const isDone = task.status === "done";

  return (
    <div className="flex items-center justify-between p-3 bg-card border rounded-lg shadow-sm">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={isDone}
          onChange={onToggle}
          className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
        />
        <span className={`text-sm font-medium ${isDone ? "line-through text-muted-foreground" : ""}`}>
          {task.title}
        </span>
      </div>
      
      <span className="text-xs px-2 py-1 rounded bg-secondary text-secondary-foreground uppercase font-semibold">
        {task.priority}
      </span>
    </div>
  );
}