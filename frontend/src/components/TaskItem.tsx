/**
 * TaskItem Component - Display a task with Phase V advanced properties.
 * 
 * Features:
 * - Priority indicator with color coding
 * - Due date with status (overdue, today, upcoming)
 * - Tags display
 * - Recurring task indicator
 * - Completion toggle with next occurrence handling
 */

import { useState } from "react";
import { Task, Priority, PRIORITY_COLORS, PRIORITY_LABELS } from "../types/task";
import { api } from "../services/api";

interface TaskItemProps {
  task: Task;
  userId: number;
  onTaskUpdate: () => void;
  onTaskDelete: () => void;
}

export default function TaskItem({ task, userId, onTaskUpdate, onTaskDelete }: TaskItemProps) {
  const [loading, setLoading] = useState(false);
  const [showNextOccurrence, setShowNextOccurrence] = useState(false);

  const handleToggleComplete = async () => {
    setLoading(true);
    try {
      const result = await api.toggleTaskComplete(userId, task.id, !task.completed);

      // If recurring task was completed and has next occurrence, show notification
      if (result.next_occurrence && !task.completed) {
        setShowNextOccurrence(true);
        setTimeout(() => setShowNextOccurrence(false), 3000);
      }

      onTaskUpdate();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await api.deleteTask(userId, task.id);
      onTaskDelete();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Calculate due date status
  const getDueDateStatus = () => {
    if (!task.due_date) return null;

    const now = new Date();
    const dueDate = new Date(task.due_date);
    const diffDays = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (task.completed) return { label: "Completed", class: "text-gray-500" };
    if (diffDays < 0) return { label: "Overdue", class: "text-red-400" };
    if (diffDays === 0) return { label: "Due today", class: "text-amber-400" };
    if (diffDays === 1) return { label: "Due tomorrow", class: "text-yellow-400" };
    if (diffDays <= 7) return { label: `Due in ${diffDays} days`, class: "text-blue-400" };
    return { label: formatDate(dueDate), class: "text-gray-400" };
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: date.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined,
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  };

  const dueStatus = getDueDateStatus();
  const priorityClass = task.priority ? `priority-${task.priority.toLowerCase()}` : "";

  return (
    <div
      className={`p-6 glass-card rounded-2xl group relative overflow-hidden transition-all ${task.completed ? "opacity-50" : ""
        } ${priorityClass}`}
    >
      {/* Priority indicator bar */}
      {task.priority && (
        <div
          className="absolute left-0 top-0 bottom-0 w-1"
          style={{ backgroundColor: PRIORITY_COLORS[task.priority as Priority] }}
        />
      )}

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4 min-w-0 flex-1">
          {/* Checkbox */}
          <button
            onClick={handleToggleComplete}
            disabled={loading}
            className={`flex-shrink-0 mt-1 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${task.completed
                ? "bg-blue-600 border-blue-600"
                : "border-gray-600 hover:border-blue-400 hover:bg-blue-500/10"
              }`}
          >
            {loading ? (
              <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : task.completed ? (
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            ) : null}
          </button>

          {/* Content */}
          <div className="min-w-0 flex-1">
            {/* Title */}
            <h3
              className={`text-lg font-semibold transition-all ${task.completed ? "line-through text-gray-500" : "text-white"
                }`}
            >
              {task.title}
            </h3>

            {/* Description */}
            {task.description && (
              <p className="text-sm text-gray-400 mt-1 line-clamp-2">{task.description}</p>
            )}

            {/* Metadata row */}
            <div className="flex flex-wrap items-center gap-3 mt-3">
              {/* Priority badge */}
              {task.priority && (
                <span
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: `${PRIORITY_COLORS[task.priority as Priority]}20`,
                    color: PRIORITY_COLORS[task.priority as Priority],
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: PRIORITY_COLORS[task.priority as Priority] }}
                  />
                  {PRIORITY_LABELS[task.priority as Priority]}
                </span>
              )}

              {/* Due date */}
              {task.due_date && dueStatus && (
                <span className={`inline-flex items-center gap-1.5 text-xs ${dueStatus.class}`}>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  {dueStatus.label}
                  {!task.completed && (
                    <span className="text-gray-600">• {formatTime(task.due_date)}</span>
                  )}
                </span>
              )}

              {/* Recurring indicator */}
              {task.is_recurring && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-purple-500/20 text-purple-400">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                  Recurring
                  {task.recurrence_count && task.recurrence_count > 1 && (
                    <span className="text-purple-500">#{task.recurrence_count}</span>
                  )}
                </span>
              )}

              {/* Tags */}
              {task.tags && task.tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {task.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-blue-500/15 text-blue-400 rounded-md text-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                  {task.tags.length > 3 && (
                    <span className="px-2 py-0.5 bg-gray-500/15 text-gray-400 rounded-md text-xs">
                      +{task.tags.length - 3}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Delete button */}
        <button
          onClick={handleDelete}
          disabled={loading}
          className="opacity-0 group-hover:opacity-100 p-2.5 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-xl transition-all flex-shrink-0"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>

      {/* Next occurrence notification */}
      {showNextOccurrence && (
        <div className="absolute bottom-0 left-0 right-0 bg-purple-500/20 border-t border-purple-500/30 px-4 py-2 animate-slide-up">
          <p className="text-sm text-purple-300 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            Next occurrence scheduled
          </p>
        </div>
      )}
    </div>
  );
}
