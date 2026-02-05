import { useEffect, useState } from "react";
import { Task, TaskFilter } from "../types/task";
import { api } from "../services/api";
import TaskItem from "./TaskItem";

interface TaskListProps {
  userId: number;
}

export default function TaskList({ userId }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<TaskFilter>("all");

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await api.getTasks(userId, filter === "all" ? undefined : filter);
      setTasks(response.tasks);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [userId, filter]);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span>
          Your Tasks
        </h2>

        <div className="flex gap-2 p-1 bg-slate-900/40 rounded-xl border border-white/5">
          {(["all", "pending", "completed"] as TaskFilter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${filter === f
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-500 hover:text-white'
                }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="py-20 flex justify-center">
            <div className="w-8 h-8 border-2 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
          </div>
        ) : tasks.length === 0 ? (
          <div className="py-20 text-center text-gray-500 italic bg-white/5 rounded-3xl border border-dashed border-white/10">
            No tasks found in this view.
          </div>
        ) : (
          tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              userId={userId}
              onTaskUpdate={fetchTasks}
              onTaskDelete={fetchTasks}
            />
          ))
        )}
      </div>
    </div>
  );
}
