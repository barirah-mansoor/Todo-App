import { useState } from "react";
import { Task } from "../types/task";
import { api } from "../services/api";

interface TaskItemProps {
  task: Task;
  userId: number;
  onTaskUpdate: () => void;
  onTaskDelete: () => void;
}

export default function TaskItem({ task, userId, onTaskUpdate, onTaskDelete }: TaskItemProps) {
  const [loading, setLoading] = useState(false);

  const handleToggleComplete = async () => {
    setLoading(true);
    try {
      await api.toggleTaskComplete(userId, task.id, !task.completed);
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

  return (
    <div className={`p-6 glass-card rounded-2xl flex items-center justify-between group relative overflow-hidden ${task.completed ? 'opacity-50' : ''}`}>
      <div className="flex items-center gap-6 min-w-0">
        <button
          onClick={handleToggleComplete}
          disabled={loading}
          className={`group flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${task.completed
              ? 'bg-blue-600 border-blue-600'
              : 'border-gray-600 hover:border-blue-400'
            }`}
        >
          {task.completed && (
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        <div className="min-w-0">
          <h3 className={`text-xl font-bold transition-all ${task.completed ? 'line-through text-gray-500' : 'text-white'}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm text-gray-400 mt-1 font-medium">
              {task.description}
            </p>
          )}
          <div className="flex items-center gap-2 mt-3 text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs font-bold">{new Date().toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      <button
        onClick={handleDelete}
        className="opacity-0 group-hover:opacity-100 p-3 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-xl transition-all"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
}
