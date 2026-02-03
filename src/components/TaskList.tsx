import { Task } from '../types';
import { TaskListSection } from './TaskListSection';

export interface TaskListProps {
  tasks: Task[];
  onToggleTask: (taskId: string) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
}

export const TaskList = (props: TaskListProps) => {
  const { tasks, onToggleTask, onToggleSubtask } = props;

  const dailyTasks = tasks.filter((t) => t.resetType === 'daily');
  const weeklyTasks = tasks.filter((t) => t.resetType === 'weekly');
  const monthlyTasks = tasks.filter((t) => t.resetType === 'monthly');
  const oneTimeTasks = tasks.filter((t) => t.resetType === 'never');

  return (
    <div className="flex flex-row justify-center gap-8 h-full">
      {dailyTasks.length > 0 && (
        <TaskListSection
          label="Daily"
          color="text-teal-300"
          tasks={dailyTasks}
          onToggleTask={onToggleTask}
          onToggleSubtask={onToggleSubtask}
        />
      )}

      {weeklyTasks.length > 0 && (
        <TaskListSection
          label="Weekly"
          color="text-teal-600"
          tasks={weeklyTasks}
          onToggleTask={onToggleTask}
          onToggleSubtask={onToggleSubtask}
        />
      )}

      {monthlyTasks.length > 0 && (
        <TaskListSection
          label="Monthly"
          color="text-teal-900"
          tasks={monthlyTasks}
          onToggleTask={onToggleTask}
          onToggleSubtask={onToggleSubtask}
        />
      )}

      {oneTimeTasks.length > 0 && (
        <TaskListSection
          label="One-Time"
          color="text-lime-500"
          tasks={oneTimeTasks}
          onToggleTask={onToggleTask}
          onToggleSubtask={onToggleSubtask}
        />
      )}
    </div>
  );
};
