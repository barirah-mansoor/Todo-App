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
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<TaskFilter>("all");

  const fetchTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.getTasks(userId, filter === "all" ? undefined : filter);
      setTasks(response.tasks);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [userId, filter]);

  const filteredTasks = tasks;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span>
          Your Tasks
        </h2>

        <div className="flex p-1 space-x-1">
          {(["all", "pending", "completed"] as TaskFilter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === f
                ? "bg-blue-500 text-white shadow-sm"
                : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div>
        {error && (
          <div className="glass-panel border-l-4 border-red-500 text-red-100 p-4 rounded-xl mb-6 flex items-start">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative w-16 h-16 mb-4">
              <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-t-blue-500 rounded-full animate-spin"></div>
            </div>
            <p className="text-gray-400 animate-pulse">Loading workspace...</p>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-4 ring-1 ring-white/10">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-400/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-white mb-2">No tasks found</h3>
            <p className="text-gray-400 max-w-sm mx-auto">
              {filter === "all"
                ? "Your workspace is empty. Create a task to get started."
                : filter === "pending"
                  ? "Great job! You have no pending tasks."
                  : "You haven't completed any tasks yet."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                userId={userId}
                onTaskUpdate={fetchTasks}
                onTaskDelete={fetchTasks}
              />
            ))}
          </div>
        )}

        {!loading && filteredTasks.length > 0 && (
          <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center text-sm text-gray-500">
            <p>
              Showing <span className="font-medium text-gray-300">{filteredTasks.length}</span> tasks
            </p>
            <div className="flex items-center gap-4">
              <span className="flex items-center">
                <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                {tasks.filter(t => t.completed).length} completed
              </span>
              <span className="flex items-center">
                <span className="w-2 h-2 bg-amber-500 rounded-full mr-2"></span>
                {tasks.filter(t => !t.completed).length} pending
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
