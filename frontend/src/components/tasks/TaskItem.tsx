/**
 * TaskItem component.
 * Displays a single task with title, description, completion status, and actions.
 */
"use client";

import { useState } from "react";
import { Task } from "@/lib/api";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { EditTaskDialog } from "./EditTaskDialog";
import { DeleteTaskDialog } from "./DeleteTaskDialog";
import { Pencil, Trash2, CheckCircle2, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

interface TaskItemProps {
  task: Task;
  onToggleComplete?: (taskId: string) => void;
  onTaskUpdated?: (task: Task) => void;
  onTaskDeleted?: (taskId: string) => void;
}

export function TaskItem({
  task,
  onToggleComplete,
  onTaskUpdated,
  onTaskDeleted,
}: TaskItemProps) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const handleToggle = () => {
    if (onToggleComplete) {
      onToggleComplete(task.id);
    }
  };

  return (
    <>
      <div
        className={cn(
          "group relative flex items-start gap-4 p-5 rounded-xl border transition-all duration-200 hover:shadow-lg",
          task.is_completed
            ? "opacity-70 bg-gradient-to-br from-green-50/50 to-emerald-50/50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-900/30 hover:border-green-300"
            : "bg-gradient-to-br from-purple-50/50 to-cyan-50/50 dark:from-purple-950/10 dark:to-cyan-950/10 border-purple-200 dark:border-purple-900/30 hover:border-purple-300 hover:shadow-purple-500/20"
        )}
      >
        <div className="flex items-center mt-0.5">
          {task.is_completed ? (
            <CheckCircle2
              className="h-5 w-5 text-green-600 dark:text-green-400 cursor-pointer"
              onClick={handleToggle}
            />
          ) : (
            <Circle
              className="h-5 w-5 text-purple-600 dark:text-purple-400 cursor-pointer hover:text-purple-700"
              onClick={handleToggle}
            />
          )}
        </div>

        <div className="flex-1 min-w-0 space-y-1">
          <h3
            className={cn(
              "font-semibold text-foreground leading-tight",
              task.is_completed && "line-through text-muted-foreground"
            )}
          >
            {task.is_completed ? "✅ " : "📌 "}{task.title}
          </h3>
          {task.description && (
            <p
              className={cn(
                "text-sm text-muted-foreground leading-relaxed",
                task.is_completed && "line-through"
              )}
            >
              {task.description}
            </p>
          )}
        </div>

        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsEditDialogOpen(true)}
            title="Edit task"
            className="h-8 w-8 text-purple-600 hover:text-purple-700 hover:bg-purple-100 dark:text-purple-400 dark:hover:bg-purple-950/50"
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsDeleteDialogOpen(true)}
            title="Delete task"
            className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-100 dark:text-red-400 dark:hover:bg-red-950/50"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <EditTaskDialog
        task={task}
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        onTaskUpdated={(updatedTask) => {
          if (onTaskUpdated) {
            onTaskUpdated(updatedTask);
          }
        }}
      />

      <DeleteTaskDialog
        task={task}
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onTaskDeleted={(taskId) => {
          if (onTaskDeleted) {
            onTaskDeleted(taskId);
          }
        }}
      />
    </>
  );
}
