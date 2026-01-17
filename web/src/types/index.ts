export interface Task {
  id: string;
  title: string;
  time: string;
  date: string; // Format: YYYY-MM-DD
  completed: boolean;
  createdAt: Date;
}

export type DuplicatePeriod = 'week' | 'month' | 'year';

export interface DatePage {
  date: string;
  tasks: Task[];
}
