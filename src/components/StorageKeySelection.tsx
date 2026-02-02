import { Button } from '#shadcn-ui/button';
import { Input } from '#shadcn-ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '#shadcn-ui/select';
import { Check, Database, Plus } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { addStorageKey, getStorageKeys } from '../utils';

export interface StorageKeySelectionProps {
  onSelectionConfirmed: (storageKey: string) => void;
}

export const StorageKeySelection = (props: StorageKeySelectionProps) => {
  const { onSelectionConfirmed } = props;

  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const [existingKeys, setExistingKeys] = useState<string[]>([]);
  useEffect(() => {
    const keys = getStorageKeys();
    setExistingKeys(keys);
    if (keys.length > 0) {
      setSelectedKey(keys[0]);
    }
  }, []);

  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [newKeyName, setNewKeyName] = useState('');

  const handleCreateNew = useCallback(() => {
    if (newKeyName.trim()) {
      const newKey = newKeyName.trim().toLowerCase().replace(/\s+/g, '-');
      if (!existingKeys.includes(newKey)) {
        setExistingKeys((prev) => [newKey, ...prev]);
      }
      setSelectedKey(newKey);
      setNewKeyName('');
      setIsCreatingNew(false);
      addStorageKey(newKey);
    }
  }, [newKeyName, existingKeys]);

  const handleConfirm = useCallback(() => {
    if (selectedKey) {
      onSelectionConfirmed(selectedKey);
    }
  }, [selectedKey, onSelectionConfirmed]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-card border border-border rounded-xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-primary/20">
              <Database className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Task Tracker</h1>
              <p className="text-sm text-muted-foreground">Select or create a task list</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Task List</label>
              <Select value={selectedKey} onValueChange={setSelectedKey}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a task list" />
                </SelectTrigger>
                <SelectContent>
                  {existingKeys.map((key) => (
                    <SelectItem key={key} value={key}>
                      <span>{key}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {!isCreatingNew ? (
              <Button variant="outline" className="w-full" onClick={() => setIsCreatingNew(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create new task list
              </Button>
            ) : (
              <div className="space-y-2">
                <Input
                  placeholder="Enter task list name..."
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleCreateNew();
                    if (e.key === 'Escape') setIsCreatingNew(false);
                  }}
                  autoFocus
                />
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setIsCreatingNew(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={handleCreateNew}
                    disabled={!newKeyName.trim()}
                  >
                    Create
                  </Button>
                </div>
              </div>
            )}

            <Button
              className="w-full mt-4"
              size="lg"
              onClick={handleConfirm}
              disabled={!selectedKey}
            >
              <Check className="h-4 w-4 mr-2" />
              Continue
            </Button>
          </div>

          {existingKeys.length > 1 && (
            <p className="text-xs text-muted-foreground mt-4 text-center">
              {existingKeys.length} task lists available
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
