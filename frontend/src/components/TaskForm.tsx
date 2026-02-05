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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || loading) return;

    setLoading(true);
    try {
      await api.createTask(userId, { title, description });
      setTitle("");
      setDescription("");
      onTaskCreated();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card rounded-3xl p-8 relative group">
      <form onSubmit={handleSubmit} className="flex gap-6">
        <div className="flex-1 space-y-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            className="w-full bg-transparent border-none focus:ring-0 text-2xl font-semibold placeholder:text-gray-600 transition-all caret-blue-500"
            disabled={loading}
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add details (optional)..."
            className="w-full bg-transparent border-none focus:ring-0 text-sm text-gray-400 placeholder:text-gray-700 resize-none h-8 font-light"
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          disabled={!title.trim() || loading}
          className="self-center w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 transition-all active:scale-95 disabled:opacity-20 shadow-lg"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400 hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          )}
        </button>
      </form>
    </div>
  );
}
