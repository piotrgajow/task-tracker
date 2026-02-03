import { Task } from '../types';
import { TaskListCard } from './TaskListCard';

export interface TaskListSectionProps {
  label: string;
  color: string;
  tasks: Task[];
  onToggleTask: (taskId: string) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
}

export const TaskListSection = (props: TaskListSectionProps) => {
  const { label, tasks, color, onToggleTask, onToggleSubtask } = props;

  const completedCount = tasks.filter((it) => !!it.completedAt).length;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <span className={color}>{label}</span> Tasks
        </h2>
        <span className="text-sm text-muted-foreground font-mono">
          {completedCount}/{tasks.length}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {tasks.map((task, index) => (
          <div key={task.id} style={{ animationDelay: `${index * 0.1}s` }}>
            <TaskListCard
              task={task}
              onToggleTask={onToggleTask}
              onToggleSubtask={onToggleSubtask}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
