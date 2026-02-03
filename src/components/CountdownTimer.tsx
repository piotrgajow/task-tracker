import { cn } from '#shadcn-lib/utils';
import { Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SpecialTiming } from '../types';

export interface CountdownTimerProps {
  timing: SpecialTiming;
}

const getTimingTarget = (timing: SpecialTiming): Date => {
  switch (timing) {
    case 'odd-hours-10min': {
      const next = new Date();
      const currentHour = next.getHours();
      const currentMinutes = next.getMinutes();

      next.setMinutes(10, 0, 0);
      if (currentHour % 2 === 1 && currentMinutes < 10) {
        // It's currently an odd hour, but we haven't hit :10 yet
        next.setHours(currentHour);
      } else if (currentHour % 2 === 1 && currentMinutes >= 10) {
        // It's an odd hour, but we already passed :10, go to next odd hour
        next.setHours(currentHour + 2);
      } else {
        // It's an even hour, the next hour is odd
        next.setHours(currentHour + 1);
      }

      return next;
    }
    default:
      throw new Error(`${timing} handler missing`);
  }
};

const formatTime = (timeS: number): string => {
  const hours = Math.floor(timeS / 60 / 60);
  const hoursS = hours * 60 * 60;
  const minutes = Math.floor((timeS - hoursS) / 60);
  const minutesS = minutes * 60;
  const seconds = Math.floor(timeS - hoursS - minutesS);
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

export const CountdownTimer = (props: CountdownTimerProps) => {
  const { timing } = props;

  const [timeLeft, setTimeLeft] = useState<number | undefined>();

  useEffect(() => {
    const interval = setInterval(() => {
      const target = getTimingTarget(timing);
      const now = new Date();
      const diff = target.getTime() - now.getTime();
      setTimeLeft(diff / 1000);
    }, 1000);
    return () => clearInterval(interval);
  }, [timing]);

  const color =
    timeLeft && timeLeft < 5 * 60
      ? 'text-red-600 text-lg text-bold'
      : timeLeft && timeLeft < 15 * 60
        ? 'text-amber-600 text-bold'
        : '';

  return (
    <span className={cn('flex flex-row gap-2 items-center justify-start', color)}>
      <Clock className="h-4 w-4" />
      <span>{timeLeft && formatTime(timeLeft)}</span>
    </span>
  );
};
