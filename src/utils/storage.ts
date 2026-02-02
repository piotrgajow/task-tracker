const STORAGE_KEY_PREFIX = 'task-tracker-';

export const getStorageKeys = (): string[] => {
  const keys: string[] = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(STORAGE_KEY_PREFIX)) {
      keys.push(key.substring(0, STORAGE_KEY_PREFIX.length));
    }
  }

  return keys;
};

export const addStorageKey = (key: string) => {
  localStorage.setItem(STORAGE_KEY_PREFIX + key, '{}');
};
