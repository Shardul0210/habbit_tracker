'use client';

import { useState, useEffect } from 'react';

interface TaskFormProps {
  onAddTask: (title: string, time: string, date: string) => void;
  selectedDate: string;
}

export default function TaskForm({ onAddTask, selectedDate }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('09:00');
  const [date, setDate] = useState(selectedDate);

  useEffect(() => {
    setDate(selectedDate);
  }, [selectedDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAddTask(title.trim(), time, date);
      setTitle('');
      setTime('09:00');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card p-6 rounded-xl border border-border shadow-sm">
      <h2 className="text-lg font-semibold text-foreground mb-4">Add New Task</h2>
      <div className="flex flex-col gap-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-foreground mb-1">
            Task Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title..."
            className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-foreground mb-1">
              Date
            </label>
            <input
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label htmlFor="time" className="block text-sm font-medium text-foreground mb-1">
              Time
            </label>
            <input
              type="time"
              id="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full py-2 px-4 bg-primary text-white font-medium rounded-lg hover:bg-primary-hover transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          Add Task
        </button>
      </div>
    </form>
  );
}
