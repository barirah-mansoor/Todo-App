import { useState } from "react";
import { api } from "../services/api";

interface TaskFormProps {
  userId: number;
  onTaskCreated: () => void;
}

export default function TaskForm({ userId, onTaskCreated }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    setLoading(true);
    try {
      await api.createTask(userId, { title, description });
      setTitle("");
      setDescription("");
      onTaskCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-1 relative group">
      {/* Radiant Border Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl opacity-20 blur-sm group-hover:opacity-40 transition-opacity duration-700"></div>

      <div className="relative bg-gray-900/40 backdrop-blur-xl rounded-xl p-6 border border-white/5">
        <form onSubmit={handleSubmit} className="flex gap-4">
          <div className="flex-1 space-y-3">
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-transparent border-b border-white/20 px-0 py-2 text-xl font-medium text-white placeholder:text-gray-300 focus:outline-none focus:border-blue-400 transition-colors"
              placeholder="What needs to be done?"
              disabled={loading}
            />
            <input
              type="text"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-transparent border-none px-0 py-1 text-sm text-gray-200 placeholder:text-gray-400 focus:outline-none focus:text-white transition-colors"
              placeholder="Add details (optional)..."
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            disabled={loading || !title.trim()}
            className="flex-shrink-0 self-start p-4 bg-white/10 hover:bg-blue-600 text-white rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(37,99,235,0.4)] disabled:opacity-30 disabled:hover:scale-100 disabled:hover:bg-white/10"
            title="Create Task"
          >
            {loading ? (
              <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            )}
          </button>
        </form>
        {error && (
          <p className="text-red-400 text-xs mt-3 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
