'use client';

import { useState } from 'react';
import { DuplicatePeriod as Period, Task } from '@/types';

interface DuplicatePeriodProps {
  onDuplicate: (period: Period, tasks: Task[]) => void;
  currentTasks: Task[];
  selectedDate: string;
  disabled?: boolean;
}

const periods: { value: Period; label: string; description: string; days: number }[] = [
  { value: 'week', label: 'Weekly', description: 'Create for next 7 days', days: 7 },
  { value: 'month', label: 'Monthly', description: 'Create for next 30 days', days: 30 },
  { value: 'year', label: 'Yearly', description: 'Create for next 365 days', days: 365 },
];

export default function DuplicatePeriod({
  onDuplicate,
  currentTasks,
  selectedDate,
  disabled = false
}: DuplicatePeriodProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<Period>('week');

  const getLocalDateString = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const generateDatesForPeriod = (period: Period, startDate: string): string[] => {
    const dates: string[] = [];
    const start = new Date(startDate + 'T00:00:00');
    const periodConfig = periods.find(p => p.value === period);
    const numDays = periodConfig?.days || 7;

    for (let i = 1; i <= numDays; i++) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      dates.push(getLocalDateString(date));
    }

    return dates;
  };

  const handleDuplicate = () => {
    const dates = generateDatesForPeriod(selectedPeriod, selectedDate);
    const tasksForToday = currentTasks.filter(t => t.date === selectedDate);

    const newTasks: Task[] = [];

    dates.forEach(date => {
      tasksForToday.forEach(task => {
        newTasks.push({
          ...task,
          id: crypto.randomUUID(),
          date,
          completed: false,
          createdAt: new Date(),
        });
      });
    });

    onDuplicate(selectedPeriod, newTasks);
  };

  const selectedPeriodConfig = periods.find(p => p.value === selectedPeriod);

  return (
    <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
      <h2 className="text-lg font-semibold text-foreground mb-4">Duplicate Tasks</h2>
      <p className="text-sm text-muted mb-4">
        Copy today&apos;s tasks to create date pages for a period of time.
      </p>

      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-2">
          {periods.map((period) => (
            <button
              key={period.value}
              onClick={() => setSelectedPeriod(period.value)}
              className={`p-3 rounded-lg border-2 text-center transition-all ${
                selectedPeriod === period.value
                  ? 'border-primary bg-secondary'
                  : 'border-border hover:border-muted'
              }`}
            >
              <span className="block font-medium text-foreground text-sm">{period.label}</span>
              <span className="block text-xs text-muted">{period.days} days</span>
            </button>
          ))}
        </div>

        <div className="bg-secondary p-3 rounded-lg text-sm text-foreground">
          <p>This will create <strong>{selectedPeriodConfig?.days}</strong> new date pages with copies of your current tasks.</p>
        </div>

        <button
          onClick={handleDuplicate}
          disabled={disabled}
          className="w-full py-2 px-4 bg-accent text-white font-medium rounded-lg hover:bg-primary transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
          Create {selectedPeriodConfig?.days} Date Pages
        </button>
      </div>
    </div>
  );
}
