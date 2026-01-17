'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import { Task, DuplicatePeriod as Period } from '@/types';
import { TaskForm, TaskList, DuplicatePeriod, DateNavigation } from '@/components';

const STORAGE_KEY = 'habit-tracker-tasks';

const getTodayDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(getTodayDate());
  const [isLoading, setIsLoading] = useState(true);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setTasks(parsed.map((t: Task) => ({
          ...t,
          createdAt: new Date(t.createdAt),
        })));
      } catch (e) {
        console.error('Failed to parse stored tasks:', e);
      }
    }
    setIsLoading(false);
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [tasks, isLoading]);

  const handleAddTask = (title: string, time: string, date: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      time,
      date,
      completed: false,
      createdAt: new Date(),
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleDuplicate = (period: Period, newTasks: Task[]) => {
    setTasks((prev) => [...prev, ...newTasks]);
  };

  // Get all unique dates that have tasks, sorted
  const availableDates = useMemo(() => {
    const dates = new Set<string>();
    dates.add(getTodayDate()); // Always include today
    tasks.forEach((task) => dates.add(task.date));
    return Array.from(dates).sort();
  }, [tasks]);

  // Filter tasks for the selected date
  const tasksForSelectedDate = useMemo(() => {
    return tasks
      .filter((task) => task.date === selectedDate)
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [tasks, selectedDate]);

  // Check if there are tasks for today (for duplicate button)
  const hasTasksForSelectedDate = tasksForSelectedDate.length > 0;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-foreground">Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Habit Tracker
          </h1>
          <p className="text-muted">
            Track your daily habits and build consistency
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-6">
            <TaskForm onAddTask={handleAddTask} selectedDate={selectedDate} />
            <DuplicatePeriod
              onDuplicate={handleDuplicate}
              currentTasks={tasks}
              selectedDate={selectedDate}
              disabled={!hasTasksForSelectedDate}
            />
          </div>
          <div>
            <DateNavigation
              selectedDate={selectedDate}
              availableDates={availableDates}
              onDateChange={setSelectedDate}
            />
            <TaskList
              tasks={tasksForSelectedDate}
              onToggle={handleToggleTask}
              onDelete={handleDeleteTask}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
