import { useState } from 'react';
import { StorageKeySelection } from './StorageKeySelection';
import { TaskList } from './TaskList';

export const TaskTracker = () => {
  const [storageKey, setStorageKey] = useState<string>();

  if (!storageKey) {
    return <StorageKeySelection onSelected={setStorageKey} />;
  }

  return <TaskList storageKey={storageKey} onBack={() => setStorageKey(undefined)} />;
};
