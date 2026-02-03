import { useState, useEffect, useCallback } from 'react';
import { Task } from '../types';
import { loadTasksByStorageKey, saveTasksByStorageKey } from './storage';

function filterOutCompletedOneTimeTasks(task: Task): boolean {
  if (task.resetType !== 'never' || !task.completedAt) {
    return true;
  }
  const hoursSinceCompletion =
    (new Date().getTime() - task.completedAt.getTime()) / (1000 * 60 * 60);

  return hoursSinceCompletion < 24;
}

function getLastResetTime(resetType: 'daily' | 'weekly' | 'monthly'): Date {
  const now = new Date();
  const resetTime = new Date(now);

  switch (resetType) {
    case 'daily': {
      resetTime.setHours(1, 0, 0, 0);
      if (now.getTime() < resetTime.getTime()) {
        resetTime.setDate(resetTime.getDate() - 1);
      }
      return resetTime;
    }
    case 'weekly': {
      resetTime.setHours(1, 0, 0, 0);
      const diff = (now.getDay() + 6) % 7;
      resetTime.setDate(resetTime.getDate() - diff);
      if (now.getTime() < resetTime.getTime()) {
        resetTime.setDate(resetTime.getDate() - 7);
      }
      return resetTime;
    }
    case 'monthly': {
      resetTime.setDate(1);
      resetTime.setHours(1, 0, 0, 0);
      if (now.getTime() < resetTime.getTime()) {
        resetTime.setMonth(resetTime.getMonth() - 1);
      }
      return resetTime;
    }
  }
}

function resetTasks(task: Task): Task {
  if (!task.completedAt || task.resetType === 'never') {
    return task;
  }

  const resetTime = getLastResetTime(task.resetType);

  if (task.completedAt.getTime() < resetTime.getTime()) {
    return {
      ...task,
      completedAt: null,
      subtasks: task.subtasks?.map((it) => ({ ...it, completed: false })),
    };
  }
  return task;
}

export function useTaskStorage(storageKey: string) {
  const [tasks, setTasks] = useState<Task[]>([]);

  const loadTasks = useCallback(() => {
    const tasks = loadTasksByStorageKey(storageKey) as Task[];
    const processedTasks = tasks.filter(filterOutCompletedOneTimeTasks).map(resetTasks);
    setTasks(processedTasks);
  }, [storageKey]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const toggleTask = useCallback(
    (taskId: string) => {
      setTasks((prev) => {
        const updated = prev.map((task) => {
          if (task.id !== taskId) {
            return task;
          }

          let newCompletedAt: Date | null = null;
          let newSubtasks: Task['subtasks'] | undefined = undefined;
          if (task.completedAt) {
            newCompletedAt = null;
            newSubtasks = task.subtasks?.map((s) => ({
              ...s,
              completed: false,
            }));
          } else {
            newCompletedAt = new Date();
            newSubtasks = task.subtasks;
          }

          return {
            ...task,
            completedAt: newCompletedAt,
            subtasks: newSubtasks,
          };
        });

        saveTasksByStorageKey(updated, storageKey);
        return updated;
      });
    },
    [storageKey],
  );

  const toggleSubtask = useCallback(
    (taskId: string, subtaskId: string) => {
      setTasks((prev) => {
        const updated = prev.map((task) => {
          if (task.id !== taskId || !task.subtasks) {
            return task;
          }

          const subtasks = task.subtasks.map((s) =>
            s.id === subtaskId ? { ...s, completed: !s.completed } : s,
          );

          // Auto-complete parent if all subtasks are done
          const allCompleted = subtasks.every((s) => s.completed);

          return {
            ...task,
            completedAt: allCompleted ? new Date() : null,
            subtasks,
          };
        });

        saveTasksByStorageKey(updated, storageKey);
        return updated;
      });
    },
    [storageKey],
  );

  return { tasks, toggleTask, toggleSubtask, loadTasks };
}
