export type Category = 'Study' | 'Coding' | 'Fitness' | 'Personal';
export type Priority = 'High' | 'Medium' | 'Low';

export interface Task {
  id: string;
  title: string;
  category: Category;
  priority: Priority;
  /** ISO local datetime string, e.g. "2026-12-28T14:30" */
  datetime: string;
  completed: boolean;
  notified: boolean;
  createdAt: number;
}
