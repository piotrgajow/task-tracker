import { SpecialTiming } from '../types';
import { useScheduleAlarms, useTaskStorage } from '../utils';
import { Header } from './Header';
import { TaskList } from './TaskList';

export interface TaskViewProps {
  storageKey: string;
  onBack: () => void;
}

export const TaskView = (props: TaskViewProps) => {
  const { storageKey, onBack } = props;

  const { tasks, toggleTask, toggleSubtask, loadTasks } = useTaskStorage(storageKey);

  const timings = tasks
    .filter((t) => t.timing !== undefined)
    .reduce((acc, curr) => {
      acc.add(curr.timing!);
      return acc;
    }, new Set<SpecialTiming>());
  useScheduleAlarms([...timings]);

  return (
    <div className="h-full w-full">
      <div className="p-8 mx-auto w-full">
        <Header onRefresh={loadTasks} onChangeList={onBack} />
        <TaskList tasks={tasks} onToggleTask={toggleTask} onToggleSubtask={toggleSubtask} />
      </div>
    </div>
  );
};
