import { useState } from 'react';
import { StorageKeySelection } from './StorageKeySelection';
import { TaskView } from './TaskView';

export const TaskTracker = () => {
  const [storageKey, setStorageKey] = useState<string>();

  if (!storageKey) {
    return <StorageKeySelection onSelectionConfirmed={setStorageKey} />;
  }

  return <TaskView storageKey={storageKey} onBack={() => setStorageKey(undefined)} />;
};
