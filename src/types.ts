export type ResetType = 'daily' | 'weekly' | 'monthly' | 'never';

export type SpecialTiming = 'odd-hours-10min';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  link?: string;
  resetType: ResetType;
  timing?: SpecialTiming;
  subtasks?: Subtask[];
  completedAt: Date | null;
}
