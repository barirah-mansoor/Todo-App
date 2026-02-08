/**
 * TaskForm Component - Create tasks with Phase V advanced properties.
 * 
 * Features:
 * - Basic task info (title, description)
 * - Due date with time picker
 * - Priority selection (HIGH/MEDIUM/LOW)
 * - Tags for categorization
 * - Recurrence patterns
 * - Reminder configuration
 */

import { useState } from "react";
import { api } from "../services/api";
import { Priority, CreateTaskRequest } from "../types/task";
import PriorityTags from "./PriorityTags";
import RecurringConfig from "./RecurringConfig";

interface TaskFormProps {
  userId: number;
  onTaskCreated: () => void;
}

export default function TaskForm({ userId, onTaskCreated }: TaskFormProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [dueTime, setDueTime] = useState("");
  const [priority, setPriority] = useState<Priority | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [recurrenceRule, setRecurrenceRule] = useState<string | null>(null);
  const [reminderOffset, setReminderOffset] = useState(60);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDueDate("");
    setDueTime("");
    setPriority(null);
    setTags([]);
    setRecurrenceRule(null);
    setReminderOffset(60);
    setIsExpanded(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || loading) return;

    setLoading(true);
    try {
      // Build due date ISO string if provided
      let dueDateIso: string | undefined;
      if (dueDate) {
        const date = new Date(dueDate);
        if (dueTime) {
          const [hours, minutes] = dueTime.split(":");
          date.setHours(parseInt(hours), parseInt(minutes));
        } else {
          date.setHours(23, 59, 59);
        }
        dueDateIso = date.toISOString();
      }

      const taskData: CreateTaskRequest = {
        title: title.trim(),
        description: description.trim() || undefined,
        due_date: dueDateIso,
        priority: priority || undefined,
        tags: tags.length > 0 ? tags : undefined,
        recurrence_rule: recurrenceRule || undefined,
        reminder_offset_minutes: dueDate ? reminderOffset : undefined,
      };

      await api.createTask(userId, taskData);
      resetForm();
      onTaskCreated();
    } catch (err) {
      console.error("Failed to create task:", err);
    } finally {
      setLoading(false);
    }
  };

  const hasAdvancedOptions = dueDate || priority || tags.length > 0 || recurrenceRule;

  return (
    <div className="glass-card rounded-3xl relative group overflow-hidden">
      {/* Animated gradient border */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <form onSubmit={handleSubmit} className="relative p-8 space-y-6">
        {/* Main Input Row */}
        <div className="flex gap-6">
          <div className="flex-1 space-y-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              className="w-full bg-transparent border-none focus:ring-0 text-2xl font-semibold placeholder:text-gray-600 transition-all caret-blue-500 outline-none"
              disabled={loading}
            />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add details (optional)..."
              className="w-full bg-transparent border-none focus:ring-0 text-sm text-gray-400 placeholder:text-gray-700 resize-none h-8 font-light outline-none"
              disabled={loading}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!title.trim() || loading}
            className="self-start w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition-all active:scale-95 disabled:opacity-20 shadow-lg group/btn"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-gray-400 group-hover/btn:text-white transition-colors"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            )}
          </button>
        </div>

        {/* Toggle Advanced Options */}
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-300 transition-colors"
        >
          <svg
            className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-90" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          {isExpanded ? "Hide options" : "More options"}
          {hasAdvancedOptions && !isExpanded && (
            <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs rounded-full">
              {[dueDate, priority, tags.length > 0, recurrenceRule].filter(Boolean).length} set
            </span>
          )}
        </button>

        {/* Advanced Options Panel */}
        {isExpanded && (
          <div className="space-y-6 pt-4 border-t border-white/10 animate-fade-in">
            {/* Due Date & Time Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs text-gray-500 uppercase tracking-wider flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  Due Date
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs text-gray-500 uppercase tracking-wider flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Due Time
                </label>
                <input
                  type="time"
                  value={dueTime}
                  onChange={(e) => setDueTime(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  disabled={loading || !dueDate}
                />
              </div>
            </div>

            {/* Reminder Offset (only when due date is set) */}
            {dueDate && (
              <div className="space-y-2">
                <label className="text-xs text-gray-500 uppercase tracking-wider flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                    />
                  </svg>
                  Reminder
                </label>
                <select
                  value={reminderOffset}
                  onChange={(e) => setReminderOffset(parseInt(e.target.value))}
                  className="w-full sm:w-auto bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  disabled={loading}
                >
                  <option value="15">15 minutes before</option>
                  <option value="30">30 minutes before</option>
                  <option value="60">1 hour before</option>
                  <option value="120">2 hours before</option>
                  <option value="1440">1 day before</option>
                  <option value="10080">1 week before</option>
                </select>
              </div>
            )}

            {/* Priority & Tags */}
            <PriorityTags
              priority={priority}
              tags={tags}
              onPriorityChange={setPriority}
              onTagsChange={setTags}
              disabled={loading}
            />

            {/* Recurrence */}
            <RecurringConfig
              value={recurrenceRule}
              onChange={setRecurrenceRule}
              disabled={loading}
            />
          </div>
        )}
      </form>
    </div>
  );
}
