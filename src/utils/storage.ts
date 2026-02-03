import { Task } from '../types';

const STORAGE_KEY_PREFIX = 'task-tracker';

const getKey = (key: string): string => {
  return `${STORAGE_KEY_PREFIX}-${key}`;
};

export const getStorageKeys = (): string[] => {
  const keys: string[] = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(STORAGE_KEY_PREFIX)) {
      keys.push(key.substring(STORAGE_KEY_PREFIX.length + 1));
    }
  }

  return keys;
};

export const addStorageKey = (storageKey: string) => {
  localStorage.setItem(getKey(storageKey), '{}');
};

export const loadTasksByStorageKey = (storageKey: string) => {
  const serializedTasks = localStorage.getItem(getKey(storageKey));
  if (!serializedTasks) {
    return [];
  }
  return JSON.parse(serializedTasks, (key, value) => {
    if (key === 'completedAt' && value !== null) {
      return new Date(value);
    }
    return value;
  });
};

export const saveTasksByStorageKey = (tasks: Task[], storageKey: string) => {
  localStorage.setItem(getKey(storageKey), JSON.stringify(tasks));
};
