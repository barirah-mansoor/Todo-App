import { useEffect, useState, useCallback } from "react";
import { Task, TaskFilters as TaskFiltersType } from "../types/task";
import { api } from "../services/api";
import TaskItem from "./TaskItem";
import TaskFilters from "./TaskFilters";

interface TaskListProps {
  userId: number;
  refreshTrigger?: number;
}

export default function TaskList({ userId, refreshTrigger = 0 }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<TaskFiltersType>({
    status: "all",
    sort_by: "created_at",
    sort_order: "desc"
  });

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.getTasks(userId, filters);
      setTasks(response.tasks);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [userId, filters]);

  // Fetch when filters or user changes
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Fetch when external refresh trigger changes
  useEffect(() => {
    if (refreshTrigger > 0) {
      fetchTasks();
    }
  }, [refreshTrigger, fetchTasks]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span>
          Your Tasks
        </h2>

        <div className="text-sm text-gray-400 font-medium">
          {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} found
        </div>
      </div>

      {/* Advanced Filters */}
      <TaskFilters
        filters={filters}
        onFilterChange={setFilters}
      />

      {/* Task List */}
      <div className="space-y-4 min-h-[300px]">
        {loading ? (
          <div className="py-20 flex justify-center">
            <div className="w-8 h-8 border-2 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
          </div>
        ) : tasks.length === 0 ? (
          <div className="py-20 text-center text-gray-500 italic bg-white/5 rounded-3xl border border-dashed border-white/10 flex flex-col items-center gap-4">
            <svg className="w-12 h-12 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p>No tasks found matching your filters.</p>
            <button
              onClick={() => setFilters({ status: "all", sort_by: "created_at", sort_order: "desc" })}
              className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="space-y-4 animate-fade-in">
            {tasks.map((task) => (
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
      </div>
    </div>
  );
}
