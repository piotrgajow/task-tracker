import { Button } from '#shadcn-ui/button';
import { Database, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';

export interface HeaderProps {
  onRefresh: () => void;
  onChangeList: () => void;
}

export const Header = (props: HeaderProps) => {
  const { onRefresh, onChangeList } = props;

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-3xl font-bold">
          Task <span className="text-primary">Tracker</span>
        </h1>

        <span className="font-mono text-primary">
          {currentTime.toLocaleTimeString('pl-PL', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          })}
        </span>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={onChangeList} title="Change task list">
            <Database className="h-4 w-4" />
          </Button>

          <button
            onClick={onRefresh}
            className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors group"
            title="Refresh tasks"
          >
            <RefreshCw className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
          </button>
        </div>
      </div>
    </header>
  );
};
