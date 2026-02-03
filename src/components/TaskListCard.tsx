import { cn } from '#shadcn-lib/utils';
import { Checkbox } from '#shadcn-ui/checkbox';
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from '#shadcn-ui/item';
import { ExternalLink } from 'lucide-react';
import { Task } from '../types';
import { CountdownTimer } from './CountdownTimer';

export interface TaskListCardProps {
  task: Task;
  onToggleTask: (taskId: string) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
}

export const TaskListCard = (props: TaskListCardProps) => {
  const { task, onToggleSubtask, onToggleTask } = props;

  const isCompleted = task.completedAt !== null;
  const hasSubtasks = task.subtasks ? task.subtasks.length > 0 : false;
  const completedSubtasks = task.subtasks?.filter((s) => s.completed).length ?? 0;

  return (
    <Item variant="outline" className="w-100">
      <ItemMedia variant="icon">
        <Checkbox
          checked={isCompleted}
          onCheckedChange={() => onToggleTask(task.id)}
          disabled={hasSubtasks}
          className={cn(hasSubtasks && isCompleted && 'opacity-50')}
        />
      </ItemMedia>
      <ItemContent>
        <ItemTitle
          className={cn('font-semibold', isCompleted && 'line-through text-muted-foreground')}
        >
          {task.title}
        </ItemTitle>
        <ItemDescription
          className={cn('flex flex-col gap-1', isCompleted && 'line-through text-muted-foreground')}
        >
          {task.description}
          {task.timing && !isCompleted && <CountdownTimer timing={task.timing} />}
          {task.completedAt && (
            <span className="text-xs">
              Completed{' '}
              {task.completedAt.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          )}
        </ItemDescription>
        {task.subtasks && (
          <ItemFooter className="flex flex-col items-start">
            <ItemSeparator />
            <span className="font-mono">
              Subtasks: {completedSubtasks}/{task.subtasks!.length}
            </span>
            <div className="space-y-1">
              {task.subtasks.map((subtask) => (
                <div key={subtask.id} className="flex items-center gap-3 transition-colors">
                  <Checkbox
                    checked={subtask.completed}
                    onCheckedChange={() => onToggleSubtask(task.id, subtask.id)}
                    className="h-4 w-4 rounded border-muted-foreground/40 data-[state=checked]:bg-success data-[state=checked]:border-success"
                  />
                  <span
                    className={cn(
                      'text-sm text-muted-foreground transition-all',
                      subtask.completed && 'line-through text-muted-foreground/60',
                    )}
                  >
                    {subtask.title}
                  </span>
                </div>
              ))}
            </div>
          </ItemFooter>
        )}
      </ItemContent>
      <ItemActions>
        {task.link && (
          <a
            href={task.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-foreground"
          >
            <ExternalLink />
          </a>
        )}
      </ItemActions>
    </Item>
  );
};
