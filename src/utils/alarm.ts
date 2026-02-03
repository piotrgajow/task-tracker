import { useEffect } from 'react';
import { SpecialTiming } from '../types';

const AUDIO_CONTEXT = new (window.AudioContext || (window as any).webkitAudioContext)();

const playTone = (frequency: number, startTime: number, duration: number) => {
  const OSCILLATOR = AUDIO_CONTEXT.createOscillator();
  const GAIN_NODE = AUDIO_CONTEXT.createGain();
  OSCILLATOR.connect(GAIN_NODE);
  GAIN_NODE.connect(AUDIO_CONTEXT.destination);
  OSCILLATOR.type = 'sine';
  OSCILLATOR.frequency.value = frequency;

  GAIN_NODE.gain.setValueAtTime(0, startTime);
  GAIN_NODE.gain.linearRampToValueAtTime(0.3, startTime + 0.05);
  GAIN_NODE.gain.linearRampToValueAtTime(0, startTime + duration);

  OSCILLATOR.start(startTime);
  OSCILLATOR.stop(startTime + duration);
};

export const playAlarm = () => {
  const now = AUDIO_CONTEXT.currentTime;
  playTone(523.25, now, 0.2); // C5
  playTone(659.25, now + 0.2, 0.2); // E5
  playTone(783.99, now + 0.4, 0.2); // G5
  playTone(659.25, now + 0.6, 0.2); // E5
  playTone(783.99, now + 0.8, 0.2); // G5
  playTone(523.25, now + 1, 0.3); // C5
};

const PLAYED: Record<SpecialTiming, Date | undefined> = {
  'odd-hours-10min': undefined,
};

const clearPlayed = () => {
  for (const key in PLAYED) {
    const lastPlayed = PLAYED[key as SpecialTiming];
    if (lastPlayed && lastPlayed.getTime() + 1000 * 60 * 5 < new Date().getTime()) {
      PLAYED[key as SpecialTiming] = undefined;
    }
  }
};

const checkAlarms = (timings: SpecialTiming[]) => () => {
  clearPlayed();
  const now = new Date();

  if (timings.includes('odd-hours-10min')) {
    const hour = now.getHours();
    if (
      hour % 2 === 1 &&
      now.getMinutes() >= 3 &&
      now.getMinutes() < 10 &&
      !PLAYED['odd-hours-10min']
    ) {
      PLAYED['odd-hours-10min'] = now;
      playAlarm();
    }
  }
};

export const useScheduleAlarms = (timings: SpecialTiming[]) => {
  useEffect(() => {
    const interval = setInterval(checkAlarms(timings), 1000);
    return () => clearInterval(interval);
  }, [timings]);
};
